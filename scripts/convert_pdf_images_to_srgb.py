from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageCms
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "천영치_portfolio.pdf"
OUTPUT = ROOT / "portfolio-pdf" / "assets" / "source-pdf-srgb"
CMYK_PROFILE = Path("/System/Library/ColorSync/Profiles/Generic CMYK Profile.icc")
SRGB_PROFILE = Path("/System/Library/ColorSync/Profiles/sRGB Profile.icc")


def image_mask(obj: object, size: tuple[int, int]) -> Image.Image | None:
    mask_ref = obj.get("/SMask")
    if not mask_ref:
        return None
    mask = mask_ref.get_object()
    raw = mask.get_data()
    width = int(mask["/Width"])
    height = int(mask["/Height"])
    alpha = Image.frombytes("L", (width, height), raw)
    if alpha.size != size:
        alpha = alpha.resize(size, Image.Resampling.LANCZOS)
    return alpha


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    reader = PdfReader(str(SOURCE))
    source_profile = ImageCms.getOpenProfile(str(CMYK_PROFILE))
    target_profile = ImageCms.getOpenProfile(str(SRGB_PROFILE))
    target_icc = SRGB_PROFILE.read_bytes()
    manifest: list[dict[str, object]] = []

    for page_number, page in enumerate(reader.pages, start=1):
        xobjects = page["/Resources"].get("/XObject", {})
        image_number = 0
        for name, ref in xobjects.items():
            obj = ref.get_object()
            if obj.get("/Subtype") != "/Image":
                continue
            image_number += 1
            if str(obj.get("/ColorSpace")) != "/DeviceCMYK":
                continue
            width = int(obj["/Width"])
            height = int(obj["/Height"])
            raw = obj.get_data()
            expected = width * height * 4
            if len(raw) != expected:
                raise ValueError(
                    f"Unexpected CMYK byte count on page {page_number}, {name}: "
                    f"{len(raw)} != {expected}"
                )
            cmyk = Image.frombytes("CMYK", (width, height), raw)
            rgb = ImageCms.profileToProfile(
                cmyk,
                source_profile,
                target_profile,
                outputMode="RGB",
                renderingIntent=ImageCms.Intent.PERCEPTUAL,
            )
            alpha = image_mask(obj, rgb.size)
            if alpha is not None:
                rgb.putalpha(alpha)
            filename = f"page-{page_number:02d}-{image_number:02d}-{str(name)[1:]}.png"
            target = OUTPUT / filename
            rgb.save(target, format="PNG", icc_profile=target_icc, optimize=True)
            manifest.append(
                {
                    "file": filename,
                    "page": page_number,
                    "xobject": str(name),
                    "source_space": "DeviceCMYK",
                    "source_profile": CMYK_PROFILE.name,
                    "target_profile": SRGB_PROFILE.name,
                    "alpha": alpha is not None,
                    "width": width,
                    "height": height,
                }
            )

    (OUTPUT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Converted {len(manifest)} DeviceCMYK images to tagged sRGB PNG files.")


if __name__ == "__main__":
    main()
