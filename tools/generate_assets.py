from PIL import Image, ImageDraw, ImageFilter
import random, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'public')
os.makedirs(os.path.join(PUB, 'icons'), exist_ok=True)

# Subtle paper grain tile for the CSS background.
random.seed(8)
g = Image.new('RGB', (190, 190))
px = g.load()
for y in range(190):
    for x in range(190):
        v = int(max(80, min(255, random.gauss(202, 27))))
        px[x, y] = (v, v, v)
g.save(os.path.join(PUB, 'grain.png'), optimize=True)
os.makedirs(os.path.join(ROOT, 'src', 'assets'), exist_ok=True)
g.save(os.path.join(ROOT, 'src', 'assets', 'grain.png'), optimize=True)

def leaf_layer(size, cx, cy, w, h, angle):
    layer = Image.new('RGBA', (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    pts = []
    for i in range(40):
        t = i / 39
        y = cy - h * (t - 0.5)
        half = math.sin(math.pi * t) ** 0.72 * w * 0.5
        pts.append((cx + half, y))
    for i in range(39, -1, -1):
        t = i / 39
        y = cy - h * (t - 0.5)
        half = math.sin(math.pi * t) ** 0.72 * w * 0.5
        pts.append((cx - half, y))
    d.polygon(pts, fill=(166, 200, 69, 255))
    return layer.rotate(angle, resample=Image.Resampling.BICUBIC, center=(cx, cy))

def make_icon(size):
    S = size * 4
    img = Image.new('RGBA', (S, S), '#faedda')
    d = ImageDraw.Draw(img)
    # warm halo
    glow = Image.new('RGBA', (S, S), (0, 0, 0, 0)); gd = ImageDraw.Draw(glow)
    gd.ellipse((S * -0.08, S * -0.16, S * 0.75, S * 0.68), fill=(255, 180, 100, 92))
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.1)); img = Image.alpha_composite(img, glow)
    # soft floor shadow
    sh = Image.new('RGBA', (S, S), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    sd.ellipse((S * 0.2, S * 0.76, S * 0.82, S * 0.9), fill=(82, 45, 22, 62))
    sh = sh.filter(ImageFilter.GaussianBlur(S * 0.03)); img = Image.alpha_composite(img, sh)
    # squishy blob: a hand-drawn pebble with a little smile
    d = ImageDraw.Draw(img); cx, cy = S * 0.5, S * 0.52
    pts = []
    for i in range(120):
        a = i / 120 * math.tau
        rx = S * 0.275 * (1 + 0.045 * math.sin(3 * a + 0.6) + 0.025 * math.sin(5 * a + 1.4))
        ry = S * 0.253 * (1 + 0.04 * math.sin(2 * a + 0.2))
        pts.append((cx + math.cos(a) * rx, cy + math.sin(a) * ry - S * 0.016 * math.cos(a + 0.4)))
    d.polygon(pts, fill=(255, 91, 53, 255))
    # cheek highlight + shine
    hi = Image.new('RGBA', (S, S), (0, 0, 0, 0)); hd = ImageDraw.Draw(hi)
    hd.ellipse((S * 0.35, S * 0.31, S * 0.48, S * 0.38), fill=(255, 255, 255, 70))
    hi = hi.filter(ImageFilter.GaussianBlur(S * 0.012)); img = Image.alpha_composite(img, hi)
    # leaf on top
    leaf = leaf_layer(S, cx + S * 0.075, cy - S * 0.235, S * 0.19, S * 0.125, 26)
    img = Image.alpha_composite(img, leaf); d = ImageDraw.Draw(img)
    # stem
    d.line((cx + S * 0.015, cy - S * 0.22, cx + S * 0.035, cy - S * 0.305), fill=(95, 77, 36, 255), width=int(S * 0.024))
    # eyes
    for dx in (-0.087, 0.087):
        ex, ey = cx + S * dx, cy - S * 0.035; r = S * 0.026
        d.ellipse((ex - r, ey - r * 1.12, ex + r, ey + r * 1.12), fill=(255, 248, 237, 255))
        d.ellipse((ex + r * 0.1, ey - r * 0.22, ex + r * 0.6, ey + r * 0.26), fill=(63, 36, 22, 230))
    # cheeks
    for dx in (-0.168, 0.168):
        ex, ey = cx + S * dx, cy + S * 0.036; r = S * 0.03
        d.ellipse((ex - r, ey - r * 0.56, ex + r, ey + r * 0.56), fill=(255, 151, 125, 180))
    # smile
    d.arc((cx - S * 0.07, cy + S * 0.004, cx + S * 0.07, cy + S * 0.093), 18, 162, fill=(86, 38, 24, 255), width=int(S * 0.027))
    out = img.resize((size, size), Image.Resampling.LANCZOS).convert('RGB')
    out.save(os.path.join(PUB, 'icons', f'icon-{size}.png'), optimize=True)

make_icon(512)
make_icon(192)
print('generated grain and icons')
