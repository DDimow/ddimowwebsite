# QR-Code für die Visitenkarte

Verwende die dauerhafte HTTPS-Adresse deiner veröffentlichten Website. Ersetze die Beispieladresse im letzten Befehl. Die Erzeugung läuft lokal und funktioniert nach der Installation von [Segno](https://segno.readthedocs.io/) offline.

Im Projektordner mit Python 3 unter macOS oder Linux ausführen.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install segno==1.6.6
.venv/bin/python tools/qr.py 'https://example.org/' --out qr
```

Für den Druck eignet sich `qr/website.svg`, für eine Vorschau `qr/website.png`. Vorhandene Dateien bleiben erhalten. Wähle bei Bedarf einen neuen Ausgabeordner mit `--out`.

Halte die angezeigte Druckbreite ein und lass den weißen Rand frei. Scanne vor der Auflage einen Probeausdruck in Originalgröße und prüfe, ob sich die richtige Seite öffnet.
