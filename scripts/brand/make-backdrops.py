"""Make brand backdrops and the Open Graph card from the owner's logo artwork.

1. Removes the logo from the maroon artwork (fills it from the surrounding background, keeps only
   the soft light and vignette, adds back the real grain) -> a plain maroon "velvet" plate.
2. Plain and with-logo backdrops at 1920x1080, 1080x1920 and 1080x1080 (WebP).
3. Open Graph card 1200x630: a camp photo under a maroon scrim with the gold logo.

  python -I scripts/brand/make-backdrops.py docs/brand/source/house-of-tent-logo-on-maroon.jpg \
      docs/brand/source/house-of-tent-logo.png <outdir> assets/photos/HT-G01.webp
Copy <outdir>/house-of-tent-backdrop-*.webp to public/brand/backdrop/ and opengraph-image.jpg to
app/opengraph-image.jpg + app/twitter-image.jpg.
"""
import sys, os; from PIL import Image, ImageFilter; import numpy as np
src, logo_p, outdir, photo_p = sys.argv[1:5]
os.makedirs(outdir, exist_ok=True)
im = np.asarray(Image.open(src).convert('RGB')).astype(float)
G = im[...,1]
mask = Image.fromarray(((G > 16)*255).astype('uint8')).filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.MaxFilter(31))
m = np.asarray(mask) > 0
cur = im.copy(); known = ~m
# push-pull fill: repeatedly blur, keep known pixels
cur[m] = im[known].mean(0)
for r in (64, 32, 16, 8, 4, 2):
    for _ in range(6):
        b = np.asarray(Image.fromarray(cur.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)
        cur[m] = b[m]
# add back fine grain measured from the real background
grain = im - np.asarray(Image.fromarray(im.astype('uint8')).filter(ImageFilter.GaussianBlur(3))).astype(float)
g = grain[known].std(0); rng = np.random.default_rng(7)
cur = np.asarray(Image.fromarray(cur.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(40))).astype(float)
cur += rng.normal(0, 1, cur.shape[:2])[...,None] * g
plate = Image.fromarray(cur.clip(0,255).astype('uint8'))
plate.save(f'{outdir}/plate-1600x800.png')
def cover(img, w, h):
    s = max(w/img.width, h/img.height); r = img.resize((round(img.width*s), round(img.height*s)), Image.LANCZOS)
    x = (r.width-w)//2; y = (r.height-h)//2; return r.crop((x,y,x+w,y+h))
logo = Image.open(logo_p).convert('RGBA')
def put(bg, scale, cy=0.5):
    bg = bg.convert('RGBA'); w = int(bg.width*scale); lg = logo.resize((w, round(logo.height*w/logo.width)), Image.LANCZOS)
    bg.alpha_composite(lg, ((bg.width-lg.width)//2, int(bg.height*cy - lg.height/2))); return bg.convert('RGB')
for (w,h,name) in [(1920,1080,'landscape-1920x1080'),(1080,1920,'portrait-1080x1920'),(1080,1080,'square-1080')]:
    p = cover(plate, w, h)
    p.save(f'{outdir}/house-of-tent-backdrop-plain-{name}.webp', quality=88)
    put(p, 0.72 if w>=h else 0.86).save(f'{outdir}/house-of-tent-backdrop-logo-{name}.webp', quality=90)
# Open Graph: tent photo + maroon scrim + gold logo
ph = cover(Image.open(photo_p).convert('RGB'), 1200, 630)
a = np.asarray(ph).astype(float); yy, xx = np.mgrid[0:630, 0:1200]
d = np.sqrt(((xx-600)/700)**2 + ((yy-300)/420)**2); k = np.clip(0.62 + 0.3*d, 0, 0.92)[...,None]
a = a*(1-k) + np.array([42,3,7])*k
og = put(Image.fromarray(a.astype('uint8')), 0.62, 0.47)
og.save(f'{outdir}/opengraph-image.jpg', quality=84, optimize=True, progressive=True)
for f in sorted(os.listdir(outdir)): print(f, os.path.getsize(f'{outdir}/{f}')//1024, 'KB')
