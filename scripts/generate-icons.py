"""Draw the home-screen icons. Requires Pillow. Outputs opaque PNGs."""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public"


def draw(size: int) -> Image.Image:
    image = Image.new("RGB", (size, size), "#E07A3D")
    pen = ImageDraw.Draw(image)
    unit = size / 512

    def box(x1: float, y1: float, x2: float, y2: float) -> list[float]:
        return [x1 * unit, y1 * unit, x2 * unit, y2 * unit]

    pen.arc(box(78, 128, 434, 430), start=206, end=334, fill="#FFF8F1", width=max(6, int(30 * unit)))
    pen.rounded_rectangle(box(214, 292, 298, 368), radius=14 * unit, fill="#F3E2CE")
    pen.ellipse(box(228, 168, 284, 224), fill="#FFFDF9")
    return image


def main() -> None:
    icons = OUT / "icons"
    icons.mkdir(parents=True, exist_ok=True)
    draw(192).save(icons / "icon-192.png")
    draw(512).save(icons / "icon-512.png")
    draw(512).save(icons / "icon-maskable.png")
    draw(180).save(OUT / "apple-touch-icon.png")


if __name__ == "__main__":
    main()
