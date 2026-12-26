# Maniac Forums RPG Crawler: Plan

Stand 26.12.2026. Schritt 1 ist abgenommen (Figuren wie Bild B). Schritt 2, der Testraum fürs Kampfgefühl, ist spielbar und **wartet auf das Urteil von Andreas**. Vorher wird am Amt nicht gebaut.

## Worum es geht
Das Maniac Forums RPG als Dungeon Crawler in Ich-Sicht mit Echtzeitkampf. Story, Dialoge, Humor und Werte kommen aus `maniac-rpg-32`, Erfahrungen und einzelne Bausteine aus `maniac-rpg-3d`. Beide werden nur gelesen. Seit 26.12.2026 auf Wunsch von Andreas öffentlich, damit er testen kann: https://popesick.github.io/maniac-rpg-crawler/

## Handschrift: drei feste Regeln
1. **Ein Maßstab für alles.** 48 gemalte Pixel je Meter, für Wände, Böden, Möbel und Figuren. Ausnahmen nur bewusst, etwa für ferne Bosse.
2. **Alles stammt aus demselben Malwerkzeug** (`js/pinsel.js` aus der 32er-Fassung): gleiche Farbrampen, gleiches Raster, Licht von links oben.
3. **Auch das Licht ist gezeichnet.** Wenige Helligkeitsstufen, gerastert im Pixelraster der Texturen, kühl im Schatten und warm unter der Lampe. Keine weichen Verläufe, keine Shader-Effekte.

## Figurenvergleich
Bild: `bilder/figurenvergleich.png`, zum Selbstansehen `vergleich/index.html?figur=alt` und `?figur=gross` (mit `&grob=360` das grobe Bild).

- **A, vorhandene Figuren (28×38):** Aus der Nähe reichen sie nicht. Ein Figurenpixel ist mehr als doppelt so groß wie ein Wandpixel, die Mimik besteht aus wenigen Klötzen.
- **B, neu gezeichnet (72×88 und größer):** Das trägt auch auf zwei Meter. Es ist das Format der großen Mods aus der 32er-Fassung, diese sieben passen also schon.
- **C, wie B in 640×360:** Figuren und Raum wachsen noch mehr zusammen, kleine Schrift an der Wand wird unleserlich.

Entschieden am 26.12.2026: B. Die Auflösung wird Teil der Grafikstufe: niedrig wie C, hoch wie B, mittel dazwischen.

## Kampf, erster Entwurf für den Testraum
| | Waffe | Stärke | Einwechseln | Spezial (kostet BB) |
|---|---|---|---|---|
| **Newbie** | Tastatur, tippt Buchstabensalven | mittlere Weite, schnell | Rückstoß | Off-Topic-Schlag: betäubt |
| **Pfombo** | Mikrofon, breite Schallwelle | nah, trifft mehrere | Schild für kurze Zeit | Good-Vibes-Wave: heilt alle, auch Pausierende |
| **Snatcher** | Fass, werfen und rollen lassen | langsam, sehr stark | Flächenschlag „DAS IST NICHT KONG!“ | Immer noch nicht Kong: schwerer Einzeltreffer |

| Gegner | Verhalten | verlangt |
|---|---|---|
| **Zuckerabgabe** | klein, schnell, kommt in Gruppen | Pfombo |
| **Formular 27b** | hält Abstand, wirft Stempel, denen man ausweicht | Newbie |
| **Spritpreis-Schreier** | zäh. Der Preis auf seiner Anzeige steigt, solange er lebt, und mit ihm der Schaden | Snatcher |

Regeln: Wechsel sofort. Die Einwechselaktion hat je Person eine Abklingzeit, sonst wäre Dauerwechseln die beste Taktik. Die Porträtleiste zeigt sie an. Wer pausiert, erholt sich langsam. Alle k. o.: zurück zum Lesezeichen.

## Testraum, Stand
Start mit `./start.sh`. Sechs Wellen, danach Dauerbetrieb. Alle Zahlen stehen in `js/werte.js`.

- **Was gegen wen wirkt** (`gegen` in den Werten): Buchstaben prallen am Schreier fast ab, über das Fass hüpfen Zuckerabgaben halb hinweg, Schall trifft Schwärme am besten. Abweichung von der 32er-Fassung: Der Schreier hält Gebrüll nicht mehr aus, denn er ist Snatchers Gegner.
- **Gegner halten vor.** Geradeaus weiterlaufen reicht nicht, Haken schlagen schon. Nur ein Formular holt gleichzeitig aus.
- **Schreier gegen die Wand rennen lassen** macht ihn kurz benommen, dann trifft alles stärker.

Ein Bot spielte alle Wellen auf „normal“, je acht Läufe. Das zeigt, ob es zu schaffen ist und ob Wechseln lohnt, nicht, ob es Spaß macht:

| Spielweise | geübt: geschafft, Zeit, Schaden | ungeübt: geschafft, Zeit, Schaden |
|---|---|---|
| wechselt passend | 8 von 8, 68 s, 52 | 8 von 8, 84 s, 139 |
| nur Newbie | 5 von 8, 86 s, 119 | 4 von 8, 99 s, 225 |
| nur Pfombo | 7 von 8, 107 s, 264 | 2 von 8, 103 s, 421 |
| nur Snatcher | 8 von 8, 102 s, 152 | 7 von 8, 106 s, 240 |

## Das Amt
Bild: `bilder/grundriss-amt.png`, erzeugt von `werkzeuge/grundriss.mjs`. Acht Orte auf zwei Stockwerken, der Heizungskeller liegt 3 m tiefer unter dem Archiv. Dazu ein Geheimraum.

- **Ziel früh sehen:** Vom Eingang führt der Blick die Freitreppe hinauf zum Amtsschimmel hinter Glas. Unten sperrt eine Schranke.
- **Weg:** Halle, Wartesaal (Nummer ziehen), Schalter 1, Diensttreppe, Büros mit Schalter 2, Galerie über der Halle, Archiv, Keller mit Schalter 3. Dort gibt es nach dem Papierstau den Passierschein.
- **Abkürzung:** Der Paternoster steht von Anfang an sichtbar still. Mit dem Passierschein fährt er vom Keller in die Halle, wo sich nun auch die Schranke öffnet.
- **Die gezogene Nummer** bleibt den ganzen Weg über nutzlos und wird erst im Bosskampf aufgerufen.

**Der Amtsschimmel:** Die Anzeige ruft Nummern auf, er wirft Stempel. Die Säulen geben Deckung. Wird die eigene Nummer aufgerufen, ist er wenige Sekunden verwundbar. Danach lehnt er ab, und die Anzeige springt weiter. Mit jedem Durchgang kommt eine Schikane dazu, zuerst „Mittagspause“, dann „Bitte ziehen Sie eine neue Nummer“.

## Was schwierig wird, ehrlich
1. **Kampfgefühl kann ich nicht selbst beurteilen.** Ich kann messen, ob Treffer zählen und Gegner sich bewegen, aber nicht, ob es Spaß macht. Darum steht der Testraum vor allem anderen, und er wird vermutlich mehrere Runden brauchen.
2. **Der größte Brocken ist das Zeichnen.** In Echtzeit braucht jeder Gegner mindestens sechs Bilder: zwei Schritte, Ausholen, Angriff, Treffer, Umfallen. Im ganzen Spiel gibt es 53 Gegner aus 31 Grundformen und 36 Forenfiguren. Viele müssen für die Ich-Sicht neu und größer gezeichnet werden.
3. **Gegner bekommen nur eine Vorderansicht.** Sie schauen den Spieler immer an. Anschleichen von hinten gibt es also nicht. Forenfiguren brauchen für Gespräche Seite und Rücken höchstens später.
4. **Witz gegen Tempo.** Der Humor lebt vom Lesen, und im Echtzeitkampf liest niemand lange. Lange Dialoge bleiben zwischen den Kämpfen, im Kampf gibt es nur kurze Zurufe.
5. **Räume übereinander.** Galerie, Büros über dem Wartesaal, Keller unter dem Archiv: Der Dungeon der 3D-Fassung kennt nur eine flache Ebene. Kollision, Treppen und der fahrende Paternoster werden neu geschrieben.
6. **Die Werte passen nicht eins zu eins.** Sie sind für Runden gemacht. Verhältnisse, Schwächen und Stufen bleiben, die Zahlen werden neu eingestellt.
7. **Das Amt ist nur ein Ort.** Das alte Spiel hat 23 Karten. In dieser Sorgfalt wird das ganze Spiel ein Vielfaches der Probe. Das entscheiden wir danach, notfalls mit weniger und dichteren Orten.

## Tempo, erste Messung
Vergleichsraum mit vier Figuren, Surface mit Intel HD 4400, 8 s nach 14 s Aufwärmen, kein zweiter Browser:

| Bild | Bilder/s im Mittel | schwächste 1 % |
|---|---|---|
| 1920×1080 | 56 | 30 |
| 640×360 | 60 (vom Bildschirm begrenzt) | 60 |

Das ist ein kleiner Raum ohne Kampf, also nur ein gutes Vorzeichen. Das MacBook Air M5 ist nicht gemessen.

Testraum im vollen Kampf (Welle 6, fünf Gegner, Dauerfeuer, 10 s nach 12 s Aufwärmen, gleicher Rechner, Fenster 1920×1080):

| Stufe | Bild | Mittel | schwächste 1 % |
|---|---|---|---|
| hoch | 1920×1080 | 56 | 30 |
| mittel | 1422×800 | 59 | 30 |
| niedrig | 853×480 | 59 | 30 |

„Automatisch“ beginnt mit hoch und geht herunter, wenn es dauerhaft ruckelt.

## Schritte
1. Plan, Grundriss, Figurenvergleich. Abgenommen.
2. Testraum fürs Kampfgefühl. **Fertig zum Spielen.** Andreas spielt ihn, erst danach geht es weiter.
3. Das Amt.
4. Der Amtsschimmel.
5. Screenshots und Messwerte.

## Technik
Three.js liegt in `lib/`. Speicherschlüssel `mfcrawler_`, Offline-Cache `mfcrawler-…`. Steuerung wird von der Eingabe getrennt, damit Touch später dazukommen kann.
