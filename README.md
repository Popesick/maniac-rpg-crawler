# Maniac Forums RPG Crawler

Das Maniac Forums RPG als Dungeon Crawler in Ich-Sicht. In Arbeit: Spielbar ist bisher ein Testraum fürs Kampfgefühl. Stand und Plan: [PLAN.md](PLAN.md).

## Spielen
Im Browser: https://popesick.github.io/maniac-rpg-crawler/ (Rechner mit Maus und Tastatur)

Oder lokal: `./start.sh` öffnet den Testraum im Browser. Nötig sind Python 3 und ein aktueller Browser. Anderer Anschluss, falls 8123 belegt ist: `./start.sh 8200`.

WASD laufen, Maus zielen, linke Taste angreifen, rechte Taste oder F Spezialangriff, 1 bis 3 oder Mausrad Person wechseln, Esc Pause, O Bilder pro Sekunde.

## Tests
Node, Chrome und `playwright-core` (gesucht in `../maniac-rpg-32`, sonst Ordner in `PW` angeben).

- `node test/regeln.mjs` prüft Bewegung, Waffen, Wechsel und Gegner.
- `node test/bedienung.mjs` prüft Maus, Tasten und Pause mit echten Eingaben.
- `node test/bot.mjs 8 normal ungeübt` lässt einen Bot die Wellen spielen.
- `node test/tempo.mjs hoch` misst die Bildrate. Immer allein laufen lassen.
- `node test/bilder.mjs Ordner` macht Bilder.
