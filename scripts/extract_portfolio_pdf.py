from __future__ import annotations

import json
import re
from pathlib import Path

from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "천영치_portfolio.pdf"
OUT = ROOT / "portfolio-pdf" / "data" / "portfolio-data" / "source-pdf"
TEXT_DIR = OUT / "text"
IMAGE_DIR = OUT / "extracted-images"


def safe_name(value: str) -> str:
    value = re.sub(r"[^0-9A-Za-z._-]+", "-", value).strip("-.")
    return value or "image"


def main() -> None:
    TEXT_DIR.mkdir(parents=True, exist_ok=True)
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)

    reader = PdfReader(str(SOURCE))
    full_text: list[str] = []
    manifest: dict[str, object] = {
        "source": SOURCE.name,
        "page_count": len(reader.pages),
        "pages": [],
    }

    for page_number, page in enumerate(reader.pages, start=1):
        text = page.extract_text(extraction_mode="layout") or ""
        text = text.rstrip() + "\n"
        (TEXT_DIR / f"page-{page_number:02d}.txt").write_text(text, encoding="utf-8")
        full_text.append(f"\n===== PAGE {page_number:02d} =====\n{text}")

        image_entries = []
        for image_number, image in enumerate(page.images, start=1):
            original = safe_name(image.name)
            suffix = Path(original).suffix or ".bin"
            stem = Path(original).stem
            filename = f"page-{page_number:02d}-{image_number:02d}-{stem}{suffix}"
            target = IMAGE_DIR / filename
            target.write_bytes(image.data)
            image_entries.append({"file": filename, "bytes": len(image.data)})

        manifest["pages"].append(
            {
                "page": page_number,
                "text_file": f"text/page-{page_number:02d}.txt",
                "render_file": f"page-renders/page-{page_number:02d}.jpg",
                "images": image_entries,
            }
        )

    (TEXT_DIR / "portfolio-full.txt").write_text("".join(full_text), encoding="utf-8")
    (OUT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
