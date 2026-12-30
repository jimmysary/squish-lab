#!/usr/bin/env node
// MP3 encoder bridge for render_music.py.
// Uses the npm-bundled ffmpeg/libmp3lame binary, so nothing is installed globally.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import ffmpeg from "@ffmpeg-installer/ffmpeg";

const BITRATE = "128k";
const FFMPEG = ffmpeg.path;

function run(args) {
  return spawnSync(FFMPEG, args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
}

export function encodeMp3({ wavPath, mp3Path, bitrate = BITRATE, title = "", trackNo = "" }) {
  const args = [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", wavPath,
    "-map_metadata", "-1", "-vn", "-sn", "-dn",
    "-c:a", "libmp3lame", "-b:a", bitrate, "-compression_level", "2",
    "-ar", "44100", "-ac", "2", "-joint_stereo", "1",
    "-id3v2_version", "3", "-write_xing", "1",
    "-metadata", "title=" + title,
    "-metadata", "artist=捏爆研究所",
    "-metadata", "album=捏爆研究所 · 原创钢琴",
    "-metadata", "genre=Instrumental Piano",
    "-metadata", "comment=Original piano miniature, fully synthesized for 捏爆研究所.",
  ];
  if (trackNo) args.push("-metadata", "track=" + trackNo + "/6");
  args.push(mp3Path);
  const res = run(args);
  if (res.status !== 0) {
    throw new Error("ffmpeg failed (" + res.status + "): " + (res.stderr || ""));
  }
  return fs.statSync(mp3Path).size;
}

export function probeMp3(mp3Path) {
  // ffmpeg prints the container stream info to stderr when no output is given.
  const info = run(["-hide_banner", "-i", mp3Path]);
  const stderr = info.stderr || "";
  const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) throw new Error("Could not read MP3 duration for " + mp3Path + ": " + stderr.slice(0, 500));
  const duration = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
  const audio = stderr.split(/\r?\n/).find((line) => line.includes("Audio: mp3")) || "";
  return { duration, audio: audio.trim(), bytes: fs.statSync(mp3Path).size };
}

function main() {
  const [command, ...rest] = process.argv.slice(2);
  if (command === "encode") {
    const [wavPath, mp3Path, bitrate = BITRATE, title = "", trackNo = ""] = rest;
    if (!wavPath || !mp3Path) throw new Error("Usage: encode_mp3.mjs encode <wav> <mp3> [bitrate] [title] [trackNo]");
    const bytes = encodeMp3({ wavPath, mp3Path, bitrate, title, trackNo });
    process.stdout.write(JSON.stringify({ bytes, mp3Path }) + "\n");
    return;
  }
  if (command === "info") {
    if (!rest[0]) throw new Error("Usage: encode_mp3.mjs info <mp3>");
    process.stdout.write(JSON.stringify(probeMp3(rest[0])) + "\n");
    return;
  }
  throw new Error("Unknown command. Use encode or info.");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try { main(); } catch (error) { console.error(error.message || String(error)); process.exit(1); }
}
