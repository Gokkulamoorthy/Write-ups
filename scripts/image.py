"""Convert a reviewed, already redacted screenshot to a metadata-free WebP."""
import argparse
from pathlib import Path
from PIL import Image, ImageOps

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("destination", type=Path)
args = parser.parse_args()
if args.destination.suffix.lower() != ".webp":
    parser.error("Choose a .webp destination")
with Image.open(args.source) as source:
    image = ImageOps.exif_transpose(source).convert("RGBA")
    image.thumbnail((1800, 2400), Image.Resampling.LANCZOS)
    image.info.clear()
    args.destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(args.destination, quality=88, method=6)
