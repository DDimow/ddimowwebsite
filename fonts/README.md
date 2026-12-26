# Bulgarische Kyrilliza in Fira Sans und Cormorant Garamond

Die Seite verwendet **Fira Sans 4.301** in Regular (400), Medium (500) und SemiBold (600). Für Überschriften kommt **Cormorant Garamond 4.001** von Christian Thalmann hinzu (aufrecht und kursiv, Gewicht 300 bis 700). Alle fünf Dateien enthalten lateinische und kyrillische Zeichen. Sie werden von der eigenen Website geladen. Es werden keine Schriftanfragen an Google geschickt.

## Warum die Sprachangabe wichtig ist

Im Bulgarischen haben unter anderem **д**, **т** und **л** eigene Buchstabenformen. Die Unicode-Zeichen bleiben gleich. Die [OpenType-Spezifikation zu Localized Forms](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ko#locl) beschreibt die sprachabhängige Auswahl der Glyphen. Der [OpenType-Sprachcode für Bulgarisch](https://learn.microsoft.com/en-us/typography/opentype/spec/languagetags) ist `BGR `.

Jede Datei enthält in der GSUB-Tabelle für `cyrl` und `BGR ` die Funktion `locl`. Darum beim Sprachwechsel auch `<html lang="bg">` setzen. Einzelne bulgarische Texte in anderen Sprachfassungen, etwa den Sprachnamen „Български“, bekommen direkt am Element `lang="bg"`.

## Prüfung der ausgelieferten Dateien

HarfBuzz 15.0.0 hat für alle 30 Buchstaben des bulgarischen Alphabets in Groß- und Kleinschreibung sowie für ѝ und Ѝ Glyphen gefunden. Bei identischem Text wählt HarfBuzz für Bulgarisch und Russisch je nach Schrift unterschiedliche Glyphen. Hier stehen die Zeichen mit abweichenden Glyphen im Vergleich der beiden Sprachen.

**Fira Sans (alle drei Schnitte)**

> Д Л Ф в г д ж и й к л п т ц ш щ ю ѝ

**Cormorant Garamond**

> Д И Й Л Ф в г д ж з и й к л м н п р т ф ц ч ш щ ъ ь ю ѝ Ѝ

**Cormorant Garamond kursiv**

> Д И Й Л Ф в д ж з к ю Ѝ

Zum Nachprüfen im Verzeichnis `fonts` mit Python und den Paketen `fonttools`, `brotli` und `uharfbuzz`:

```python
from io import BytesIO
from fontTools.ttLib import TTFont
import uharfbuzz as hb

expected = {
    "fira-sans-regular.woff2": "ДЛФвгджийклптцшщюѝ",
    "fira-sans-medium.woff2": "ДЛФвгджийклптцшщюѝ",
    "fira-sans-semibold.woff2": "ДЛФвгджийклптцшщюѝ",
    "cormorant.woff2": "ДИЙЛФвгджзийклмнпртфцчшщъьюѝЍ",
    "cormorant-italic.woff2": "ДИЙЛФвджзкюЍ",
}
text = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯабвгдежзийклмнопрстуфхцчшщъьюяѝЍ"

def glyphs(lang):
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    buf.language = lang
    hb.shape(font, buf)
    ids = [g.codepoint for g in buf.glyph_infos]
    assert len(ids) == len(text) and all(ids)
    return ids

for path, variants in expected.items():
    tt = TTFont(path)
    tt.flavor = None
    out = BytesIO()
    tt.save(out)
    font = hb.Font(hb.Face(out.getvalue()))
    result = "".join(c for c, a, b in zip(text, glyphs("bg"), glyphs("ru")) if a != b)
    assert result == variants
    print(path, len(result))
```

## Herkunft und Lizenz

**Fira Sans**

- [Originale WOFF2-Dateien von bBox Type](https://github.com/bBoxType/FiraSans/tree/f54eeb3124c63fe9b5bcd36d09d1cd46788cd15e/Fira_Sans_4_3/Fonts/Fira_Sans_WEB_4301/Normal/Roman)
- Version 4.301 enthält die bulgarischen Formen. Bei Version 4.203 aus Google Fonts ergab derselbe Vergleich keine abweichenden Glyphen.
- [SIL Open Font License 1.1](OFL.txt)


**Cormorant Garamond**

- [Originaldateien und Metadaten bei Google Fonts](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond) und [Quellprojekt](https://github.com/googlefonts/Cormorant/tree/6d210fd3550b7358ca62d6ba3e354ec1ec940813)
- SHA-256 der aufrechten TTF-Datei `b20b7d9626dd956b2c5e558692ad328b1f19e3275e2782db4fa07670d83f35e0`
- SHA-256 der kursiven TTF-Datei `0f48ea6abb2084537854f7174c470991a463b13036309e3b50a81511611c530d`
- [SIL Open Font License 1.1](OFL-Cormorant.txt)

Die beiden Cormorant-Dateien wurden mit FontTools ins WOFF2-Format konvertiert. Alle Zeichensätze bleiben erhalten.
