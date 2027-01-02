"""Copia las imágenes originales y genera versiones WebP para la web."""

from collections import defaultdict
import base64
from hashlib import sha256
import os
from pathlib import Path
import re
import shutil

from PIL import Image, ImageOps, features


ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
BACKUP = ROOT / "backup_imagenes"
ORIGINALES = {".png", ".jpg", ".jpeg"}
COMPATIBILIDAD = {
    Path("favicon.png"),
    Path("apple-touch-icon.png"),
    Path("og.jpg"),
}
INCRUSTADA = re.compile(r"data:image/(png|jpe?g);base64,([A-Za-z0-9+/=]+)", re.IGNORECASE)


def digest(path):
    with path.open("rb") as file:
        return sha256(file.read()).digest()


def ancho_maximo(path):
    nombre = path.name.lower()
    return 1400 if "carrusel" in path.parts or "banner" in nombre or "alianza-titulo" in nombre else 800


def guardar_webp(origen, destino, maximo):
    with Image.open(origen) as imagen:
        imagen = ImageOps.exif_transpose(imagen)
        if imagen.width > maximo:
            alto = max(1, round(imagen.height * maximo / imagen.width))
            imagen = imagen.resize((maximo, alto), Image.Resampling.LANCZOS)
        imagen = imagen.convert("RGBA" if "A" in imagen.getbands() or "transparency" in imagen.info else "RGB")
        destino.parent.mkdir(parents=True, exist_ok=True)
        imagen.save(destino, "WEBP", quality=80, method=6)
    with Image.open(destino) as imagen:
        imagen.verify()


def main():
    if not features.check("webp"):
        raise RuntimeError("Pillow no dispone de soporte para WebP")

    imagenes = sorted(
        p for p in WEB.rglob("*")
        if p.is_file() and p.suffix.lower() in ORIGINALES | {".webp"}
    )
    antes = sum(p.stat().st_size for p in imagenes)
    originales = [p for p in imagenes if p.suffix.lower() in ORIGINALES]
    grandes = []
    for origen in imagenes:
        if origen.suffix.lower() == ".webp" and origen.relative_to(WEB).parts[0] != "img_backup":
            with Image.open(origen) as imagen:
                if imagen.width > ancho_maximo(origen):
                    grandes.append(origen)
    copias = originales + grandes
    for origen in copias:
        copia = BACKUP / origen.relative_to(WEB)
        copia.parent.mkdir(parents=True, exist_ok=True)
        if copia.exists():
            if digest(origen) != digest(copia):
                raise RuntimeError(f"La copia ya existe y es distinta: {copia}")
        else:
            shutil.copy2(origen, copia)
        if digest(origen) != digest(copia):
            raise RuntimeError(f"No se pudo verificar la copia de {origen}")

    incrustadas = []
    documentos = {}
    for documento in sorted(WEB.rglob("*")):
        if not documento.is_file() or documento.suffix.lower() not in {".html", ".js", ".css"}:
            continue
        texto = documento.read_bytes().decode("utf-8")
        coincidencias = list(INCRUSTADA.finditer(texto))
        if not coincidencias:
            continue
        documentos[documento] = texto
        nombre = "-".join(documento.relative_to(WEB).parts).replace(".", "-")
        for i, match in enumerate(coincidencias, 1):
            nombre_imagen = f"{nombre}-{i:02}"
            datos = base64.b64decode(match.group(2), validate=True)
            copia = BACKUP / "incrustadas" / f"{nombre_imagen}.{match.group(1).lower()}"
            copia.parent.mkdir(parents=True, exist_ok=True)
            if copia.exists() and copia.read_bytes() != datos:
                raise RuntimeError(f"La copia ya existe y es distinta: {copia}")
            if not copia.exists():
                copia.write_bytes(datos)
            if copia.read_bytes() != datos:
                raise RuntimeError(f"No se pudo verificar la copia de {copia}")
            salida = WEB / "img" / "incrustadas" / f"{nombre_imagen}.webp"
            if salida.exists():
                raise RuntimeError(f"El destino ya existe: {salida}")
            incrustadas.append((documento, match.group(0), copia, salida))

    activos = [p for p in originales if p.relative_to(WEB).parts[0] != "img_backup"]
    grupos = defaultdict(list)
    for origen in activos:
        grupos[origen.with_suffix(".webp")].append(origen)

    creados = 0
    for destino, fuentes in grupos.items():
        fuentes.sort(key=lambda p: (p.suffix.lower() != ".png", p.name))
        for i, origen in enumerate(fuentes):
            salida = destino if i == 0 else destino.with_name(f"{destino.stem}-{origen.suffix[1:].lower()}.webp")
            if i > 0 and salida.exists():
                raise RuntimeError(f"El destino alternativo ya existe: {salida}")
            if not salida.exists():
                guardar_webp(BACKUP / origen.relative_to(WEB), salida, ancho_maximo(origen))
                creados += 1

    redimensionados = 0
    for origen in grandes:
        guardar_webp(BACKUP / origen.relative_to(WEB), origen, ancho_maximo(origen))
        redimensionados += 1

    for documento, uri, copia, salida in incrustadas:
        guardar_webp(copia, salida, ancho_maximo(salida))
        ruta = Path(os.path.relpath(salida, documento.parent)).as_posix()
        documentos[documento] = documentos[documento].replace(uri, ruta, 1)
    for documento, texto in documentos.items():
        documento.write_bytes(texto.encode("utf-8"))

    for origen in originales:
        if origen.relative_to(WEB) not in COMPATIBILIDAD:
            origen.unlink()

    restantes = [p for p in WEB.rglob("*") if p.is_file() and p.suffix.lower() in ORIGINALES | {".webp"}]
    webp = [p for p in restantes if p.suffix.lower() == ".webp"]
    print(f"Copias verificadas: {len(copias)}")
    print(f"WebP nuevos: {creados}; WebP redimensionados: {redimensionados}")
    print(f"Imágenes incrustadas extraídas y convertidas: {len(incrustadas)}")
    print(f"Originales retirados: {len(originales) - len(COMPATIBILIDAD)}; conservados por compatibilidad: {len(COMPATIBILIDAD)}")
    print(f"Imágenes en web: {antes / 1024**2:.2f} MiB -> {sum(p.stat().st_size for p in restantes) / 1024**2:.2f} MiB")
    print(f"WebP en web: {len(webp)} archivos, {sum(p.stat().st_size for p in webp) / 1024**2:.2f} MiB")


if __name__ == "__main__":
    main()
