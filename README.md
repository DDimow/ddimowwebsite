# Daniel Dimov · Даниел Димов

Persönliche Website auf Deutsch, Bulgarisch und Englisch. Die Seite läuft als statische Website ohne externe Schriftanbieter, Analyse-Skripte oder Cookies. Die Illustrationen wurden für den Entwurf generiert.

![Deutsche Startseite mit Flusslandschaft und vier illustrierten Kapiteln](docs/desktop.jpg)

**Ganze Seite ansehen** · [Deutsch](docs/index.jpg) · [Български](docs/bg.jpg) · [English](docs/en.jpg) · [Mobile Ansicht](docs/mobile-bg.jpg)

## Lokal ansehen und bearbeiten

Öffne `index.html` direkt im Browser oder starte im Projektordner einen lokalen Webserver mit `python3 -m http.server 3000 --bind 127.0.0.1`. Öffne dann [localhost:3000](http://127.0.0.1:3000/).

- Ändere die drei Sprachfassungen in [src/content.mjs](src/content.mjs). Pro Kapitel stehen Titel, Kurzzeile, Überschrift und zwei Absätze zusammen.
- Die Kontaktlinks und das gemeinsame Seitenlayout stehen in [src/build.mjs](src/build.mjs).
- Erzeuge nach Änderungen mit Node.js 20 oder neuer über `node src/build.mjs` die drei HTML-Dateien neu und speichere sie mit im Commit. Dafür sind keine npm-Pakete nötig.
- Die [Schriftdokumentation](fonts/README.md) beschreibt die lokalen bulgarischen Buchstabenformen, die Lizenzen und den HarfBuzz-Test.

## Vor der Veröffentlichung

Die Inhalte in Ich-Form sind ein Entwurf. Berufliche Stationen, persönliche Details und die genaue Ausschussbezeichnung können ergänzt werden. Prüfe je nach Nutzung die Angaben zu Impressum und Datenschutz.

`node src/build.mjs --dist` erstellt eine Kopie der Website in `dist/`. Nur diesen Ordner auf den Webserver übertragen. Die Startseite ist deutsch. Die beiden anderen Fassungen sind unter `bg.html` und `en.html` erreichbar. Jedes Kapitel besitzt eine feste Sprungmarke, etwa `bg.html#donau`.

Für die Visitenkarte erst die dauerhafte HTTPS-Adresse festlegen und testen. Die [QR-Anleitung](tools/README.md) beschreibt, wie sich daraus lokal eine SVG-Datei für den Druck und eine PNG-Vorschau erzeugen lassen.

## Browserprüfung

Für den optionalen Test werden Python 3, Playwright und Chromium benötigt. Nach `node src/build.mjs --dist` prüft `python3 tools/check.py` die erzeugten Dateien mit einem temporären lokalen Webserver. Der Test kontrolliert alle drei Sprachen, die Navigation, den Wechsel im selben Kapitel, die Bilder und die Seitenbreite von 320 bis 2560 Pixeln.
