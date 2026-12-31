"""Laver en lodret Instagram-video (1080x1920) for én udgivelsesdag:
de 3 nye tegninger bliver malet færdige én efter én, og til sidst vises appen.
Brug: python3 tools/reel.py 2027-01-04 [ud.mp4]
Kræver ffmpeg. Billederne tages fra v1/feed.json (kør tools/build.js først).
"""
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
A = ROOT / 'assets'
W, H, FPS = 1080, 1920, 30
BG = (247, 243, 236)
INK = (43, 42, 51)
ACCENT = (255, 107, 90)


def font(size, bold=True):
    return ImageFont.truetype(str(A / ('Inter-ExtraBold.otf' if bold else 'Inter-Medium.otf')), size)


def decode(cells, n):
    out = []
    for t in cells.split(','):
        if not t:
            continue
        v, _, r = t.partition('*')
        out += [int(v, 36)] * (int(r, 36) if r else 1)
    return (out + [0] * n)[:n]


def hexrgb(h):
    return tuple(int(h[k:k + 2], 16) for k in (1, 3, 5))


def gray(c):
    r, g, b = c
    v = int(214 + (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 * 36)
    return (v, v, v)


def centered(dr, y, text, f, fill=INK):
    w = dr.textlength(text, font=f)
    dr.text(((W - w) / 2, y), text, font=f, fill=fill)


def frame_for(it, cells, done, header, sub):
    """done = sæt af felt-indeks, der er malet."""
    w, h = it['w'], it['h']
    pal = [hexrgb(c) for c in it['palette']]
    small = Image.new('RGB', (w, h))
    small.putdata([pal[c] if i in done else gray(pal[c]) for i, c in enumerate(cells)])
    k = 940 // max(w, h)
    big = small.resize((w * k, h * k), Image.NEAREST)
    im = Image.new('RGB', (W, H), BG)
    x0, y0 = (W - big.width) // 2, 470
    card = Image.new('RGB', (big.width + 40, big.height + 40), (255, 255, 255))
    im.paste(card, (x0 - 20, y0 - 20))
    im.paste(big, (x0, y0))
    if len(done) < len(cells):  # tynde gitterlinjer på det umalede
        dr = ImageDraw.Draw(im)
        for i in range(w + 1):
            dr.line([(x0 + i * k, y0), (x0 + i * k, y0 + h * k)], fill=(228, 224, 218), width=1)
        for j in range(h + 1):
            dr.line([(x0, y0 + j * k), (x0 + w * k, y0 + j * k)], fill=(228, 224, 218), width=1)
    dr = ImageDraw.Draw(im)
    centered(dr, 200, header, font(64))
    centered(dr, 300, sub, font(44, False), (110, 106, 120))
    return im


def endcard(lines):
    im = Image.new('RGB', (W, H), BG)
    icon = Image.open(A / 'icon.png').convert('RGBA').resize((360, 360), Image.LANCZOS)
    im.paste(icon, ((W - 360) // 2, 560), icon)
    dr = ImageDraw.Draw(im)
    centered(dr, 980, 'Pixelpalet', font(96))
    centered(dr, 1110, lines[0], font(50, False), (110, 106, 120))
    dr.rounded_rectangle([(W - 700) // 2, 1240, (W + 700) // 2, 1360], radius=60, fill=ACCENT)
    centered(dr, 1268, lines[1], font(54), (255, 255, 255))
    centered(dr, 1440, lines[2], font(44, False), (110, 106, 120))
    return im


def main():
    date = sys.argv[1]
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'reels' / f'{date}.mp4'
    out.parent.mkdir(parents=True, exist_ok=True)
    feed = json.loads((ROOT / 'v1' / 'feed.json').read_text())
    items = sorted([it for it in feed['items'] if it['release'] == date], key=lambda it: it['order'])
    if len(items) != 3:
        sys.exit(f'Fandt {len(items)} tegninger for {date}, forventede 3')
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(out)],
                          stdin=subprocess.PIPE)

    def put(im, n=1):
        b = im.tobytes()
        for _ in range(n):
            ff.stdin.write(b)

    for idx, it in enumerate(items):
        cells = decode(it['cells'], it['w'] * it['h'])
        # mal farve for farve (som i spillet), mørkeste farver sidst
        order = sorted(range(len(cells)), key=lambda i: (cells[i], i))
        header = 'New in Pixelpalet today'
        sub = f"{it['title']['en']} · {idx + 1} of 3"
        steps = int(FPS * 3.2)
        done = set()
        put(frame_for(it, cells, done, header, sub), int(FPS * 0.5))
        for s in range(1, steps + 1):
            target = len(order) * s // steps
            done.update(order[len(done):target])
            put(frame_for(it, cells, done, header, sub))
        put(frame_for(it, cells, set(range(len(cells))), header, sub), int(FPS * 0.9))
    put(endcard(['Color by number', 'Free on the App Store', 'New pictures every Mon, Wed & Fri']), FPS * 2)
    ff.stdin.close()
    ff.wait()
    print('Skrev', out)


if __name__ == '__main__':
    main()
