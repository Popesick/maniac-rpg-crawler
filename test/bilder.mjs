// Screenshots: node test/bilder.mjs [Ordner]
import { auf } from './browser.mjs'; const d = process.argv[2] || 'bilder', { p, zu } = await auf('test&stufe=hoch', { viewport: { width: 1920, height: 1080 } }), mach = n => p.screenshot({ path: `${d}/${n}.png` });
await mach('menue'); await p.evaluate(() => { SPIEL.O.welle = 0; SPIEL.los(); }); await p.waitForTimeout(500);
const lage = (nr, wer, l, f, x = 0, z = 6) => p.evaluate(([nr, wer, l, f, x, z]) => { const K = SPIEL.kampf; SPIEL.starte(nr); K.leere(); SPIEL.S.x = x; SPIEL.S.z = z; K.aktiv = wer; l.forEach(([a, x, z]) => { const g = K.dazu(a, x, z); g.cd = 9; }); if (f) eval(f); }, [nr, wer, l, f, x, z]);
await lage(4, 0, [['akte', -1.6, 1.6], ['sprit', 1.8, .6], ['zucker', .1, 3.4]], 'SPIEL.E.feuer = true'); await p.waitForTimeout(450); await mach('newbie');
await lage(4, 1, [['zucker', -1.2, 3], ['zucker', .2, 3.4], ['zucker', 1.5, 3.2], ['akte', 1, -2]], 'SPIEL.E.feuer = true'); await p.waitForTimeout(560); await mach('pfombo');
await lage(4, 2, [['sprit', .3, 0], ['akte', -2.8, 0]], 'SPIEL.E.feuer = true'); await p.waitForTimeout(620); await mach('snatcher'); await p.evaluate(() => { SPIEL.E.feuer = false; });
await lage(5, 0, [], '', 7.6, 10.6); await p.evaluate(() => { SPIEL.S.a = .6; }); await p.waitForTimeout(500); await mach('raum');
await lage(5, 1, [['akte', -1.5, 1], ['sprit', 1.6, 1.5]], 'K.gruppe[2].hp = 0; K.gruppe[2].ko = true; K.gruppe[0].hp = 25; K.schutz = 0; K.schild = 0; K.gegner[1].preis = 2.79'); await p.waitForTimeout(2600); await p.evaluate(() => { const K = SPIEL.kampf; K.schutz = K.schild = 0; K.schlag(38, { x: -4, z: 4 }); SPIEL.A.abgelehnt(); }); await p.waitForTimeout(130); await mach('getroffen');
console.log(p.fehler.join('\n') || 'keine Fehler'); await zu();
