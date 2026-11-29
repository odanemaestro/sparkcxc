"""Prepare review drafts from HSB papers that have an embedded text layer.

This is an authoring aid, not a publication or verification step. It removes
page furniture before joining words into rows, skips actual covers, preserves
source page coordinates and reports missing questions or mark allocations.
Scanned papers still require OCR and visual transcription. Tables, diagrams,
handwriting, source typos and ambiguous scientific wording require review.
"""
import argparse
import json
from pathlib import Path
import re


QUESTION = re.compile(r"^(\d{1,2})[.)](?:\s+|$)")
ALPHA = re.compile(r"^\(([a-hj-uw-z])\)\s*(?:\(([ivx]+)\)\s*)?", re.I)
ROMAN = re.compile(r"^\(([ivx]+)\)\s*", re.I)
MARK = re.compile(r"\(\s*(\d{1,2}|[Il])\s*marks?\s*[)}]", re.I)
TOTAL = re.compile(r"^Total\s*(\d+)\s*marks?", re.I)
FURNITURE = re.compile(
    r"^(?:GO ON|END OF TEST|IF YOU FINISH|0125\s*30|0 125\s*30|"
    r"Sequential Bar Code|[‘'\"*]*Barcode Area|Human Soc Bio|"
    r"SECTION\s+[AB]|Answer (?:ALL|ANY|ONLY)|Write your answer on the pages|"
    r"[–-]\s*\d+\s*[–-]$)", re.I,
)


def page_rows(page, exclusions):
    width, height = page["width"], page["height"]
    words = []
    for word in page["words"]:
        x, y = word["x0"] / width, word["top"] / height
        right, bottom = word["x1"] / width, word["bottom"] / height
        # Filter marginal banners before row grouping: they otherwise merge
        # with a question's line and cause the whole line to be discarded.
        if not word.get("upright", True) or not (.035 < x < .955 and .035 < y < .9):
            continue
        if any(left <= (x + right) / 2 <= end and top <= (y + bottom) / 2 <= base
               for left, top, end, base in exclusions):
            continue
        words.append((x, y, right, bottom, word["text"]))
    rows = []
    for word in sorted(words, key=lambda item: ((item[1] + item[3]) / 2, item[0])):
        middle = (word[1] + word[3]) / 2
        if rows and abs(rows[-1]["middle"] - middle) < .006:
            rows[-1]["words"].append(word)
        else:
            rows.append({"middle": middle, "words": [word]})
    result = []
    for row in rows:
        row_words = sorted(row["words"], key=lambda item: item[0])
        text = " ".join(word[4] for word in row_words)
        if FURNITURE.match(text) or re.fullmatch(r"[\d\s._–—-]+", text):
            continue
        result.append({"text": text, "page": page["page"],
                       "x": round(min(word[0] for word in row_words), 4),
                       "y": round(min(word[1] for word in row_words), 4)})
    return result


def extract(sitting, pages, figures):
    year, session, _ = sitting.split("-")
    legacy = int(year) < 2011 or (year == "2011" and session == "jan")
    expected = 14 if legacy else 6
    questions, active, part, alpha = [], None, None, ""
    for page in pages:
        if page["page"] == 1 and sitting != "2026-mj-p2":
            continue
        if re.search(r"READ\s+THE\s+FOLLOWING\s+(?:INSTRUCTIONS|DIRECTIONS)", page["text"], re.I):
            continue
        exclusions = [figure["crop"] for figure in figures.values() if figure["sourcePage"] == page["page"] and not figure.get("sourceImage")]
        for row in page_rows(page, exclusions):
            text = row["text"]
            match = QUESTION.match(text)
            if match and row["x"] < .205 and int(match[1]) == len(questions) + 1 and int(match[1]) <= expected:
                active = {"number": int(match[1]), "group": 1 if int(match[1]) <= (10 if legacy else 4) else 2,
                          "sourcePages": [], "context": [], "parts": []}
                questions.append(active)
                part, alpha = None, ""
                text = text[match.end():]
            if not active:
                continue
            if row["page"] not in active["sourcePages"]:
                active["sourcePages"].append(row["page"])
            total = TOTAL.match(text)
            if total:
                active["printedMarks"] = int(total[1])
                part = None
                continue
            label = ALPHA.match(text)
            roman = ROMAN.match(text) if not label else None
            if label or roman:
                if label:
                    alpha = f"({label[1].lower()})"
                    shown = alpha + (f"({label[2].lower()})" if label[2] else "")
                    text = text[label.end():]
                else:
                    shown = alpha + f"({roman[1].lower()})"
                    text = text[roman.end():]
                part = {"label": shown, "sourcePage": row["page"], "lines": [], "marks": None}
                active["parts"].append(part)
            mark = MARK.search(text)
            if mark and part:
                allocation = 1 if mark[1] in "Il" else int(mark[1])
                part["marks"] = (part["marks"] or 0) + allocation
                text = (text[:mark.start()] + text[mark.end():]).strip()
            text = re.sub(r"[._]{3,}|[-–—]{4,}", "__________", text).strip()
            if not text or text == "__________":
                continue
            item = {**row, "text": text}
            (part["lines"] if part else active["context"]).append(item)
    warnings = []
    if len(questions) != expected:
        warnings.append(f"Found {len(questions)} of {expected} expected questions")
    for question in questions:
        expected_marks = 10 if legacy and question["number"] <= 10 else 20 if legacy else 15
        found = sum(part["marks"] or 0 for part in question["parts"])
        if found != expected_marks:
            warnings.append(f"Question {question['number']}: {found} allocated marks; expected {expected_marks}")
    return {"sitting": sitting, "reviewRequired": True, "warnings": warnings, "questions": questions}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--working", type=Path, default=Path(".audit-output/hsb/working"))
    parser.add_argument("--output", type=Path, default=Path(".audit-output/hsb/native-drafts"))
    args = parser.parse_args()
    figures = json.loads(Path("src/humanSocialBiology/data/hsbArchiveFigures.json").read_text(encoding="utf-8"))
    args.output.mkdir(parents=True, exist_ok=True)
    for source in sorted(args.working.glob("*p2/embedded.json")):
        pages = json.loads(source.read_text(encoding="utf-8"))
        if sum(len(page["text"].strip()) for page in pages) < 1000:
            continue
        sitting = source.parent.name
        draft = extract(sitting, pages, figures.get(sitting, {}))
        (args.output / f"{sitting}.json").write_text(json.dumps(draft, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{sitting}: {len(draft['questions'])} questions; {len(draft['warnings'])} allocation warnings")


if __name__ == "__main__":
    main()
