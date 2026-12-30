#!/usr/bin/env python3
"""Render the six original piano loops for 捏爆研究所.

The complete music is procedural: chord progressions and melodies are written
below as note names, then every note is synthesised with numpy using an
inharmonic additive piano model (stretched partials, two slightly detuned
strings, per-partial decay, hammer noise). A small synthetic room is added
with circular convolution, so the reverb tail wraps naturally across the loop.

Usage (from the project root):
    python tools/audio/render_music.py
    python tools/audio/render_music.py --only orange-soda --wav-dir <dir>
    python tools/audio/render_music.py --only cloud-letter --no-js
    python tools/audio/render_music.py --manifest-only

WAV intermediates are written to a temporary directory and removed. MP3
encoding is done by tools/audio/encode_mp3.mjs with the npm-bundled ffmpeg
(libmp3lame, 128 kbps CBR, Xing/LAME gapless info).  Nothing outside
tools/audio is installed.

Only Python's standard library plus numpy is required on the Python side.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import wave
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

SR = 44100
BITRATE = "128k"
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT_DIR = ROOT / "public" / "music"
TRACKS_JS = ROOT / "src" / "music" / "tracks.js"
ENCODER = HERE / "encode_mp3.mjs"
TARGET_PEAK = 0.86
EDGE_GUARD_SECONDS = 0.006

# ---------------------------------------------------------------------------
# Notes, chords and note-event helpers
# ---------------------------------------------------------------------------

_PITCH_CLASSES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
_NOTE_RE = re.compile(r"^([A-G])([#b]?)(-?\d+)$")


def note_to_midi(name: str) -> int:
    """Convert a scientific-pitch note name (C4 = 60) to a MIDI number."""
    m = _NOTE_RE.fullmatch(name.strip())
    if not m:
        raise ValueError("bad note name: " + repr(name))
    pc = _PITCH_CLASSES[m.group(1)]
    accidental = m.group(2)
    if accidental == "#":
        pc += 1
    elif accidental == "b":
        pc -= 1
    return 12 * (int(m.group(3)) + 1) + pc


@dataclass(frozen=True)
class Chord:
    name: str
    bass: int
    tones: tuple[int, int, int, int]


def ch(name: str, bass: str, *tones: str) -> Chord:
    b = note_to_midi(bass)
    ts = tuple(note_to_midi(t) for t in tones)
    if len(ts) != 4:
        raise ValueError(name + ": exactly four upper tones are expected")
    if any(ts[i] >= ts[i + 1] for i in range(3)):
        raise ValueError(name + ": upper tones must be ascending")
    if ts[0] <= b:
        raise ValueError(name + ": upper tones must be above the bass")
    return Chord(name, b, ts)


def make_prog(lib: dict[str, Chord], rows, bpb: int):
    """Turn rows of chord names into a bar-by-bar progression.

    A row may be 'Name' or ('NameA', 'NameB', ...). A multi-name row splits the
    bar into equal parts (used for two chords per 4/4 bar)."""
    prog = []
    for row in rows:
        names = (row,) if isinstance(row, str) else tuple(row)
        share = float(bpb) / len(names)
        prog.append([(lib[n], share) for n in names])
    return prog


@dataclass
class Event:
    beat: float
    midi: int
    gate: float          # note-on duration, in beats
    vel: float           # 0..1
    release: float       # damper fade, in seconds
    voice: str = "lead"
    micro: float = 0.0   # extra offset in seconds (chord roll / grace timing)
    pan: float | None = None


@dataclass(frozen=True)
class TrackSpec:
    id: str
    title: str
    subtitle: str
    mood: str
    key: str
    bpm: int
    bars: int
    bpb: int
    accent: str
    seed: int
    brightness: float = 0.52
    wet: float = 0.20
    rt60: float = 1.6
    jitter_s: float = 0.004
    swing: float = 0.0


@dataclass
class Arrangement:
    spec: TrackSpec
    events: list[Event] = field(default_factory=list)
    prog: list[list[tuple[Chord, float]]] = field(default_factory=list)

    def add(self, pitch, beat: float, gate: float, vel: float, release: float = 0.22,
            voice: str = "lead", pan: float | None = None, micro: float = 0.0):
        midi = note_to_midi(pitch) if isinstance(pitch, str) else int(pitch)
        if not 21 <= midi <= 108:
            raise ValueError("MIDI out of range: " + str(midi))
        if gate <= 0 or release <= 0:
            raise ValueError("gate/release must be positive")
        self.events.append(Event(float(beat), midi, float(gate), float(vel), float(release),
                                 voice, float(micro), pan))

    def add_chord(self, pitches, beat: float, gate: float, vel: float, roll_s: float = 0.012,
                  release: float = 0.22, voice: str = "comp", pan: float | None = None):
        ps = sorted(note_to_midi(p) if isinstance(p, str) else int(p) for p in pitches)
        for i, p in enumerate(ps):
            self.add(p, beat, gate, vel, release=release, voice=voice, pan=pan, micro=roll_s * i)


def _parse_melody(text: str, expected_beats: float):
    """Parse 'E5:.5 G5:.5 r:1' into (offset, duration, name-or-None) tuples."""
    parsed = []
    pos = 0.0
    for token in text.split():
        if ":" not in token:
            raise ValueError("bad melody token: " + repr(token))
        name, dur_s = token.split(":", 1)
        dur = float(dur_s)
        if dur <= 0:
            raise ValueError("non-positive duration in melody token: " + token)
        if name.lower() == "r":
            parsed.append((pos, dur, None))
        else:
            note_to_midi(name)
            parsed.append((pos, dur, name))
        pos += dur
    if abs(pos - expected_beats) > 1e-6:
        raise ValueError("melody bar has %.3f beats, expected %.3f: %r" % (pos, expected_beats, text))
    return parsed


def add_melody(arr: Arrangement, bar_no: int, text: str, vel: float, *,
               gate_scale: float = 1.0, release: float = 0.22, voice: str = "lead",
               transpose: int = 0):
    start = (bar_no - 1) * arr.spec.bpb
    for off, dur, name in _parse_melody(text, arr.spec.bpb):
        if name is None:
            continue
        accent = 0.012 if abs(off) < 1e-9 else 0.0
        arr.add(note_to_midi(name) + transpose, start + off, dur * gate_scale,
                float(np.clip(vel + accent, 0.05, 0.95)), release=release, voice=voice)


def add_melody_seq(arr: Arrangement, start_bar: int, entries, vel: float | None = None, **kwargs):
    """entries: strings, or (string, velocity) pairs. start_bar is 1-based."""
    for i, entry in enumerate(entries):
        if isinstance(entry, str):
            text, v = entry, vel
        else:
            text, v = entry
        if v is None:
            raise ValueError("no velocity supplied for melody entry")
        add_melody(arr, start_bar + i, text, v, **kwargs)


def add_arp(arr: Arrangement, bar_no: int, step_beats: float, pattern, vel: float, gate: float,
            release: float, accents=None, *, bass_vel: float | None = None,
            bass_gate_scale: float = 0.90, bass_release: float = 0.25, voice: str = "comp"):
    """Broken-chord pattern using indices into (bass, tone1, tone2, tone3, tone4).

    The pattern is restarted at every chord change. Indices normally are 1..4.
    If bass_vel is given a sustained bass note is added at each chord change.
    """
    start = (bar_no - 1) * arr.spec.bpb
    seg = start
    for chord, beats in arr.prog[bar_no - 1]:
        pool = (chord.bass,) + chord.tones
        nsteps = int(round(beats / step_beats))
        for j in range(nsteps):
            idx = pattern[j % len(pattern)]
            v = vel + (accents[j % len(accents)] if accents else 0.0)
            arr.add(pool[idx], seg + j * step_beats, gate, float(np.clip(v, 0.05, 0.95)),
                    release=release, voice=voice)
        if bass_vel is not None:
            arr.add(chord.bass, seg, beats * bass_gate_scale, bass_vel,
                    release=bass_release, voice="bass")
        seg += beats


# ---------------------------------------------------------------------------
# Additive piano voice
# ---------------------------------------------------------------------------

class PianoSynth:
    """A small physically-flavoured additive piano.

    Each string partial is inharmonic (stretched), gets two slightly detuned
    unison components and its own decay constant.  A short band-limited noise
    burst supplies the hammer/attack chiff.
    """

    def __init__(self, seed: int, brightness: float):
        self.seed = int(seed)
        self.brightness = float(brightness)
        self.rng = np.random.default_rng(self.seed ^ 0xA53C9E1D)
        self.hammers = self._build_hammers()

    def _build_hammers(self, count: int = 8):
        rng = np.random.default_rng(self.seed ^ 0x51F15EED)
        n = int(0.035 * SR)
        tt = np.arange(n, dtype=np.float64) / SR
        freqs = np.fft.rfftfreq(n, 1.0 / SR)
        # Broad, slightly mid-high weighted stroke noise (not a bright hiss).
        band = (freqs / 1700.0) ** 0.8 / (1.0 + (freqs / 4300.0) ** 2.2)
        band[freqs < 350.0] = 0.0
        out = []
        for _ in range(count):
            noise = rng.standard_normal(n)
            shaped = np.fft.irfft(np.fft.rfft(noise) * band, n=n)
            env = (1.0 - np.exp(-tt / 0.00035)) * np.exp(-tt / 0.0075)
            burst = shaped * env
            burst /= max(np.sqrt(np.mean(burst * burst)), 1e-9)
            # Short fade end to avoid any tail click.
            burst *= np.minimum(1.0, np.linspace(1.0, 0.0, n) * 16.0)
            out.append(burst)
        return out

    def note(self, midi: int, gate_s: float, release_s: float, vel: float) -> np.ndarray:
        vel = float(np.clip(vel, 0.05, 0.95))
        gate_s = max(float(gate_s), 0.02)
        release_s = max(float(release_s), 0.015)
        n = int(round((gate_s + release_s) * SR))
        if n < 32:
            n = 32
        t = np.arange(n, dtype=np.float64) / SR
        f0 = 440.0 * 2.0 ** ((midi - 69) / 12.0)

        # Inharmonicity rises with pitch: B ~ 0.00005 at C2, 0.00017 at C4.
        inharm = float(np.clip(0.00005 + (midi - 36) * 0.000005, 0.000035, 0.00055))
        kmax = min(24, max(2, int(np.floor(13200.0 / f0))))
        ks = np.arange(1, kmax + 1, dtype=np.float64)
        freqs = ks * f0 * np.sqrt(1.0 + inharm * ks * ks)
        keep = freqs < 15200.0
        ks, freqs = ks[keep], freqs[keep]
        nk = len(ks)

        # Velocity and per-track brightness shape both the spectral tilt and
        # the upper cutoff. Lower strings are allowed a little more brightness.
        tilt = 1.24 - 0.27 * vel + 0.30 * (0.5 - self.brightness)
        fc = (1500.0 + 3900.0 * (vel ** 1.15) + 1400.0 * self.brightness)
        fc *= 2.0 ** (-(midi - 60) / 48.0)
        comb = 0.30 + 0.70 * np.abs(np.sin(np.pi * ks * 0.12))
        raw = comb * (ks ** (-tilt)) * np.exp(-freqs / fc)
        raw *= (1.0 + 0.20 * np.exp(-((freqs - 420.0) / 190.0) ** 2)
                + 0.10 * np.exp(-((freqs - 2600.0) / 800.0) ** 2))
        raw /= max(np.sqrt(np.sum(raw * raw)), 1e-9)

        # Gentle pitch compensation keeps high notes from sounding brittle.
        amp = (vel ** 1.5) * (2.0 ** (-(midi - 60) / 120.0))
        tau0 = 3.8 * 2.0 ** (-(midi - 60) / 30.0)
        tau_k = tau0 / (1.0 + 0.07 * (ks - 1.0) ** 1.2)

        # Two strings per partial with a tiny random phase difference produce
        # slow beating and an acoustic, non-static sustain.
        cents = 0.33 + 0.05 * ks
        dr = 2.0 ** (cents / 1200.0) - 1.0
        ph1 = self.rng.uniform(0.0, 2.0 * np.pi, nk)
        ph2 = self.rng.uniform(0.0, 2.0 * np.pi, nk)
        mono = np.zeros(n, dtype=np.float64)
        two_pi_t = 2.0 * np.pi * t
        for i in range(nk):
            f = freqs[i]
            env = (0.82 * np.exp(-t / tau_k[i])
                   + 0.18 * np.exp(-t / (tau_k[i] * 0.20)))
            s = (0.56 * np.sin(two_pi_t * f * (1.0 - dr[i]) + ph1[i])
                 + 0.44 * np.sin(two_pi_t * f * (1.0 + dr[i]) + ph2[i]))
            mono += (raw[i] * amp) * env * s

        attack = 1.0 - np.exp(-t / (0.0015 + 0.0025 * (1.0 - vel)))
        mono *= attack

        # Damper falls at the end of the written gate and fades smoothly.
        u = np.clip((t - gate_s) / release_s, 0.0, 1.0)
        mono *= np.where(t > gate_s, 0.5 * (1.0 + np.cos(np.pi * u)), 1.0)

        # Hammer/attack transient (peak-normalised, kept subtle).
        h = self.hammers[int(self.rng.integers(0, len(self.hammers)))]
        m = min(n, len(h))
        mono[:m] += h[:m] * amp * (0.035 + 0.035 * vel)

        return mono


# ---------------------------------------------------------------------------
# Mixing, circular reverb, edge guard and metering
# ---------------------------------------------------------------------------

def _pan_for_voice(voice: str, midi: int) -> float:
    if voice == "bass":
        return float(np.clip(0.43 + (midi - 45) * 0.003, 0.33, 0.50))
    if voice == "lead":
        return float(np.clip(0.50 + (midi - 72) * 0.005, 0.43, 0.63))
    if voice in ("spark", "halo"):
        return float(np.clip(0.50 + (midi - 72) * 0.007, 0.48, 0.74))
    return float(np.clip(0.50 + (midi - 60) * 0.0075, 0.28, 0.72))


def make_reverb_ir(rt60: float, seed: int) -> np.ndarray:
    """Stereo diffuse room impulse response, unit energy per channel."""
    rng = np.random.default_rng(seed ^ 0xC0FFEE11)
    predelay = 0.012
    n = int((rt60 + predelay) * SR)
    t = np.arange(n, dtype=np.float64) / SR
    tau = rt60 / 6.907755
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    # Air/room absorption: gently band-limit the diffuse field.
    band = (freqs / 150.0) / np.sqrt(1.0 + (freqs / 150.0) ** 2)
    band *= 1.0 / np.sqrt(1.0 + (freqs / 6800.0) ** 4.0)
    pd = int(predelay * SR)
    out = np.empty((2, n), dtype=np.float64)
    for c in range(2):
        noise = rng.standard_normal(n)
        shaped = np.fft.irfft(np.fft.rfft(noise) * band, n=n)
        env = np.exp(-t / tau) * (1.0 - np.exp(-t / 0.014))
        h = shaped * env
        h = np.concatenate([np.zeros(pd), h])[:n]
        h[-int(0.03 * SR):] *= np.linspace(1.0, 0.0, int(0.03 * SR))
        h /= max(np.sqrt(np.sum(h * h)), 1e-9)
        out[c] = h
    return out


def render_audio(arr: Arrangement, log=print):
    spec = arr.spec
    beat_s = 60.0 / spec.bpm
    nominal = spec.bars * spec.bpb * beat_s
    n_loop = int(round(nominal * SR))
    n_events = len(arr.events)

    synth = PianoSynth(spec.seed, spec.brightness)
    human_rng = np.random.default_rng(spec.seed ^ 0x5A17BEEF)

    # Pre-compute event onsets and gates so the dry buffer can include all tails.
    prepared = []
    max_total_s = 0.0
    for ev in arr.events:
        b = ev.beat
        frac = b - math.floor(b)
        if spec.swing and abs(frac - 0.5) < 1e-6:
            b += spec.swing
        start_s = b * beat_s + ev.micro + human_rng.normal(0.0, spec.jitter_s)
        start_s = max(0.0, start_s)
        n_gate = max(16, int(round(ev.gate * beat_s * SR)))
        n_rel = max(32, int(round(ev.release * SR)))
        v = float(np.clip(ev.vel * (1.0 + human_rng.normal(0.0, 0.018)), 0.05, 0.95))
        vq = round(v * 100.0) / 100.0
        prepared.append((start_s, ev, n_gate, n_rel, vq))
        max_total_s = max(max_total_s, start_s + (n_gate + n_rel) / SR)

    tail_s = max(0.5, max_total_s - nominal + 0.1)
    n_total = n_loop + int(math.ceil(tail_s * SR)) + 64
    dry = np.zeros((2, n_total), dtype=np.float64)
    cache: dict[tuple[int, int, int, int], np.ndarray] = {}

    for start_s, ev, n_gate, n_rel, vq in prepared:
        key = (ev.midi, n_gate, n_rel, int(round(vq * 100)))
        wav = cache.get(key)
        if wav is None:
            wav = synth.note(ev.midi, n_gate / SR, n_rel / SR, vq)
            cache[key] = wav
        st = int(round(start_s * SR))
        if st >= n_total:
            continue
        m = min(len(wav), n_total - st)
        pan = ev.pan if ev.pan is not None else _pan_for_voice(ev.voice, ev.midi)
        left_gain = math.cos(0.5 * math.pi * pan)
        right_gain = math.sin(0.5 * math.pi * pan)
        dry[0, st:st + m] += wav[:m] * left_gain
        dry[1, st:st + m] += wav[:m] * right_gain

    # Fold the note tails back over the top: the cycle is now circular.
    folded = dry[:, :n_loop].copy()
    extra = n_total - n_loop
    put = min(extra, n_loop)
    folded[:, :put] += dry[:, n_loop:n_loop + put]

    # Circular convolution with the synthetic room keeps the wrap-around tail.
    ir = make_reverb_ir(spec.rt60, spec.seed)
    mix = np.empty((2, n_loop), dtype=np.float64)
    for c in range(2):
        wet = np.fft.irfft(np.fft.rfft(folded[c], n=n_loop) * np.fft.rfft(ir[c], n=n_loop),
                           n=n_loop)
        mix[c] = folded[c] + spec.wet * wet

    # Remove DC / subsonics below the lowest piano fundamental (circularly, so
    # the loop seam stays intact). 18 Hz leaves the actual bass notes untouched.
    f = np.fft.rfftfreq(n_loop, 1.0 / SR)
    hp = (f / 18.0) ** 2 / (1.0 + (f / 18.0) ** 2)
    for c in range(2):
        mix[c] = np.fft.irfft(np.fft.rfft(mix[c]) * hp, n=n_loop)

    # Keep a safe -1.3 dBFS ceiling in the PCM; no clipping is introduced.
    pre_peak = float(np.max(np.abs(mix)))
    mix *= TARGET_PEAK / pre_peak

    # Six-millisecond guard ramps cover the MP3 boundary and first-play click.
    nfade = int(EDGE_GUARD_SECONDS * SR)
    ramp = 0.5 - 0.5 * np.cos(np.pi * np.arange(nfade, dtype=np.float64) / (nfade - 1))
    mix[:, :nfade] *= ramp
    mix[:, -nfade:] *= ramp[::-1]

    peak = float(np.max(np.abs(mix)))
    rms = float(np.sqrt(np.mean(mix * mix)))
    metrics = {
        "id": spec.id,
        "target_seconds": round(nominal, 5),
        "duration": round(n_loop / SR, 2),
        "samples": int(n_loop),
        "events": n_events,
        "unique_notes": len(cache),
        "peak_dbfs": round(20.0 * math.log10(max(peak, 1e-12)), 2),
        "rms_dbfs": round(20.0 * math.log10(max(rms, 1e-12)), 2),
        "crest_db": round(20.0 * math.log10(max(peak, 1e-12) / max(rms, 1e-12)), 2),
        "clipped": int(np.sum(np.abs(mix) >= 0.999)),
        "elapsed_render_s": None,
    }
    return mix, metrics


# === TRACK BUILDERS ===

# Shared accompaniment patterns. Indices count the chord pool:
# 0 = bass, 1..4 = the four upper tones of the chord.
FLOW8 = (1, 2, 3, 4, 3, 2, 1, 2)
FLOW8_ACC = (0.035, -0.015, 0.0, 0.015, 0.030, -0.005, -0.012, 0.0)


def add_bounce(arr: Arrangement, bar_no: int, vel: float = 0.42):
    """Sunny, syncopated left-hand bounce in two-beat cells (ORANGE SODA, B)."""
    start = (bar_no - 1) * arr.spec.bpb
    seg = start
    for chord, beats in arr.prog[bar_no - 1]:
        chunks = max(1, int(round(beats / 2.0)))
        for h in range(chunks):
            s = seg + h * 2.0
            bp = chord.bass + (7 if h % 2 == 1 else 0)
            arr.add(bp, s, 0.55, vel + 0.15, release=0.12, voice="bass")
            arr.add_chord(chord.tones[:3], s + 0.5, 0.27, vel + 0.025,
                          roll_s=0.010, release=0.13, voice="comp")
            arr.add(chord.tones[3], s + 1.0, 0.22, vel - 0.015, release=0.11, voice="comp")
            arr.add_chord(chord.tones[1:], s + 1.5, 0.25, vel + 0.005,
                          roll_s=0.008, release=0.11, voice="comp")
        seg += beats


def add_stride(arr: Arrangement, bar_no: int, vel: float = 0.42):
    """Light two-feel stride: soft bass, rolled chord, cheeky off-beat top."""
    start = (bar_no - 1) * arr.spec.bpb
    seg = start
    for chord, beats in arr.prog[bar_no - 1]:
        chunks = max(1, int(round(beats / 2.0)))
        for h in range(chunks):
            s = seg + h * 2.0
            bp = chord.bass + (7 if h % 2 == 1 else 0)
            arr.add(bp, s, 0.70, vel + 0.15, release=0.12, voice="bass")
            arr.add_chord(chord.tones[:3], s + 1.0, 0.30, vel + 0.01,
                          roll_s=0.010, release=0.12, voice="comp")
            arr.add(chord.tones[3], s + 1.5, 0.20, vel - 0.005, release=0.10, voice="comp")
        seg += beats


def add_cloud_waltz(arr: Arrangement, bar_no: int, vel: float, mode: str = "a"):
    """3/4 floating broken chords: a low bass, then five or six ripples."""
    start = (bar_no - 1) * arr.spec.bpb
    chord, beats = arr.prog[bar_no - 1][0]
    pool = (chord.bass,) + chord.tones
    arr.add(chord.bass, start, float(beats) - 0.40, vel + 0.13, release=0.28, voice="bass")
    if mode == "a":
        positions = (0.5, 1.0, 1.5, 2.0, 2.5)
        pattern = (1, 2, 3, 4, 3)
        accents = (0.025, 0.0, 0.015, 0.030, 0.0)
        arr.add(chord.tones[3] - 12, start, 2.2, vel - 0.035, release=0.3, voice="halo")
        gate, release = 0.62, 0.22
    else:
        positions = (0.0, 0.5, 1.0, 1.5, 2.0, 2.5)
        pattern = (1, 2, 3, 4, 3, 2)
        accents = (0.030, 0.0, 0.020, 0.035, 0.020, 0.0)
        gate, release = 0.55, 0.22
    for pos, idx, acc in zip(positions, pattern, accents):
        arr.add(pool[idx], start + pos, gate, vel + acc, release=release, voice="comp")


def add_moon_cradle(arr: Arrangement, bar_no: int, vel: float):
    """Slow two-beat rock: soft bass pulse, rolled inner chord and a top echo."""
    start = (bar_no - 1) * arr.spec.bpb
    seg = start
    for chord, beats in arr.prog[bar_no - 1]:
        chunks = max(1, int(round(beats / 2.0)))
        for h in range(chunks):
            s = seg + h * 2.0
            bp = chord.bass + (7 if h % 2 == 1 else 0)
            arr.add(bp, s, 1.68, vel + 0.14, release=0.24, voice="bass")
            arr.add(chord.tones[0], s + 0.5, 0.44, vel - 0.035, release=0.20, voice="comp")
            arr.add_chord(chord.tones[1:], s + 1.0, 0.70, vel - 0.010,
                          roll_s=0.018, release=0.22, voice="comp")
            arr.add(chord.tones[3], s + 1.5, 0.34, vel - 0.040, release=0.19, voice="comp")
        seg += beats


# ---------------------------------------------------------------------------
# 01 — 橘子汽水 / orange-soda
# ---------------------------------------------------------------------------

def build_orange_soda() -> Arrangement:
    spec = TrackSpec(
        id="orange-soda", title="橘子汽水", subtitle="Sunny Fizz", mood="晴朗", key="C 大调",
        bpm=112, bars=24, bpb=4, accent="#FFB13B", seed=1101, brightness=0.68,
        wet=0.17, rt60=1.35, jitter_s=0.0040,
    )
    arr = Arrangement(spec)
    lib = {
        "Cmaj9": ch("Cmaj9", "C2", "E3", "G3", "B3", "D4"),
        "Fmaj9": ch("Fmaj9", "F2", "E3", "A3", "C4", "G4"),
        "G9sus4": ch("G9sus4", "G2", "C4", "D4", "F4", "A4"),
        "Em7": ch("Em7", "E2", "G3", "B3", "D4", "E4"),
        "Am9": ch("Am9", "A2", "C4", "E4", "G4", "B4"),
        "Dm9": ch("Dm9", "D2", "F3", "A3", "C4", "E4"),
        "G13": ch("G13", "G2", "F3", "A3", "B3", "E4"),
        "C6/E": ch("C6/E", "E2", "G3", "C4", "E4", "A4"),
        "E9": ch("E9", "E2", "G#3", "B3", "D4", "F#4"),
    }
    rows = [
        ("Cmaj9",), ("Fmaj9", "G9sus4"),                              # 1-2 intro
        ("Fmaj9",), ("G9sus4",), ("Em7",), ("Am9",),                   # 3-6 A
        ("Dm9",), ("G13",), ("Cmaj9",), ("Fmaj9", "G9sus4"),           # 7-10 A
        ("Am9",), ("Fmaj9",), ("C6/E",), ("G9sus4",),                  # 11-14 B
        ("Dm9",), ("E9",), ("Am9",), ("Dm9", "G13"),                   # 15-18 B
        ("Fmaj9",), ("G9sus4",), ("Em7",), ("Am9",),                   # 19-22 A'
        ("Fmaj9", "G9sus4"), ("Cmaj9",),                               # 23-24 outro
    ]
    arr.prog = make_prog(lib, rows, spec.bpb)

    # Intro: sparse, soft "first sip" of the hook.
    for bar_no in (1, 2):
        add_arp(arr, bar_no, 0.5, FLOW8, 0.33, 0.56, 0.24, FLOW8_ACC,
                bass_vel=0.40, bass_gate_scale=0.93, voice="comp")
    add_melody_seq(arr, 1, [
        ("G5:.5 E5:.5 D5:1 E5:.5 G5:.5 A5:1", 0.55),
        ("G5:.5 A5:.5 C6:1 A5:.5 G5:.5 E5:1", 0.58),
    ], release=0.22)

    # A: the sunny, singing main theme.
    for bar_no in range(3, 11):
        add_arp(arr, bar_no, 0.5, FLOW8, 0.415, 0.50, 0.20, FLOW8_ACC,
                bass_vel=0.50, bass_gate_scale=0.90, voice="comp")
    add_melody_seq(arr, 3, [
        ("E5:.5 G5:.5 A5:1 G5:.5 E5:.5 C5:1", 0.70),
        ("D5:.5 E5:.5 G5:1 A5:.5 G5:.5 D5:1", 0.71),
        ("B4:.5 D5:.5 G5:1 E5:.5 G5:.5 B5:1", 0.73),
        ("A5:.5 G5:.5 E5:1.5 C5:.5 D5:.5 E5:.5", 0.75),
        ("F5:.5 A5:.5 C6:1 A5:.5 F5:.5 E5:1", 0.75),
        ("D5:.5 E5:.5 G5:1 B5:.5 A5:.5 G5:1", 0.77),
        ("E5:.5 G5:.5 C6:1.5 B5:.5 G5:.5 E5:.5", 0.79),
        ("D5:.5 E5:.5 F5:.5 E5:.5 D5:.5 E5:.5 G5:.5 A5:.5", 0.72),
    ], release=0.22)

    # B: brighter colour chords and a playful syncopated left hand.
    for bar_no in range(11, 19):
        add_bounce(arr, bar_no, vel=0.425)
    add_melody_seq(arr, 11, [
        ("E5:.5 A5:.5 C6:1 B5:.5 A5:.5 E5:1", 0.76),
        ("F5:.5 A5:.5 C6:1 A5:.5 G5:.5 F5:1", 0.78),
        ("E5:.5 G5:.5 C6:1 B5:.5 G5:.5 E5:1", 0.78),
        ("D5:.5 G5:.5 A5:1 C6:.5 A5:.5 G5:1", 0.80),
        ("F5:.5 A5:.5 D6:1 C6:.5 A5:.5 F5:1", 0.80),
        ("E5:.5 G#5:.5 B5:1 A5:.5 G#5:.5 E5:1", 0.82),
        ("A5:.5 C6:.5 B5:.5 A5:.5 G5:.5 E5:.5 C5:.5 E5:.5", 0.80),
        ("D5:.5 F5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5 B4:.5", 0.78),
    ], release=0.22)

    # A': the hook returns over the opening changes.
    for bar_no in range(19, 23):
        add_arp(arr, bar_no, 0.5, FLOW8, 0.395, 0.50, 0.20, FLOW8_ACC,
                bass_vel=0.49, bass_gate_scale=0.90, voice="comp")
    add_melody_seq(arr, 19, [
        ("E5:.5 G5:.5 A5:1 G5:.5 E5:.5 C5:1", 0.74),
        ("D5:.5 E5:.5 G5:1 A5:.5 G5:.5 D5:1", 0.75),
        ("B4:.5 D5:.5 G5:1 E5:.5 G5:.5 B5:1", 0.76),
        ("A5:.5 G5:.5 E5:1.5 C5:.5 D5:.5 E5:.5", 0.76),
    ], release=0.22)

    # Outro: a short echo that closes on the tonic and hands back to the intro.
    for bar_no in (23, 24):
        add_arp(arr, bar_no, 0.5, FLOW8, 0.34, 0.56, 0.24, FLOW8_ACC,
                bass_vel=0.42, bass_gate_scale=0.93, voice="comp")
    add_melody_seq(arr, 23, [
        ("A5:.5 G5:.5 E5:1 C5:.5 D5:.5 E5:1", 0.64),
        ("G5:.5 E5:.5 D5:1 C5:2", 0.57),
    ], release=0.24)
    return arr


# ---------------------------------------------------------------------------
# 02 — 云朵来信 / cloud-letter
# ---------------------------------------------------------------------------

def build_cloud_letter() -> Arrangement:
    spec = TrackSpec(
        id="cloud-letter", title="云朵来信", subtitle="A Cloud's Letter", mood="温柔", key="F 大调",
        bpm=92, bars=24, bpb=3, accent="#A8C8EC", seed=2202, brightness=0.44,
        wet=0.24, rt60=1.90, jitter_s=0.0055,
    )
    arr = Arrangement(spec)
    lib = {
        "Fmaj9": ch("Fmaj9", "F2", "E3", "A3", "C4", "G4"),
        "Dm9": ch("Dm9", "D2", "F3", "A3", "C4", "E4"),
        "Bbmaj9": ch("Bbmaj9", "Bb2", "D3", "F3", "A3", "C4"),
        "C9": ch("C9", "C2", "E3", "G3", "Bb3", "D4"),
        "Fmaj7/A": ch("Fmaj7/A", "A2", "F3", "A3", "C4", "E4"),
        "Gm9": ch("Gm9", "G2", "Bb3", "D4", "F4", "A4"),
        "Am9": ch("Am9", "A2", "C4", "E4", "G4", "B4"),
        "A7sus4": ch("A7sus4", "A2", "D4", "E4", "G4", "A4"),
    }
    rows = [
        ("Fmaj9",),                                                    # 1 intro
        ("Fmaj9",), ("Dm9",), ("Bbmaj9",), ("C9",),                    # 2-5 A
        ("Fmaj7/A",), ("Bbmaj9",), ("Gm9",), ("C9",),                  # 6-9 A
        ("Dm9",), ("Am9",), ("Bbmaj9",), ("Fmaj9",),                   # 10-13 B
        ("Gm9",), ("C9",), ("A7sus4",), ("Dm9",),                      # 14-17 B
        ("Fmaj9",), ("Dm9",), ("Bbmaj9",), ("C9",),                    # 18-21 A'
        ("Gm9",), ("C9",), ("Fmaj9",),                                 # 22-24 coda
    ]
    arr.prog = make_prog(lib, rows, spec.bpb)

    add_cloud_waltz(arr, 1, vel=0.32, mode="a")
    add_melody(arr, 1, "C6:1 A5:1 F5:1", 0.50, release=0.24)

    for bar_no in range(2, 10):
        add_cloud_waltz(arr, bar_no, vel=0.38, mode="a")
    add_melody_seq(arr, 2, [
        ("A5:1 G5:.5 F5:.5 E5:1", 0.61),
        ("F5:.5 E5:.5 D5:1 C5:1", 0.62),
        ("D5:.5 F5:.5 G5:.5 A5:1 G5:.5", 0.63),
        ("G5:1.5 F5:.5 E5:1", 0.65),
        ("F5:1 A5:.5 C6:.5 A5:1", 0.66),
        ("Bb5:.5 A5:.5 F5:1 D5:1", 0.67),
        ("Bb5:1 G5:.5 F5:.5 D5:1", 0.64),
        ("G5:.5 A5:.5 C6:1.5 A5:.5", 0.62),
    ], release=0.24)

    for bar_no in range(10, 18):
        add_cloud_waltz(arr, bar_no, vel=0.42, mode="b")
    add_melody_seq(arr, 10, [
        ("D6:1 C6:.5 A5:1.5", 0.70),
        ("C6:.5 Bb5:.5 A5:1 G5:1", 0.70),
        ("A5:.5 G5:.5 F5:.5 G5:.5 A5:1", 0.70),
        ("C6:1.5 A5:.5 F5:1", 0.72),
        ("Bb5:.5 A5:.5 G5:1 D5:1", 0.70),
        ("E5:.5 G5:.5 C6:1 Bb5:.5 A5:.5", 0.70),
        ("E5:.5 G5:.5 A5:1 G5:.5 E5:.5", 0.66),
        ("F5:1 E5:.5 D5:.5 A4:1", 0.64),
    ], release=0.24)

    for bar_no in range(18, 22):
        add_cloud_waltz(arr, bar_no, vel=0.38, mode="a")
    add_melody_seq(arr, 18, [
        ("A5:1 G5:.5 F5:.5 E5:1", 0.63),
        ("F5:.5 E5:.5 D5:1 C5:1", 0.64),
        ("D5:.5 F5:.5 G5:.5 A5:1 G5:.5", 0.64),
        ("G5:1.5 F5:.5 E5:1", 0.65),
    ], release=0.24)

    for bar_no in range(22, 25):
        add_cloud_waltz(arr, bar_no, vel=0.33, mode="a")
    add_melody_seq(arr, 22, [
        ("D5:.5 F5:.5 G5:1 Bb5:1", 0.58),
        ("A5:1 G5:.5 F5:.5 E5:1", 0.57),
        ("F5:.5 G5:.5 A5:1 C6:.5 A5:.5", 0.52),
    ], release=0.25)
    return arr


# ---------------------------------------------------------------------------
# 03 — 夜航 / night-flight
# ---------------------------------------------------------------------------

def build_night_flight() -> Arrangement:
    spec = TrackSpec(
        id="night-flight", title="夜航", subtitle="Lights Below Stars", mood="夜晚", key="D 小调",
        bpm=78, bars=16, bpb=4, accent="#6F7DE0", seed=3303, brightness=0.38,
        wet=0.27, rt60=2.20, jitter_s=0.0050,
    )
    arr = Arrangement(spec)
    lib = {
        "Dm9": ch("Dm9", "D2", "F3", "A3", "C4", "E4"),
        "Bbmaj9": ch("Bbmaj9", "Bb1", "D4", "F4", "A4", "C5"),
        "Gm9": ch("Gm9", "G2", "Bb3", "D4", "F4", "A4"),
        "A7sus4": ch("A7sus4", "A2", "D4", "E4", "G4", "A4"),
        "A7": ch("A7", "A2", "C#4", "E4", "G4", "A4"),
        "Fmaj9": ch("Fmaj9", "F2", "E3", "A3", "C4", "G4"),
        "Cadd9/E": ch("Cadd9/E", "E2", "G3", "C4", "D4", "E4"),
        "Em9": ch("Em9", "E2", "G3", "B3", "D4", "F#4"),
    }
    rows = [
        ("Dm9",), ("Bbmaj9",), ("Gm9",), ("A7sus4", "A7"),              # 1-4 A
        ("Dm9",), ("Bbmaj9",), ("Gm9",), ("A7sus4", "A7"),              # 5-8 A
        ("Fmaj9",), ("Cadd9/E",), ("Dm9",), ("A7sus4",),                # 9-12 B
        ("Bbmaj9",), ("Gm9",), ("Em9",), ("A7sus4", "A7"),              # 13-16 B
    ]
    arr.prog = make_prog(lib, rows, spec.bpb)

    acc_night = (0.030, 0.0, 0.010, 0.018, 0.030, 0.005, 0.0, 0.012)
    for bar_no in range(1, 9):
        add_arp(arr, bar_no, 0.5, FLOW8, 0.35, 0.64, 0.25, acc_night,
                bass_vel=0.47, bass_gate_scale=0.94, bass_release=0.30, voice="comp")
    add_melody_seq(arr, 1, [
        ("A4:.5 C5:.5 D5:1 E5:.5 F5:.5 E5:1", 0.62),
        ("D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1", 0.65),
        ("Bb4:.5 D5:.5 G5:1 F5:.5 E5:.5 D5:1", 0.65),
        ("E5:.5 D5:.5 E5:1 G5:.5 E5:.5 C#5:1", 0.67),
        ("F5:.5 A5:.5 D6:1 C6:.5 A5:.5 F5:1", 0.67),
        ("G5:.5 A5:.5 Bb5:1 A5:.5 G5:.5 F5:1", 0.69),
        ("E5:.5 F5:.5 G5:1 Bb5:.5 A5:.5 G5:1", 0.69),
        ("E5:.5 G5:.5 A5:1 G5:.5 E5:.5 C#5:1", 0.67),
    ], release=0.25)

    # B: relative major lifts the night air; a quiet halo fills the harmony.
    for bar_no in range(9, 17):
        add_arp(arr, bar_no, 0.5, (1, 2, 3, 4, 3, 4, 2, 3), 0.37, 0.64, 0.25, acc_night,
                bass_vel=0.49, bass_gate_scale=0.94, bass_release=0.30, voice="comp")
        for chord, beats in arr.prog[bar_no - 1]:
            start = (bar_no - 1) * spec.bpb
            # halo chord only in B (keep the ARP and bass as the rhythmic pulse)
            arr.add_chord([chord.tones[1], chord.tones[2]], start, beats * 0.84, 0.17,
                          roll_s=0.030, release=0.42, voice="halo")
    add_melody_seq(arr, 9, [
        ("C5:.5 F5:.5 A5:1 G5:.5 A5:.5 C6:1", 0.72),
        ("B5:.5 G5:.5 E5:1 D5:.5 E5:.5 G5:1", 0.72),
        ("A5:1 F5:.5 E5:.5 D5:1.5 C5:.5", 0.72),
        ("D5:.5 E5:.5 G5:1 A5:1.5 G5:.5", 0.72),
        ("F5:.5 Bb5:.5 D6:1 C6:.5 Bb5:.5 A5:1", 0.73),
        ("G5:.5 Bb5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:1", 0.72),
        ("E5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1", 0.72),
        ("E5:.5 D5:.5 E5:1 G5:.5 E5:.5 C#5:1", 0.68),
    ], release=0.25)
    return arr


# ---------------------------------------------------------------------------
# 04 — 晚风便利店 / breeze-store
# ---------------------------------------------------------------------------

def build_late_wind_store() -> Arrangement:
    spec = TrackSpec(
        id="breeze-store", title="晚风便利店", subtitle="Open Late for You", mood="俏皮", key="G 大调",
        bpm=120, bars=22, bpb=4, accent="#F58B7A", seed=4404, brightness=0.69,
        wet=0.15, rt60=1.15, jitter_s=0.0038, swing=0.065,
    )
    arr = Arrangement(spec)
    lib = {
        "G6/9": ch("G6/9", "G2", "A3", "B3", "D4", "E4"),
        "Em9": ch("Em9", "E2", "G3", "B3", "D4", "F#4"),
        "Am9": ch("Am9", "A2", "C4", "E4", "G4", "B4"),
        "D13": ch("D13", "D2", "F#3", "C4", "E4", "B4"),
        "D9": ch("D9", "D2", "F#3", "A3", "C4", "E4"),
        "B7b9": ch("B7b9", "B2", "D#4", "F#4", "A4", "C5"),
        "A13": ch("A13", "A2", "F#3", "B3", "C#4", "G4"),
        "Cmaj9": ch("Cmaj9", "C2", "E3", "G3", "B3", "D4"),
        "C#dim7": ch("C#dim7", "C#2", "E3", "G3", "Bb3", "C#4"),
        "G/D": ch("G/D", "D2", "G3", "B3", "D4", "G4"),
        "E9": ch("E9", "E2", "G#3", "B3", "D4", "F#4"),
        "D9sus4": ch("D9sus4", "D2", "G3", "A3", "C4", "E4"),
    }
    rows = [
        ("G6/9",), ("D9",),                                             # 1-2 intro (door chime)
        ("G6/9",), ("Em9",), ("Am9",), ("D13",),                         # 3-6 A
        ("G6/9",), ("B7b9",), ("Em9",), ("A13", "D9"),                  # 7-10 A
        ("Cmaj9",), ("C#dim7",), ("G/D",), ("D13",),                     # 11-14 B
        ("Am9",), ("D9",), ("B7b9", "E9"), ("Am9", "D9sus4"),           # 15-18 B
        ("G6/9",), ("Em9",), ("Am9",), ("D13",),                         # 19-22 A'
    ]
    arr.prog = make_prog(lib, rows, spec.bpb)

    for bar_no in (1, 2):
        add_stride(arr, bar_no, vel=0.355)
    add_melody_seq(arr, 1, [
        ("D6:.5 B5:.5 G5:1 A5:.5 B5:.5 D6:1", 0.60),
        ("E6:.5 D6:.5 C6:.5 A5:.5 F#5:1 A5:1", 0.61),
    ], gate_scale=0.62, release=0.11)

    for bar_no in range(3, 11):
        add_stride(arr, bar_no, vel=0.415)
    add_melody_seq(arr, 3, [
        ("D5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1", 0.72),
        ("G5:.5 E5:.5 D5:1 E5:.5 G5:.5 B5:1", 0.68),
        ("C6:.5 B5:.5 A5:.5 G5:.5 E5:1 G5:.5 A5:.5", 0.71),
        ("A5:.5 G5:.5 E5:.5 D5:.5 F#5:1 C6:.5 A5:.5", 0.72),
        ("B5:.5 D6:.5 B5:.5 G5:.5 A5:.5 B5:.5 G5:1", 0.71),
        ("F#5:.5 A5:.5 B5:1 C6:.5 B5:.5 A5:1", 0.73),
        ("G5:.5 B5:.5 E6:1 D6:.5 B5:.5 G5:1", 0.72),
        ("E6:.5 C#6:.5 A5:1 F#5:.5 A5:.5 C6:1", 0.72),
    ], gate_scale=0.62, release=0.11)

    acc_swing = (0.030, -0.005, 0.010, 0.020, 0.030, -0.005, 0.010, 0.015)
    for bar_no in range(11, 19):
        add_arp(arr, bar_no, 0.5, (1, 2, 3, 4, 3, 2, 1, 3), 0.385, 0.30, 0.13, acc_swing,
                bass_vel=0.49, bass_gate_scale=0.84, bass_release=0.18, voice="comp")
    add_melody_seq(arr, 11, [
        ("E5:.5 G5:.5 C6:1 B5:.5 G5:.5 E5:1", 0.72),
        ("G5:.5 E5:.5 C#5:.5 E5:.5 G5:1 Bb5:1", 0.70),
        ("B5:.5 D6:.5 B5:.5 G5:.5 D5:1 G5:1", 0.72),
        ("F#5:.5 A5:.5 C6:.5 A5:.5 F#5:1 D5:1", 0.72),
        ("E5:.5 G5:.5 A5:.5 C6:.5 B5:1 A5:1", 0.72),
        ("F#5:.5 A5:.5 D6:1 C6:.5 A5:.5 F#5:1", 0.72),
        ("B5:.5 D#6:.5 F#6:1 G#5:.5 B5:.5 D6:1", 0.70),
        ("A5:.5 C6:.5 E6:1 D6:.5 C6:.5 A5:1", 0.70),
    ], gate_scale=0.62, release=0.11)

    for bar_no in range(19, 23):
        add_stride(arr, bar_no, vel=0.415)
    add_melody_seq(arr, 19, [
        ("D5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1", 0.73),
        ("G5:.5 E5:.5 D5:1 E5:.5 G5:.5 B5:1", 0.70),
        ("C6:.5 B5:.5 A5:.5 G5:.5 E5:1 G5:.5 A5:.5", 0.72),
        ("A5:.5 G5:.5 E5:.5 D5:.5 F#5:1 C6:.5 A5:.5", 0.72),
    ], gate_scale=0.62, release=0.11)
    return arr


# ---------------------------------------------------------------------------
# 05 — 午后阵雨 / afternoon-shower
# ---------------------------------------------------------------------------

def build_afternoon_shower() -> Arrangement:
    spec = TrackSpec(
        id="afternoon-shower", title="午后阵雨", subtitle="Afternoon Shower", mood="清新", key="D 大调",
        bpm=100, bars=20, bpb=4, accent="#55BEB0", seed=5505, brightness=0.63,
        wet=0.21, rt60=1.65, jitter_s=0.0045,
    )
    arr = Arrangement(spec)
    lib = {
        "Dmaj9": ch("Dmaj9", "D2", "F#3", "A3", "C#4", "E4"),
        "Bm9": ch("Bm9", "B1", "D4", "F#4", "A4", "C#5"),
        "Gmaj9": ch("Gmaj9", "G2", "B3", "D4", "F#4", "A4"),
        "A9sus4": ch("A9sus4", "A2", "B3", "D4", "E4", "G4"),
        "A13": ch("A13", "A2", "C#4", "F#4", "G4", "B4"),
        "F#m9": ch("F#m9", "F#2", "A3", "C#4", "E4", "G#4"),
        "B9": ch("B9", "B1", "D#4", "F#4", "A4", "C#5"),
        "Em9": ch("Em9", "E2", "G3", "B3", "D4", "F#4"),
        "A/G": ch("A/G", "G2", "A3", "C#4", "E4", "G4"),
        "Dmaj9/F#": ch("Dmaj9/F#", "F#2", "A3", "C#4", "E4", "F#4"),
    }
    rows = [
        ("Dmaj9",), ("Bm9",), ("Gmaj9",), ("A9sus4", "A13"),            # 1-4 A
        ("F#m9",), ("B9",), ("Em9",), ("A9sus4", "A13"),                # 5-8 A
        ("Gmaj9",), ("A/G",), ("F#m9",), ("B9",),                       # 9-12 B
        ("Em9",), ("A13",), ("Dmaj9/F#",), ("A9sus4", "A13"),           # 13-16 B
        ("Dmaj9",), ("Bm9",), ("Gmaj9",), ("A9sus4", "A13"),            # 17-20 A'
    ]
    arr.prog = make_prog(lib, rows, spec.bpb)

    rain_a = (1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4)
    rain_b = (4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1)
    rain_acc = (0.028, -0.005, 0.0, 0.008, 0.025, -0.005, 0.0, 0.008,
                0.028, -0.005, 0.0, 0.008, 0.025, -0.005, 0.0, 0.008)

    # A: sixteen soft falling raindrops per bar in the left hand.
    for bar_no in range(1, 9):
        pat = rain_a if bar_no % 2 == 1 else rain_b
        add_arp(arr, bar_no, 0.25, pat, 0.315, 0.27, 0.15, rain_acc,
                bass_vel=0.47, bass_gate_scale=0.92, bass_release=0.25, voice="comp")
    add_melody_seq(arr, 1, [
        ("F#5:.5 A5:.5 B5:.5 A5:.5 F#5:.5 E5:.5 D5:1", 0.67),
        ("D5:.5 F#5:.5 A5:1 B5:.5 A5:.5 F#5:1", 0.68),
        ("G5:.5 B5:.5 A5:.5 F#5:.5 E5:.5 F#5:.5 D5:1", 0.70),
        ("E5:.5 F#5:.5 A5:1 B5:.5 A5:.5 G5:.5 E5:.5", 0.70),
        ("F#5:.5 A5:.5 C#6:1 B5:.5 A5:.5 F#5:1", 0.72),
        ("B5:.5 D#6:.5 B5:.5 A5:.5 F#5:1 A5:1", 0.72),
        ("G5:.5 B5:.5 E5:.5 F#5:.5 G5:.5 A5:.5 B5:1", 0.72),
        ("A5:.5 G5:.5 E5:.5 D5:.5 E5:1 G5:.5 A5:.5", 0.70),
    ], release=0.21)

    # B: the shower eases to wide eighth-note ripples and a higher, happy tune.
    for bar_no in range(9, 17):
        add_arp(arr, bar_no, 0.5, (1, 2, 3, 4, 3, 2, 4, 3), 0.365, 0.62, 0.24,
                (0.030, 0.005, 0.015, 0.020, 0.030, 0.005, 0.015, 0.020),
                bass_vel=0.49, bass_gate_scale=0.95, bass_release=0.28, voice="comp")
    add_melody_seq(arr, 9, [
        ("B5:1 A5:.5 G5:.5 F#5:.5 G5:.5 A5:1", 0.74),
        ("A5:.5 B5:.5 C#6:1 B5:.5 A5:.5 G5:1", 0.74),
        ("F#5:.5 A5:.5 C#6:.5 E6:.5 C#6:.5 A5:.5 F#5:1", 0.74),
        ("F#5:.5 A5:.5 B5:.5 A5:.5 F#5:.5 D#5:.5 B4:1", 0.74),
        ("E5:.5 G5:.5 B5:.5 A5:.5 G5:.5 F#5:.5 E5:1", 0.74),
        ("E5:.5 F#5:.5 A5:1 B5:.5 A5:.5 G5:.5 E5:.5", 0.74),
        ("F#5:.5 A5:.5 D6:1 C#6:.5 A5:.5 F#5:1", 0.74),
        ("E5:.5 F#5:.5 A5:1 B5:.5 C#6:.5 A5:.5 G5:.5", 0.72),
    ], release=0.21)

    # A': the rain texture returns with a brighter cadence into the loop.
    for bar_no in range(17, 21):
        pat = rain_a if bar_no % 2 == 1 else rain_b
        add_arp(arr, bar_no, 0.25, pat, 0.33, 0.27, 0.15, rain_acc,
                bass_vel=0.48, bass_gate_scale=0.92, bass_release=0.25, voice="comp")
    add_melody_seq(arr, 17, [
        ("F#5:.5 A5:.5 B5:.5 A5:.5 F#5:.5 E5:.5 D5:1", 0.71),
        ("D5:.5 F#5:.5 A5:1 B5:.5 A5:.5 F#5:1", 0.72),
        ("G5:.5 B5:.5 A5:.5 F#5:.5 E5:.5 F#5:.5 D5:1", 0.72),
        ("E5:.5 F#5:.5 A5:1 B5:.5 C#6:.5 E6:1", 0.74),
    ], release=0.21)
    return arr


# ---------------------------------------------------------------------------
# 06 — 月亮打烊了 / moon-closed
# ---------------------------------------------------------------------------

def build_moon_closed() -> Arrangement:
    spec = TrackSpec(
        id="moon-closed", title="月亮打烊了", subtitle="Sleep Tight, Moon", mood="治愈",
        key="E♭ 大调", bpm=76, bars=14, bpb=4, accent="#E8C77A", seed=6606,
        brightness=0.43, wet=0.26, rt60=2.10, jitter_s=0.0060,
    )
    arr = Arrangement(spec)
    lib = {
        "Ebmaj9": ch("Ebmaj9", "Eb2", "G3", "Bb3", "D4", "F4"),
        "Cm9": ch("Cm9", "C2", "Eb3", "G3", "Bb3", "D4"),
        "Abmaj9": ch("Abmaj9", "Ab2", "C4", "Eb4", "G4", "Bb4"),
        "Bb9": ch("Bb9", "Bb2", "D4", "F4", "Ab4", "C5"),
        "Gm9": ch("Gm9", "G2", "Bb3", "D4", "F4", "A4"),
        "Bb9sus4": ch("Bb9sus4", "Bb2", "Eb4", "F4", "Ab4", "C5"),
        "Bb13": ch("Bb13", "Bb2", "D4", "G4", "Ab4", "C5"),
        "Fm9": ch("Fm9", "F2", "Ab3", "C4", "Eb4", "G4"),
    }
    rows = [
        ("Ebmaj9",),                                                    # 1 intro
        ("Ebmaj9",), ("Cm9",), ("Abmaj9",), ("Bb9",),                   # 2-5 A
        ("Gm9",), ("Cm9",), ("Abmaj9",), ("Bb9sus4", "Bb13"),           # 6-9 A
        ("Abmaj9",), ("Gm9",), ("Fm9",), ("Bb9sus4", "Bb13"),           # 10-13 B
        ("Ebmaj9",),                                                    # 14 coda
    ]
    arr.prog = make_prog(lib, rows, spec.bpb)

    add_moon_cradle(arr, 1, vel=0.31)
    add_melody(arr, 1, "G4:1 Bb4:.5 Eb5:.5 G5:1 F5:1", 0.50, release=0.25)

    for bar_no in range(2, 10):
        add_moon_cradle(arr, bar_no, vel=0.38 if bar_no < 6 else 0.40)
    add_melody_seq(arr, 2, [
        ("Bb4:.5 Eb5:.5 G5:1 F5:.5 Eb5:.5 D5:1", 0.60),
        ("Eb5:.5 G5:.5 Bb5:1 G5:.5 F5:.5 Eb5:1", 0.62),
        ("Ab5:1 G5:.5 F5:.5 Eb5:1 C5:1", 0.64),
        ("F5:.5 G5:.5 Bb5:1 Ab5:.5 G5:.5 F5:1", 0.64),
        ("G5:.5 Bb5:.5 D6:1 C6:.5 Bb5:.5 G5:1", 0.64),
        ("Eb5:.5 G5:.5 C6:1 Bb5:.5 G5:.5 Eb5:1", 0.66),
        ("Ab5:.5 G5:.5 F5:.5 Eb5:.5 C5:1 F5:.5 G5:.5", 0.66),
        ("F5:.5 G5:.5 Bb5:1 Ab5:.5 G5:.5 F5:1", 0.64),
    ], release=0.25)

    # B: a flowing eighth-note wake-up, still soft and sleepy.
    for bar_no in range(10, 14):
        add_arp(arr, bar_no, 0.5, FLOW8, 0.34, 0.78, 0.25,
                (0.026, 0.0, 0.010, 0.016, 0.028, 0.003, 0.0, 0.010),
                bass_vel=0.46, bass_gate_scale=0.95, bass_release=0.30, voice="comp")
    add_melody_seq(arr, 10, [
        ("Eb6:1 C6:.5 Bb5:.5 Ab5:1 G5:1", 0.67),
        ("G5:.5 Bb5:.5 D6:1 C6:.5 Bb5:.5 A5:1", 0.67),
        ("F5:.5 Ab5:.5 C6:1 Bb5:.5 Ab5:.5 G5:1", 0.67),
        ("F5:.5 G5:.5 Bb5:1 Ab5:.5 G5:.5 F5:1", 0.68),
    ], release=0.25)

    add_moon_cradle(arr, 14, vel=0.33)
    add_melody(arr, 14, "Bb5:.5 G5:.5 F5:.5 Eb5:.5 D5:1 Eb5:1", 0.57, release=0.28)
    return arr


ALL_BUILDERS = [
    build_orange_soda,
    build_cloud_letter,
    build_night_flight,
    build_late_wind_store,
    build_afternoon_shower,
    build_moon_closed,
]


# === RENDER / ENCODE PIPELINE ===


def find_node() -> str:
    """Locate a Node runtime for the local ffmpeg bridge."""
    env_node = os.environ.get("NODE_BIN") or os.environ.get("NODE_EXECUTABLE")
    if env_node and Path(env_node).is_file():
        return env_node
    which = shutil.which("node")
    if which:
        return which
    candidates = [
        Path.home() / ".dsh" / "dsh-runtimes" / "dsh-primary-runtime" / "dependencies"
        / "node" / "bin" / "node.exe",
    ]
    for p in candidates:
        if p.is_file():
            return str(p)
    dsh_runtimes = Path.home() / ".dsh" / "dsh-runtimes"
    if dsh_runtimes.exists():
        for p in dsh_runtimes.rglob("node.exe"):
            if p.is_file():
                return str(p)
    raise RuntimeError("Node.js was not found. Set NODE_BIN or put node on PATH.")


def write_wav(path: Path, mix: np.ndarray):
    """Write float stereo (2, n) as a 44.1k / 16-bit PCM WAV."""
    pcm = np.round(np.clip(mix.T, -1.0, 1.0) * 32767.0).astype("<i2")
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def run_encoder(node: str, *args):
    proc = subprocess.run([node, str(ENCODER), *args], cwd=str(HERE), capture_output=True,
                          text=True, encoding="utf-8", errors="replace")
    if proc.returncode != 0:
        raise RuntimeError("encode_mp3.mjs failed: " + (proc.stderr or proc.stdout or "no output"))
    lines = [ln for ln in proc.stdout.splitlines() if ln.strip()]
    if not lines:
        raise RuntimeError("encode_mp3.mjs returned no JSON")
    return json.loads(lines[-1])


def _js_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def write_tracks_js(records):
    """Write the public track manifest, kept in sync with the rendered audio."""
    lines = [
        "// Generated together with public/music/*.mp3 by tools/audio/render_music.py.",
        "// Six original, fully synthesized piano loop miniatures for 捏爆研究所.",
        "export const TRACKS = [",
    ]
    for r in records:
        lines.extend([
            "  {",
            "    id: " + _js_string(r["id"]) + ",",
            "    title: " + _js_string(r["title"]) + ",",
            "    subtitle: " + _js_string(r["subtitle"]) + ",",
            "    mood: " + _js_string(r["mood"]) + ",",
            "    key: " + _js_string(r["key"]) + ",",
            "    bpm: " + str(r["bpm"]) + ",",
            "    duration: " + str(r["duration"]) + ",",
            "    file: " + _js_string(r["file"]) + ",",
            "    accent: " + _js_string(r["accent"]) + ",",
            "  },",
        ])
    lines.append("];")
    lines.append("")
    TRACKS_JS.parent.mkdir(parents=True, exist_ok=True)
    TRACKS_JS.write_text("\n".join(lines), encoding="utf-8")


def main(argv=None) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    parser = argparse.ArgumentParser(description="Render the six original piano loops for 捏爆研究所.")
    parser.add_argument("--only", nargs="+", metavar="ID",
                        help="render only these track ids (comma separated or space separated)")
    parser.add_argument("--no-js", action="store_true", help="do not rewrite src/music/tracks.js")
    parser.add_argument("--manifest-only", action="store_true",
                        help="rewrite only src/music/tracks.js from the current builders (no rendering)")
    parser.add_argument("--wav-dir", metavar="DIR",
                        help="optional directory to keep the intermediate WAV files")
    args = parser.parse_args(argv)

    if args.manifest_only:
        manifest = []
        for builder in ALL_BUILDERS:
            spec = builder().spec
            n_loop = int(round(spec.bars * spec.bpb * 60.0 / spec.bpm * SR))
            manifest.append({
                "id": spec.id, "title": spec.title, "subtitle": spec.subtitle, "mood": spec.mood,
                "key": spec.key, "bpm": spec.bpm, "duration": round(n_loop / SR, 2),
                "file": spec.id + ".mp3", "accent": spec.accent,
            })
        write_tracks_js(manifest)
        print("Wrote " + str(TRACKS_JS.relative_to(ROOT)) + " (%d tracks)" % len(manifest))
        return 0

    builders = list(ALL_BUILDERS)
    wanted = set()
    if args.only:
        for token in args.only:
            wanted.update(x.strip() for x in token.split(",") if x.strip())
        known = {b().spec.id for b in builders}
        unknown = wanted - known
        if unknown:
            raise SystemExit("Unknown track id(s): " + ", ".join(sorted(unknown)))
        builders = [b for b in builders if b().spec.id in wanted]

    node = find_node()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    tmpdir = None
    if args.wav_dir:
        wav_root = Path(args.wav_dir).resolve()
        wav_root.mkdir(parents=True, exist_ok=True)
    else:
        tmpdir = tempfile.TemporaryDirectory(prefix="poplab-music-")
        wav_root = Path(tmpdir.name)

    records = []
    total_bytes = 0
    total_seconds = 0.0
    print("=" * 78)
    print("捏爆研究所 · original piano loops — rendering %d track(s)" % len(builders))
    print("=" * 78)

    try:
        for index, builder in enumerate(builders, start=1):
            arr = builder()
            spec = arr.spec
            if len(arr.prog) != spec.bars:
                raise RuntimeError("%s: progression has %d bars, spec says %d"
                                   % (spec.id, len(arr.prog), spec.bars))
            t0 = time.perf_counter()
            mix, m = render_audio(arr)
            m["elapsed_render_s"] = round(time.perf_counter() - t0, 2)

            wav_path = wav_root / (spec.id + ".wav")
            write_wav(wav_path, mix)
            mp3_path = OUT_DIR / (spec.id + ".mp3")
            run_encoder(node, "encode", str(wav_path), str(mp3_path), BITRATE, spec.title, str(index))
            info = run_encoder(node, "info", str(mp3_path))
            mp3_bytes = mp3_path.stat().st_size
            total_bytes += mp3_bytes
            total_seconds += m["duration"]

            duration = round(m["samples"] / SR, 2)
            m.update({
                "wav_bytes": wav_path.stat().st_size,
                "mp3_bytes": mp3_bytes,
                "mp3_container_duration_reported": info.get("duration"),
                "mp3_audio_stream": info.get("audio"),
                "title": spec.title, "subtitle": spec.subtitle, "mood": spec.mood,
                "key": spec.key, "bpm": spec.bpm, "accent": spec.accent,
                "file": spec.id + ".mp3",
            })
            print("[%d/%d] %s — %s  |  %.2fs  |  MP3 %.0f KB  |  peak %.2f dBFS, RMS %.2f dBFS, crest %.1f dB  |  %.1fs"
                  % (index, len(builders), spec.id, spec.title, duration, mp3_bytes / 1000.0,
                     m["peak_dbfs"], m["rms_dbfs"], m["crest_db"], m["elapsed_render_s"]))
            print("       events=%d unique=%d finite=%s clipped=%d  (target cycle %.5fs, decoded samples %d)"
                  % (m["events"], m["unique_notes"], bool(np.all(np.isfinite(mix))),
                     m["clipped"], m["target_seconds"], m["samples"]))
            m["duration"] = duration
            records.append(m)

        if not args.only and not args.no_js and len(records) == len(ALL_BUILDERS):
            fields = ("id", "title", "subtitle", "mood", "key", "bpm", "duration", "file", "accent")
            manifest = [{k: r[k] for k in fields} for r in records]
            write_tracks_js(manifest)
            print("Wrote " + str(TRACKS_JS.relative_to(ROOT)) + " (%d tracks)" % len(manifest))
    finally:
        if tmpdir is not None:
            tmpdir.cleanup()

    print("-" * 78)
    print("MP3 total: %d bytes (%.2f MB) across %.2f seconds" % (total_bytes, total_bytes / 1e6, total_seconds))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
