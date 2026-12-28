"""Gabung semua fail jadi satu index.html untuk Netlify. Guna: python3 alat/satu-fail.py KELUARAN URL_GAMBAR_SHARE (perlu Pillow)"""
import base64, io, os, re, sys
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
def data(p):
    if p.endswith('.woff2'):
        return 'data:font/woff2;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
    b = io.BytesIO(); Image.open(p).save(b, 'WEBP', quality=74, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
def baca(p): return open(p, encoding='utf-8').read()
s = baca('index.html')
css = re.sub(r'url\((aset/[^)]+)\)', lambda m: 'url(' + data(m[1]) + ')', baca('gaya.css'))
s = re.sub(r'<link rel="preload".*?>\n', '', s)
s = s.replace('<link rel="stylesheet" href="gaya.css">', '<style>' + css + '</style>')
s = re.sub(r'(src|href)="(aset/[^"]+)"', lambda m: '%s="%s"' % (m[1], data(m[2])), s)
s = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>' + baca(m[1]) + '</script>', s)
s = re.sub(r'(property="og:image" content=")[^"]+', lambda m: m[1] + sys.argv[2], s)
assert not re.search(r'(src|href)="(?!https?:|data:|#|tel:)', s), 'masih ada fail luar'
open(sys.argv[1], 'w', encoding='utf-8').write(s)
