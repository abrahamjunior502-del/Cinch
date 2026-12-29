"""Rebuild launcher icons and splash screens from resources/icon.svg."""
import glob, io, re
from PIL import Image
from playwright.sync_api import sync_playwright
svg = open('resources/icon.svg').read()
fg = re.sub(r'<rect width="512" height="512"[^>]*/>', '', svg)
with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={'width': 1024, 'height': 1024})
    def draw(s):
        page.set_content('<style>body{margin:0}svg{width:1024px;height:1024px}</style>' + s)
        return Image.open(io.BytesIO(page.screenshot(omit_background=True))).convert('RGBA')
    full, front = draw(svg), draw(fg)
res = 'android/app/src/main/res'
for folder, k in {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}.items():
    base = f'{res}/mipmap-{folder}/ic_launcher'
    for name, img, size in (('', full, 48), ('_round', full, 48), ('_foreground', front, 108)):
        img.resize((int(size * k),) * 2, Image.LANCZOS).save(base + name + '.png')
for path in glob.glob(res + '/drawable*/splash.png'):
    w, h = Image.open(path).size
    out = Image.new('RGBA', (w, h), '#1a2045')
    n = int(min(w, h) * .5)
    art = full.resize((n, n), Image.LANCZOS)
    out.paste(art, ((w - n) // 2, (h - n) // 2), art)
    out.convert('RGB').save(path)
full.resize((512, 512), Image.LANCZOS).convert('RGB').save('resources/play-icon-512.png')
