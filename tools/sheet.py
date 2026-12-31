"""Laver et kontaktark over tegningerne i v1/feed.json, så de kan tjekkes med øjnene.
Brug: python3 tools/sheet.py [fra-dato] [til-dato] [ud.png]
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent


def decode(cells, n):
    out = []
    for t in cells.split(','):
        if not t:
            continue
        v, _, r = t.partition('*')
        out += [int(v, 36)] * (int(r, 36) if r else 1)
    return (out + [0] * n)[:n]


def picture(it):
    pal = [tuple(int(c[k:k + 2], 16) for k in (1, 3, 5)) for c in it['palette']]
    im = Image.new('RGB', (it['w'], it['h']))
    im.putdata([pal[c] for c in decode(it['cells'], it['w'] * it['h'])])
    return im


def main():
    a = sys.argv[1] if len(sys.argv) > 1 else '0000'
    b = sys.argv[2] if len(sys.argv) > 2 else '9999'
    out = sys.argv[3] if len(sys.argv) > 3 else str(ROOT / 'preview.png')
    feed = json.loads((ROOT / 'v1' / 'feed.json').read_text())
    items = [it for it in feed['items'] if a <= it['release'] <= b]
    T, cols = 240, 3
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * T, max(1, rows) * (T + 34)), 'white')
    dr = ImageDraw.Draw(sheet)
    f = ImageFont.truetype(str(ROOT / 'assets' / 'Inter-Medium.otf'), 14)
    for i, it in enumerate(items):
        im = picture(it)
        s = min((T - 10) / it['w'], (T - 10) / it['h'])
        im = im.resize((int(it['w'] * s), int(it['h'] * s)), Image.NEAREST)
        x, y = (i % cols) * T, (i // cols) * (T + 34)
        sheet.paste(im, (x + 5, y + 5))
        dr.text((x + 5, y + T - 2), f"{it['release']} {'BETALT' if it['paid'] else 'gratis'} · {len(it['palette'])} farver", fill='black', font=f)
        dr.text((x + 5, y + T + 14), it['title']['da'], fill='black', font=f)
    sheet.save(out)
    print('Skrev', out, len(items), 'tegninger')


if __name__ == '__main__':
    main()
