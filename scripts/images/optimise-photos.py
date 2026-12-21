"""
Turn the generated / photographed originals in assets/images/ into web-ready masters in
assets/photos/<ID>.webp, which lib/content/photos.ts imports.

Why: next/image re-encodes each master to AVIF/WebP per requested width, but huge sources slow
the optimiser and bloat the repo. Masters are at most 2x their largest display size and never
wider than the widest `deviceSizes` entry in next.config.ts (web-performance rule), WebP q85
(method 6), metadata (incl. GPS) stripped.

Originals keep their own names: MAP below says which file fills which slot (IDs and prompts:
docs/design/image-prompts.md). To swap a picture, change the file name here and run again.
Run from the repo root (Pillow required):  python -I scripts/images/optimise-photos.py [ID-filter]
"""
import sys
from pathlib import Path

from PIL import Image

SRC = Path("assets/images")
OUT = Path("assets/photos")

# slot id -> (original file in assets/images, max width in px of the web master)
MAP = {
    # Landing — hero (L01 is the LCP image), experience, closing banner
    "HT-L01": ("Sunrise Pilgrims at the Riverside Camp.png", 1672),
    "HT-L01m": ("Golden Sunrise Pilgrimage Camp.png", 1080),
    "HT-L02": ("Serene Riverside Tent Interior.png", 900),
    "HT-L03": ("Golden River Sunrise Ritual.png", 700),
    "HT-L04": ("Twilight Pilgrimage Camp by the River.png", 1672),
    # Hero carousel slides 2–3 (the sharing-graphic photos, used without text) + closing banner
    "HT-G01": ("Golden Dawn Tent Camp.png", 1672),
    "HT-G02": ("Lantern Framed River Sunrise.png", 1254),
    "HT-G03": ("Golden-Hour Tent Encampment.png", 941),
    "HT-W02": ("Golden Sunrise Desert Tent Camp.png", 1254),
    # Graphics: booking-safety still life, canvas-stripe texture tile (shown faint, 240 px tile)
    "HT-G04": ("Warm Ritual Still Life on Striped Mat.png", 900),
    "HT-B04": ("Camping Tent Stripe Pattern.png", 480),
    # Tents & pandals listing (AI placeholders — real photos before bookings, gap G-01)
    "HT-S01": ("Golden Riverside Tent Camp.png", 1000),
    "HT-S02": ("Warm Golden Light in a Traditional Canvas Tent.png", 1000),
    "HT-S03": ("Sunlit Ceremonial Tent with Marigold Garlands.png", 1000),
    "HT-S04": ("Serene Canvas Camp Sleeping Quarters.png", 1000),
    "HT-S05": ("Golden Festival Dining Tent.png", 1000),
    # A day here (full-bleed pinned story: keep the full 1254 px source)
    "HT-D01": ("Foggy Pilgrims by the River.png", 1254),
    "HT-D02": ("Golden Ritual at the Tulsi Shrine.png", 1254),
    "HT-D03": ("Warm Tent Gathering with Saffron Teacher.png", 1254),
    "HT-D04": ("Riverside Aarti at Dusk.png", 1254),
    "HT-D05": ("Moonlit Lantern Tent Camp.png", 1254),
}


def save_master(src: Path, dst: Path, max_w: int) -> None:
    im = Image.open(src).convert("RGB")  # drops EXIF/GPS and alpha
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "WEBP", quality=85, method=6)


def main() -> None:
    only = sys.argv[1] if len(sys.argv) > 1 else None
    done = total = 0
    for slot, (name, max_w) in MAP.items():
        if only and only not in slot:
            continue
        src = SRC / name
        if not src.exists():
            print(f"{slot}: missing {src}, skipped")
            continue
        dst = OUT / f"{slot}.webp"
        save_master(src, dst, max_w)
        total += dst.stat().st_size
        done += 1
        print(f"{slot}: {name} -> {dst} ({dst.stat().st_size / 1024:.0f} KB)")
    print(f"{done} masters, {total / 1024 / 1024:.2f} MB in {OUT}")


if __name__ == "__main__":
    main()
