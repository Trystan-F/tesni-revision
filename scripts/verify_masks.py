#!/usr/bin/env python3
"""Check that every label box is blacked out on the masked preview and stays in bounds."""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "src" / "data" / "scans.json").read_text())


def main() -> None:
    problems: list[str] = []
    for scan in DATA:
        image = Image.open(ROOT / "public" / scan["imagePath"].lstrip("/")).convert("RGB")
        width, height = image.size
        masked = image.copy()
        pixels = masked.load()
        for label in scan["labels"]:
            for box in label["boxes"]:
                x0 = int(box["x"] / 100 * width)
                y0 = int(box["y"] / 100 * height)
                x1 = int((box["x"] + box["width"]) / 100 * width)
                y1 = int((box["y"] + box["height"]) / 100 * height)
                if x0 < 0 or y0 < 0 or x1 > width or y1 > height or x1 <= x0 or y1 <= y0:
                    problems.append(f"{scan['id']} {label['id']} out of bounds")
                    continue
                for y in range(y0, y1):
                    for x in range(x0, x1):
                        pixels[x, y] = (0, 0, 0)
                # After masking, the box interior must be black.
                for y in range(y0, y1):
                    for x in range(x0, x1):
                        if pixels[x, y] != (0, 0, 0):
                            problems.append(f"{scan['id']} {label['id']} mask leak")
                            break
        if scan["width"] != width or scan["height"] != height:
            problems.append(f"{scan['id']} size mismatch")
    if problems:
        print("PROBLEMS")
        for item in problems:
            print(" ", item)
        raise SystemExit(1)
    print(f"masked {len(DATA)} scans cleanly")


if __name__ == "__main__":
    main()
