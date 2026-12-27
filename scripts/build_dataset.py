#!/usr/bin/env python3
"""Build scans.json by tightening label windows to bright label ink.

Windows are pixel boxes on the source PNGs. The tightener keeps near-white
glyph pixels and drops thin pointer-line runs so masks cover label text only.
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

from catalog import SCANS

ROOT = Path(__file__).resolve().parents[1]
SCAN_DIR = ROOT / "public" / "scans"
OUT_JSON = ROOT / "src" / "data" / "scans.json"
PREVIEW_DIR = Path("/tmp/mask-previews")


def line_mask(mask: np.ndarray) -> np.ndarray:
    h, w = mask.shape
    line = np.zeros_like(mask)
    for y in range(h):
        x = 0
        while x < w:
            if not mask[y, x]:
                x += 1
                continue
            x2 = x
            while x2 < w and mask[y, x2]:
                x2 += 1
            run = x2 - x
            if run >= 14:
                for xx in range(x, x2):
                    up = y > 0 and mask[y - 1, xx]
                    dn = y + 1 < h and mask[y + 1, xx]
                    thick = int(bool(up)) + int(bool(dn))
                    if thick == 0 or (thick <= 1 and run >= 20):
                        line[y, xx] = True
            x = x2
    for x in range(w):
        y = 0
        while y < h:
            if not mask[y, x]:
                y += 1
                continue
            y2 = y
            while y2 < h and mask[y2, x]:
                y2 += 1
            run = y2 - y
            if run >= 16:
                for yy in range(y, y2):
                    lf = x > 0 and mask[yy, x - 1]
                    rt = x + 1 < w and mask[yy, x + 1]
                    if not lf and not rt:
                        line[yy, x] = True
            y = y2
    return line


def tighten(im: Image.Image, window, thresh=208, pad=2):
    x0, y0, x1, y1 = [int(v) for v in window]
    x0 = max(0, x0)
    y0 = max(0, y0)
    x1 = min(im.size[0], x1)
    y1 = min(im.size[1], y1)
    crop = np.array(im.crop((x0, y0, x1, y1)).convert("RGB"))
    lum = crop.min(axis=2)
    mask = lum >= thresh
    text = mask & ~line_mask(mask)
    ys, xs = np.where(text)
    if len(xs) == 0:
        return None
    bx0 = max(0, x0 + int(xs.min()) - pad)
    by0 = max(0, y0 + int(ys.min()) - pad)
    bx1 = min(im.size[0], x0 + int(xs.max()) + 1 + pad)
    by1 = min(im.size[1], y0 + int(ys.max()) + 1 + pad)
    return bx0, by0, bx1, by1


def pct_box(box, w, h):
    x0, y0, x1, y1 = box
    return {
        "x": round(x0 / w * 100, 2),
        "y": round(y0 / h * 100, 2),
        "width": round((x1 - x0) / w * 100, 2),
        "height": round((y1 - y0) / h * 100, 2),
    }


def main():
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    out = []
    problems = []
    for scan in SCANS:
        im = Image.open(SCAN_DIR / scan["file"]).convert("RGB")
        w, h = im.size
        preview = im.copy()
        masked = im.copy()
        draw = ImageDraw.Draw(preview)
        mask_draw = ImageDraw.Draw(masked)
        labels_out = []
        for lab in scan["labels"]:
            boxes = []
            for window in lab["windows"]:
                tight = tighten(im, window)
                if tight is None:
                    problems.append(f"{scan['id']} {lab['id']} empty window {window}")
                    tight = tuple(int(v) for v in window)
                boxes.append(pct_box(tight, w, h))
                draw.rectangle(tight, outline=(0, 220, 255), width=1)
                mask_draw.rectangle(tight, fill=(0, 0, 0))
            item = {
                "id": lab["id"],
                "answer": lab["answer"],
                "aliases": lab["aliases"],
                "boxes": boxes,
            }
            if lab["note"]:
                item["note"] = lab["note"]
            if lab["markers"]:
                item["markers"] = [pct_box(m, w, h) for m in lab["markers"]]
            labels_out.append(item)
        preview.save(PREVIEW_DIR / f"{scan['id']}-boxes.png")
        masked.save(PREVIEW_DIR / f"{scan['id']}-masked.png")
        out.append(
            {
                "id": scan["id"],
                "section": scan["section"],
                "modality": scan["modality"],
                "view": scan["view"],
                "title": scan["title"],
                "imagePath": f"/scans/{scan['file']}",
                "width": w,
                "height": h,
                "labels": labels_out,
            }
        )
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(out, indent=2) + "\n")
    print(f"wrote {OUT_JSON} scans={len(out)}")
    if problems:
        print("PROBLEMS")
        for p in problems:
            print(" ", p)
    else:
        print("no empty windows")


if __name__ == "__main__":
    main()
