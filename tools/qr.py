"""Erzeugt einen druckfähigen QR-Code für die eigene Website."""

import argparse
from pathlib import Path
from urllib.parse import urlsplit

import segno


def website(value):
    try:
        url = urlsplit(value)
        valid = (
            url.scheme == "https"
            and url.hostname
            and url.username is None
            and url.port != 0
            and not any(c.isspace() or not c.isprintable() for c in value)
        )
    except ValueError:
        valid = False
    if not valid:
        raise argparse.ArgumentTypeError("Bitte eine vollständige HTTPS-Adresse ohne Zugangsdaten angeben.")
    return value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", type=website, help="Dauerhafte HTTPS-Adresse der Website")
    parser.add_argument("--out", type=Path, default=Path("qr"), help="Ausgabeordner")
    args = parser.parse_args()
    try:
        code = segno.make_qr(args.url, error="q", encoding="utf-8")
    except segno.DataOverflowError:
        parser.error("Die Adresse ist für einen QR-Code zu lang.")

    # Mindestens 0,4 mm pro Modul, einschließlich vier Modulen Ruhezone pro Seite.
    modules = code.symbol_size(border=4)[0]
    width = max(25, modules * 0.4)
    svg = args.out / "website.svg"
    png = args.out / "website.png"
    try:
        args.out.mkdir(parents=True, exist_ok=True)
        if svg.exists() or png.exists():
            parser.error("Datei bereits vorhanden. Mit --out einen anderen Ordner wählen.")
        code.save(svg, scale=width / modules, unit="mm", border=4, light="white")
        code.save(png, scale=16, border=4, light="white")
    except OSError as exc:
        parser.error(str(exc))
    print(f"{svg} und {png} → {args.url}")
    print(f"Empfohlene Druckbreite inklusive weißem Rand: {width:g} mm.")


if __name__ == "__main__":
    main()
