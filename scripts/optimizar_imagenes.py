"""Genera WebP de las fotos de producto y actualiza sus rutas en el catálogo."""

from pathlib import Path
import re

from PIL import Image, ImageOps, features


ROOT = Path(__file__).resolve().parent.parent
IMAGENES = ROOT / "web" / "img"
CATALOGO = ROOT / "web" / "catalogo.js"
NO_PRODUCTOS = {
    "alianza-chinata.png", "alianza-despensa.png", "alianza-manos.png",
    "alianza-titulo.png", "apple-touch-icon.png", "favicon.png",
    "chinata-medallon.png", "chinata-medallon-page.png", "logo_chinata.jpg",
    "logo_despensa.png", "og.jpg",
}


def main():
    if not features.check("webp"):
        raise RuntimeError("Pillow no dispone de soporte para WebP")

    originales = [
        p for p in IMAGENES.iterdir()
        if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg"}
        and p.name not in NO_PRODUCTOS
    ]
    destinos = {}
    for origen in originales:
        destino = origen.with_suffix(".webp")
        anterior = destinos.get(destino)
        if anterior:
            if {anterior.suffix.lower(), origen.suffix.lower()} != {".png", ".jpg"}:
                raise ValueError(f"Varios originales para {destino.name}: {anterior.name}, {origen.name}")
            # El PNG es la versión recortada con transparencia; el JPG es su original.
            if origen.suffix.lower() != ".png":
                continue
        destinos[destino] = origen

    catalogo = CATALOGO.read_bytes().decode("utf-8")
    for destino, origen in sorted(destinos.items()):
        with Image.open(origen) as imagen:
            imagen = ImageOps.exif_transpose(imagen)
            imagen.thumbnail((800, 800), Image.Resampling.LANCZOS)
            imagen = imagen.convert("RGBA" if "A" in imagen.getbands() or "transparency" in imagen.info else "RGB")
            imagen.save(destino, "WEBP", quality=80, method=6)

    rutas = {f"img/{p.name}": f"img/{destino.name}" for destino, p in destinos.items()}
    # Solo se cambian rutas para las que se ha generado un archivo.
    catalogo = re.sub(
        r"img/[^\"']+\.(?:png|jpe?g)",
        lambda match: rutas.get(match.group(), match.group()),
        catalogo,
        flags=re.IGNORECASE,
    )
    CATALOGO.write_bytes(catalogo.encode("utf-8"))
    antes = sum(p.stat().st_size for p in destinos.values())
    despues = sum(p.stat().st_size for p in destinos)
    print(f"{len(destinos)} fotos: {antes / 1024**2:.2f} MiB -> {despues / 1024**2:.2f} MiB")


if __name__ == "__main__":
    main()
