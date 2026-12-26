// Alle Zahlen fürs Kampfgefühl an einer Stelle. Verhältnisse und Schwächen stammen aus der 32er-Fassung (data.js, politik.js).
export const LEUTE = {
  newbie: { n: 'Newbie', hp: 110, bb: 60, tempo: 5.6, waffe: 'tastatur', takt: .13, schaden: 8, spezial: 'Off-Topic-Schlag', kurz: 'Off-Topic', kosten: 12, rein: 'Rückstoß' },
  pfombo: { n: 'Pfombo', hp: 100, bb: 72, tempo: 6.1, waffe: 'mikrofon', takt: .4, schaden: 17, spezial: 'Good-Vibes-Wave', kurz: 'Good Vibes', kosten: 20, rein: 'Schild' },
  snatcher: { n: 'Snatcher', hp: 125, bb: 50, tempo: 5, waffe: 'fass', takt: .95, schaden: 52, spezial: 'IMMER NOCH nicht Kong', kurz: 'Nicht Kong', kosten: 16, rein: 'Rundumschlag' }
};
export const REGEL = { reinPause: 7, erholung: 1.6, bbNach: .7, schildZeit: 2.2, wechsel: .16, schutzNachKo: 1, stark: 1.6, schwach: .6 };
// gegen: wie gut die Grundwaffen wirken. Daran hängt, dass sich Wechseln lohnt. Der Schreier hielt in der 32er caps aus, hier nicht: Er ist Snatchers Gegner.
export const GEGNER = {
  zucker: { n: 'Zuckerabgabe', hp: 26, r: .36, h: .85, tempo: 5, schaden: 8, weak: 'tech', res: 'gef', gegen: { tastatur: 1, mikrofon: 1.3, fass: .45 } },
  akte: { n: 'Formular 27b', hp: 72, r: .5, h: 1.85, tempo: 2.6, schaden: 13, weak: 'caps', res: 'fakt', gegen: { tastatur: 1.15, mikrofon: .8, fass: .68 } },
  sprit: { n: 'Spritpreis-Schreier', hp: 230, r: .62, h: 2.1, tempo: 2.3, schaden: 18, weak: 'fakt', res: '', gegen: { tastatur: .35, mikrofon: .5, fass: 1.1 } }
};
export const STAERKE = { gemuetlich: { schaden: .6, tempo: .85 }, normal: { schaden: 1, tempo: 1 }, hart: { schaden: 1.5, tempo: 1.18 } };
export const WELLEN = [
  { t: 'Die süße Abgabe', g: { zucker: 4 } }, { t: 'Bitte in Blockschrift', g: { akte: 2 } }, { t: 'Und morgen zehn Cent mehr', g: { sprit: 1 } },
  { t: 'Kaffeepause im Amt', g: { zucker: 5, akte: 2 } }, { t: 'Haushaltsdebatte', g: { sprit: 1, akte: 2, zucker: 3 } }, { t: 'Große Koalition', g: { sprit: 2, akte: 3, zucker: 5 } }
];
export const SPRUCH = {
  newbie: { rein: ['Ich übernehme den Thread!', 'Kurze Zwischenfrage!', 'Abstand, bitte!'], aua: ['Aua! Zitatblock!', 'Das war unsachlich!'], tot: ['Gelesen. Erledigt.', 'Thread geschlossen!'], zuschau: ['Ich lese hier mit!', 'Hinter dir! Glaube ich.', 'Soll ich mal tippen?'], ko: ['Verbindung... verloren...'], leer: ['Keine Bandbreite mehr!'], spezial: ['Apropos: Habt ihr schon gegessen?', 'Ganz andere Frage: Welcher Rasenmäher?', 'Das erinnert mich an meinen Umzug 2003!'] },
  pfombo: { rein: ['Leute, ganz ruhig!', 'Ich hab euch lieb! Schild hoch!', 'Jetzt mal alle mitsingen!'], aua: ['Hey, das war nicht nett!', 'Trotzdem ein guter Treffer!'], tot: ['Nichts für ungut!', 'Danke, ihr wart super!'], zuschau: ['Du machst das großartig!', 'Weiter so! Ehrlich!', 'Wahnsinn, wie du ausweichst!'], ko: ['War trotzdem... schön...'], leer: ['Mir geht der Saft aus!'], spezial: ['Leute. Ihr seid super. Ehrlich.', 'Kommt mal alle her!'] },
  snatcher: { rein: ['DAS IST NICHT KONG!', 'Platz da! Affenexperte!'], aua: ['Kong hätte das nicht gespürt.', 'Grmpf.'], tot: ['War auch nicht Kong.', 'Fass sitzt.'], zuschau: ['Der da ist auch nicht Kong.', 'Lass mich ran. Ich hab Fässer.', 'Rechts! Nein, anderes Rechts!'], ko: ['Sagt Kong... ich bin es nicht...'], leer: ['Kein Atem zum Brüllen!'], spezial: ['DAS! IST! IMMER! NOCH! NICHT! KONG!'] }
};
export const GEGNERSPRUCH = { zucker: ['Ich bin eine Abgabe. KEINE Steuer!', 'Karies kommt auch nicht gratis!'], akte: ['Feld 14 muss leer bleiben!', 'Bitte ausdrucken und faxen!', 'Antrag abgelehnt!'], sprit: ['Früher hat ein Kampf eine Mark gekostet!', 'Und morgen zehn Cent mehr!', 'Ich fahr extra 40 Kilometer!'] };
