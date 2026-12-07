"""Prepara le immagini per il sito a partire dagli originali (non modificati).

- Foto/*.jpg  -> src/assets/photos/*.jpg  (lato lungo max 2400px, orientamento EXIF applicato, metadati rimossi)
- Logo/*.png  -> src/assets/logo/ (versione scura e chiara su sfondo trasparente, proporzioni originali)
                 public/ (favicon e immagine Open Graph)
Astro genera poi automaticamente WebP responsive in fase di build.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC_PHOTOS = ROOT / "Foto"
OUT_PHOTOS = ROOT / "src" / "assets" / "photos"
OUT_LOGO = ROOT / "src" / "assets" / "logo"
PUBLIC = ROOT / "public"
MAX = 2400

# Duplicati quasi identici esclusi dal sito
EXCLUDE = {"A7V05218", "A7V05222", "A7V05229", "A7V05237", "A7V05276",
           "A7V05298", "A7V05313", "A7V05334", "A7V05347"}


def photos():
    OUT_PHOTOS.mkdir(parents=True, exist_ok=True)
    for f in sorted(SRC_PHOTOS.glob("*.jpg")):
        if f.stem in EXCLUDE:
            continue
        out = OUT_PHOTOS / f.name
        if out.exists():
            continue
        im = Image.open(f)
        im.draft("RGB", (MAX * 2, MAX * 2))
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((MAX, MAX), Image.LANCZOS)
        im.save(out, "JPEG", quality=86, optimize=True, progressive=True)
        print("foto", out.name, im.size)


def logo_alpha():
    """Maschera del logo originale (PNG trasparente): il disegno resta identico."""
    im = Image.open(ROOT / "Logo" / "Logo A Casa di Armando.png").convert("RGBA")
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    bg.alpha_composite(im)
    return ImageOps.invert(bg.convert("L"))


def logo():
    OUT_LOGO.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(exist_ok=True)
    alpha = logo_alpha()
    bbox = alpha.point(lambda v: 255 if v > 20 else 0).getbbox()
    alpha = alpha.crop(bbox)
    w = 1200
    h = round(alpha.height * w / alpha.width)
    alpha = alpha.resize((w, h), Image.LANCZOS)
    for name, color in (("logo-dark", (31, 33, 28)), ("logo-light", (255, 253, 247))):
        im = Image.new("RGBA", alpha.size, color + (0,))
        im.putalpha(alpha)
        im.save(OUT_LOGO / f"{name}.png", optimize=True)
        print("logo", name, im.size)
    # favicon: simbolo della finestra (parte superiore del logo)
    a = logo_alpha()
    bb = a.point(lambda v: 255 if v > 20 else 0).getbbox()
    a = a.crop(bb)
    icon = a.crop((0, 0, a.width, int(a.height * 0.50)))
    ib = icon.point(lambda v: 255 if v > 20 else 0).getbbox()
    icon = icon.crop(ib)
    side = max(icon.size) + 80
    for size, fname in ((512, "icon-512.png"), (180, "apple-touch-icon.png"), (48, "favicon.png")):
        canvas = Image.new("RGBA", (side, side), (247, 243, 234, 255))
        ink = Image.new("RGBA", icon.size, (31, 33, 28, 255))
        ink.putalpha(icon)
        canvas.alpha_composite(ink, ((side - icon.width) // 2, (side - icon.height) // 2))
        canvas.resize((size, size), Image.LANCZOS).save(PUBLIC / fname, optimize=True)
    # Open Graph 1200x630 dalla foto principale
    hero = Image.open(SRC_PHOTOS / "A7V05365.jpg")
    hero.draft("RGB", (2400, 1600))
    hero = ImageOps.exif_transpose(hero).convert("RGB")
    hero = ImageOps.fit(hero, (1200, 630), Image.LANCZOS, centering=(0.5, 0.45))
    hero.save(PUBLIC / "og-image.jpg", "JPEG", quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    photos()
    logo()
