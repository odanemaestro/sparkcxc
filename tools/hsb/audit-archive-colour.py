"""Check reviewed figure regions against RGB renders of their original PDFs.

This is an authoring preflight. It does not approve a transcription or a crop.
Any meaningful source colour needs visual review and a full-size RGB render
before regenerating the public WebP. Never infer genotype from a grey photo.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import hashlib
import json
import subprocess

from PIL import Image, ImageChops
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[2]
POPPLER = Path("C:/Users/odane/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/poppler/Library/bin/pdftoppm.exe")
OUT = ROOT / ".audit-output/hsb/colour-audit"


def inspect_page(item):
    (sitting, page), figures = item
    folder = OUT / sitting
    folder.mkdir(parents=True, exist_ok=True)
    prefix = folder / f"source-{page:02}"
    source_id = "2023-jan-p1" if sitting == "2023-jan-p3" else sitting
    source_pdf = ROOT / ".audit-output/hsb/papers" / f"{source_id}.pdf"
    rendered = None
    if any(not figure.get("sourceImage") for _, figure in figures):
        subprocess.run([str(POPPLER), "-f", str(page), "-l", str(page), "-scale-to", "600", "-png",
                        str(source_pdf), str(prefix)],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
        rendered = next(folder.glob(f"{prefix.name}-*.png"))
    embedded = PdfReader(source_pdf).pages[page - 1].images if any(figure.get("sourceImage") for _, figure in figures) else []
    result = []
    for name, figure in figures:
        if figure.get("sourceImage"):
            original = next((item for item in embedded if item.name == figure["sourceImage"]), None)
            if original is None or hashlib.sha256(original.data).hexdigest() != figure.get("sourceImageSha256"):
                raise ValueError(f"Embedded source image differs from review: {sitting}/{name}")
            source_image = original.image.convert("RGB")
        else:
            source_image = Image.open(rendered).convert("RGB")
        with source_image as image:
            b = figure["crop"]
            crop = image.crop(tuple(round(v * size) for v, size in zip(b, [image.width, image.height] * 2)))
            red, green, blue = crop.split()
            spread = ImageChops.lighter(ImageChops.difference(red, green), ImageChops.difference(red, blue))
            hist = spread.histogram()
            fraction = sum(hist[20:]) / (crop.width * crop.height)
            if fraction > 0.005:
                result.append({"sitting": sitting, "sourcePage": page, "figure": name,
                               "colouredPixelFraction": round(fraction, 4), "reviewRequired": True})
    return result


if __name__ == "__main__":
    manifest = json.loads((ROOT / "src/humanSocialBiology/data/hsbArchiveFigures.json").read_text(encoding="utf-8"))
    pages = {}
    for sitting, figures in manifest.items():
        for name, figure in figures.items():
            pages.setdefault((sitting, figure["sourcePage"]), []).append((name, figure))
    OUT.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        results = [row for rows in pool.map(inspect_page, pages.items()) for row in rows]
    (OUT / "report.json").write_text(json.dumps({"pagesChecked": len(pages), "candidates": results}, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"pagesChecked": len(pages), "candidates": results}))
