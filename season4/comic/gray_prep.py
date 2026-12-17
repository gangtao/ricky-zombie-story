"""Make print-tuned grayscale stills for the black-and-white comic.
Usage: python3 gray_prep.py SRC_DIR DST_DIR
Lifts midtones (printers darken them), stretches contrast, adds a little local
contrast and sharpening so the brick edges stay readable on paper."""
import sys, pathlib
from PIL import Image, ImageOps, ImageFilter
src, dst = map(pathlib.Path, sys.argv[1:3]); dst.mkdir(parents=True, exist_ok=True)
lut = [round(255 * (i / 255) ** 0.8) for i in range(256)]          # gamma lift for dot gain
for p in sorted(src.glob('t_*.jpg')):
    im = Image.open(p).convert('RGB')
    r, g, b = im.split()
    # weight red a bit more than plain luminance so red vs blue suits separate
    gray = Image.merge('RGB', (r, g, b)).convert('L', (0.40, 0.45, 0.15, 0))
    gray = ImageOps.autocontrast(gray, cutoff=(0.5, 0.3))
    gray = Image.blend(gray, ImageOps.equalize(gray), 0.2)        # gentle local pop
    gray = gray.point(lut)
    gray = gray.point(lambda v: min(v, 247))                       # keep white areas printable, not paper-blank
    gray = gray.filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=2))
    gray.save(dst / p.name, quality=88)
