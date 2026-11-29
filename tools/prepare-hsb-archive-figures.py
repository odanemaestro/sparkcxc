"""Reproduce figure-only crops from locally rendered, user-supplied HSB papers.

The render directory contains RGB page-NN.png files with the full page visible.
Render without Poppler's -gray option: source colour can be part of a question.
Coordinates in hsbArchiveFigures.json are fractions of that original page,
or of the named embedded image when sourceImage is present.
Exclusions remove adjacent question text where a skewed scan overlaps the crop.
They must never remove part of a diagram, its labels, a scale or a legend.
"""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw
from pypdf import PdfReader


def generate(repo, render_root):
    manifest = json.loads((repo / "src/humanSocialBiology/data/hsbArchiveFigures.json").read_text(encoding="utf-8"))
    public_root = (repo / "public").resolve()
    readers = {}
    for sitting, figures in manifest.items():
        for name, figure in figures.items():
            if figure.get("reuseFrom"):
                source_path = (public_root / figure["reuseFrom"]).resolve()
                target = (public_root / figure["src"]).resolve()
                if not source_path.is_relative_to(public_root) or not target.is_relative_to(public_root):
                    raise ValueError("Reused figure paths must stay inside public")
                if not source_path.exists():
                    raise FileNotFoundError(f"Reused figure is missing: {figure['reuseFrom']}")
                digest = hashlib.sha256(source_path.read_bytes()).hexdigest()
                if digest != figure.get("reuseSha256"):
                    raise ValueError(f"Reused figure differs from its reviewed source: {sitting}/{name}")
                if source_path != target:
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(source_path.read_bytes())
                print(f"{sitting}/{name}: reused {source_path.relative_to(public_root)}")
                continue
            bounds = figure["crop"]
            if len(bounds) != 4 or not all(0 <= n <= 1 for n in bounds) or bounds[0] >= bounds[2] or bounds[1] >= bounds[3]:
                raise ValueError(f"Invalid crop for {sitting}/{name}")
            source = render_root / sitting / f"page-{figure['sourcePage']:02}.png"
            if figure.get("sourceImage"):
                # Some PDFs clip an intact embedded diagram at a text-column edge.
                # Recover the original image instead of inventing its missing labels.
                if sitting not in readers:
                    readers[sitting] = PdfReader(repo / ".audit-output/hsb/papers" / f"{sitting}.pdf")
                images = readers[sitting].pages[figure["sourcePage"] - 1].images
                original = next((item for item in images if item.name == figure["sourceImage"]), None)
                if original is None or hashlib.sha256(original.data).hexdigest() != figure.get("sourceImageSha256"):
                    raise ValueError(f"Embedded source image differs from review: {sitting}/{name}")
                page_source = original.image.copy()
            else:
                page_source = Image.open(source)
            with page_source as page:
                page = page.convert("RGB")
                width, height = page.size
                box = tuple(round(n * size) for n, size in zip(bounds, [width, height, width, height]))
                crop = page.crop(box)
                if figure.get("preserveColour"):
                    red, green, blue = crop.split()
                    spread = ImageChops.lighter(ImageChops.difference(red, green), ImageChops.difference(red, blue))
                    if spread.getextrema()[1] <= 20:
                        raise ValueError(f"Required source colour is missing: {sitting}/{name}; render the source page in RGB")
                if (figure.get("width"), figure.get("height")) != crop.size:
                    raise ValueError(f"Figure dimensions differ from the reviewed crop: {sitting}/{name}")
                for exclusion in figure.get("excludePageRegions", []):
                    rect = [round(exclusion[0] * width) - box[0], round(exclusion[1] * height) - box[1],
                            round(exclusion[2] * width) - box[0], round(exclusion[3] * height) - box[1]]
                    ImageDraw.Draw(crop).rectangle(rect, fill="white")
                target = (public_root / figure["src"]).resolve()
                if not target.is_relative_to(public_root):
                    raise ValueError("Figure output must stay inside public")
                target.parent.mkdir(parents=True, exist_ok=True)
                crop.save(target, format="WEBP", lossless=True)
                print(f"{sitting}/{name}: {crop.width} x {crop.height}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--render-root", type=Path)
    args = parser.parse_args()
    generate(args.repo, args.render_root or args.repo / ".audit-output/hsb/working")
