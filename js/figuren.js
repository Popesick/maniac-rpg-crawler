// Große Figuren für die Ich-Sicht. Maßstab: 48 Pixel je Meter, gleiche Bauart wie die Mods der 32er-Fassung (72 x 88).
import { hex, rampe, ton, h2, rausch, fr, M_, DUNKEL, HOLZ, LEER, mal, misch, grossfigur, straehnen, mini, grimm } from './pinsel.js';
export const JE_METER = 48;
export const GROSS = {
  pfombo: () => grossfigur({ haut: 'dunkel', haar: '#0c0a14 #20202e #3a3a4e #62627c', hemd: '#8c2c74 #c84ca0 #f07cc8 #fcb4e4', hose: '#1c2c50 #304c80 #4c70ac #7898cc', schuh: '#74707c #b0acb8 #ece8ec #ffffff', auge: '#4c2814', kurz: 1, arme: [50, 61],
    mitte: k => { const b = k.b; b.eck([[31, 34], [42, 34], [39, 40], [34, 40]], k.H, .5); b.eck([[30, 34], [32, 34], [36, 41], [41, 34], [43, 34], [37, 44], [35, 44]], k.T, .92); // Kragen
      b.ei(36, 51, 6.4, 6.4, rampe('#946018 #d49c28 #f8d040 #fcf0a0'), { n: .02 }).re(33, 48, 2, 3, DUNKEL).re(38, 48, 2, 3, DUNKEL).re(32, 52, 9, 1, DUNKEL).re(33, 53, 7, 2, '#fcf8f0').re(34, 55, 5, 1, DUNKEL); b.re(24, 61, 25, 3, (x, y) => x > 33 && x < 39 ? hex('#d0d0dc') : hex('#28202c')); },
    kopf: k => { const b = k.b, Y = rampe('#946018 #d49c28 #f8d040 #fcf0a0'); b.fuell(22, 3, 29, 20, (x, y) => { const d = x + .5 - 36, r = (d / 13.2) ** 2 + ((y - 16) / 13.2) ** 2 < 1; return r && (y < 10.5 + Math.abs(d) * .1 + (h2(x, 3, 8) - .5) * 1.6 || (Math.abs(d) > 10.9 && y < 18)) ? ton(k.A, .5 - d * .018 - (y - 5) * .02 + (h2(x >> 1, y >> 1, 8) - .5) * .5, x, y, .4) : undefined; });
      b.arm(27, 14, 30, 12.6, .9, .9, k.A).arm(30, 12.6, 33, 13.6, .9, .7, k.A).arm(39, 13.6, 42, 12.6, .7, .9, k.A).arm(42, 12.6, 45, 14, .9, .9, k.A); b.re(30, 27, 13, 1, '#5c2420').re(31, 28, 11, 3, '#fcf8f0').re(32, 31, 9, 1, '#e4dcd8').re(32, 32, 9, 1, '#803830').re(30, 28, 1, 2, '#5c2420').re(42, 28, 1, 2, '#5c2420'); b.re(28, 26, 1, 2, k.H[0]).re(44, 26, 1, 2, k.H[0]);
      b.fuell(18, 0, 37, 20, (x, y) => { const e = ((x + .5 - 36) / 16.4) ** 2 + ((y - 17) / 17) ** 2; return e < 1 && e > .74 ? ton(Y, .86 - (x - 20) / 60 - (e < .8 ? .3 : 0), x, y, .3) : undefined; }); for (const [x, l] of [[21.5, .08], [50.5, -.1]]) { b.ei(x, 20.5, 4.6, 7.4, Y, { n: 0, l }); b.ei(x + (x < 30 ? 2 : -2), 20.5, 2, 5.6, rampe('#1c1420 #38303c'), { n: 0 }); } },
    hand: k => { const b = k.b; b.arm(21, 53, 24, 43, 1.8, 2, fr('d')); b.ei(24.5, 40, 4, 4.4, fr('g'), { n: .24 }); b.re(21, 43, 8, 1, '#282838'); b.ei(21, 54, 3.9, 3.6, k.H, { n: .02 }); b.re(18, 53, 7, 1, k.H[1]); b.re(52, 62, 1, 5, k.H[1]).arm(53, 64, 56, 59, 1.7, 1.5, k.H, { l: -.05 }); } }),
  snatcher: () => grossfigur({ haut: 'gebraeunt', haar: '#20120e #402418 #64402a #90643c', hemd: '#2c1a14 #543424 #80583c #a87c54', hose: '#7c3c18 #b05c20 #dc8438 #f0ac60', schuh: '#1c100c #382014 #5c3820 #845834', auge: '#7c5424', braue: 1, arme: [58, 52],
    hinten: k => { const b = k.b; b.fuell(18, 10, 37, 44, (x, y) => { const d = Math.abs(x + .5 - 36), w = 14 + Math.sin(y * .5) * .8 + (y > 26 ? 1.6 : 0), un = 47 + (h2(x >> 1, 2, 6) - .5) * 8; return d < w && y < un ? ton(k.A, .28 + (h2(x, y >> 2, 4) - .5) * .5 + Math.sin(x * 1.3) * .1, x, y, .4) : undefined; }); },
    mitte: k => { const b = k.b; b.fuell(14, 34, 44, 30, (x, y) => { const c = b.get(x, y); if (c === LEER || !k.T.includes(c)) return; return ton(k.T, .5 - (x - 24) / 70 + (rausch(x / 1.8, y / 4, 5) - .5) * 1, x, y, .4); }); for (let i = 0; i < 9; i++) b.arm(25 + i * 2.8, 61, 24 + i * 3, 66 - (i & 1) * 2, 1.4, .7, k.T, { l: i & 1 ? .15 : -.05 }); b.arm(25, 38, 46, 59, 1.6, 1.6, fr('e'), { n: .05 }); for (const [x, y] of [[29, 42], [35, 48], [41, 54]]) b.re(x, y, 2, 2, '#d8bc80'); b.ei(31, 45, 2.4, 1.6, rampe('#8c4c34 #f4d8a0'), { n: 0 }); }, // Banane im Gurt
    kopf: k => { const b = k.b; b.fuell(20, 1, 33, 40, (x, y) => { const d = x + .5 - 36, a = Math.abs(d), r = (d / 14.4) ** 2 + ((y - 17) / 15.6) ** 2 < 1; return (r && y < 9 + a * .12 - (a < 2 ? 2 : 0)) || (a > 9.8 + (y < 14 ? 1 - y * .02 : 0) && a < 15 + Math.sin(y * .7) * .7 && y > 8 && y < 40 + (h2(x, 1) - .5) * 5) ? ton(k.A, .62 - d * .014 - (y - 6) * .007 + Math.sin(x * 1.2 + y * .16) * .16 + (h2(x, y >> 2, 4) - .5) * .26, x, y, .4) : undefined; });
      b.fuell(23, 22, 27, 28, (x, y) => { const d = Math.abs(x + .5 - 36), un = 47 - d * d * .1 + Math.sin(x * 2.1) * 2, ob = d > 9 ? 21 : d > 4.5 ? 27.5 - (d - 5) * .8 : 27; return d < 12.4 && y > ob && y < un ? ton(k.A, .56 - (x - 24) / 70 - (y - 26) / 90 + Math.sin(x * 1.5 + y * .22) * .2 + (h2(x, y >> 1, 3) - .5) * .2, x, y, .4) : undefined; }); b.re(32, 31, 8, 1, '#5c2420').re(33, 32, 6, 1, '#a85c48'); b.eck([[26, 14], [34, 17], [34, 19], [26, 16]], k.A[0]).eck([[46, 14], [38, 17], [38, 19], [46, 16]], k.A[0]); },
    hand: k => { const b = k.b; b.ei(58, 47, 11, 8.4, HOLZ, { n: .05, w: .1 }); for (const x of [51, 63]) for (let y = 38; y < 56; y++) if (b.get(x, y) !== LEER) b.re(x, y, 2, 1, y < 46 ? '#b4b8c4' : '#5c626e'); b.ei(52, 55, 4, 3.6, k.H, { l: -.08, n: .02 }); b.re(50, 53, 1, 3, k.H[1]).re(53, 53, 1, 3, k.H[1]); } }),
  // Formular 27b: Aktenordner auf Beinen. Neu gezeichnet nach der Figur in der 32er-Fassung.
  akte: () => GROSS.akteKoerper('steh', 1),
  akteKoerper: (p, arme) => {
    const b = M_(84, 92), K = rampe('#4c3820 #6c5430 #947848 #b89c68 #d8c08c #f0e0b4'), W = rampe('#9498b0 #c0c4d4 #e4e8f0 #ffffff'), S = fr('D'), R = fr('R'), n = { n: .04 };
    const f1 = p === 'geh1' ? 5 : 0, f2 = p === 'geh2' ? 5 : 0; b.arm(30, 72, 28, 84 - f1, 4.4, 3.6, K, { ...n, l: -.1 }).arm(52, 72, 55, 84 - f2, 4.4, 3.6, K, { ...n, l: -.2 }); b.ei(25, 87 - f1, 8.4, 4, S).ei(58, 87 - f2, 8.4, 4, S, { l: -.1 }); b.re(17, 90 - f1, 16, 1, S[0]).re(50, 90 - f2, 16, 1, S[0]);
    // Papierstapel oben, jedes Blatt einzeln versetzt
    for (let i = 0; i < 6; i++) { const x = 20 + [3, -1, 5, 1, 4, 0][i], y = 4 + i * 2.4, s = [.6, -.5, .3, -.2, .4, 0][i]; b.eck([[x, y + s * 2], [x + 40, y - s * 2], [x + 41, 30], [x, 30]], W, (X, Y) => .95 - i * .03 - (Y - y < 1.4 ? 0 : .08) - (X > x + 37 ? .25 : 0)); b.re(Math.round(x), Math.round(y + 2), 40, 1, W[i & 1 ? 1 : 2]); if (i < 1) for (const q of [4, 7]) b.re(x + 5, y + q, 24 - q, 1, '#7080a8'); }
    // Deckel hinten, Ordner vorn mit Rücken
    b.eck([[13, 20], [22, 18], [22, 78], [13, 75]], K, (x, y) => .34 + (x - 13) * .02 - (y > 70 ? .1 : 0)); b.ei(17.5, 60, 3, 3, S, { n: 0 }).ei(17.5, 60, 1.6, 1.6, rampe('#08080c #101018'), { n: 0 }); b.re(15, 26, 5, 22, (x, y) => y === 26 ? W[3] : W[2]); for (let i = 0; i < 6; i++) b.re(16, 29 + i * 3, 3, 1 + (i & 1), '#606880');
    b.fuell(22, 18, 44, 61, (x, y) => { if ((x === 65 || x === 22) && (y === 18 || y === 78)) return; const rand = x === 22 || y === 18 ? .25 : x === 65 || y === 78 ? -.3 : x === 64 || y === 77 ? -.15 : 0, fleck = rausch(x / 7, y / 6, 4) > .72 ? -.08 : 0, ecke = x - 22 + (78 - y) < 6 || 65 - x + (y - 18) < 5 ? -.2 : 0; return ton(K, .7 - (x - 22) / 110 - (y - 18) / 190 + rand + fleck + ecke + (h2(x >> 1, y, 5) - .5) * .06, x, y, .4); });
    // Schild
    b.re(29, 22, 31, 14, (x, y) => x === 29 || y === 22 ? W[3] : x === 59 || y === 35 ? W[1] : W[3]).re(30, 23, 29, 3, R[2]);
    b.tx(34, 28, ['.XX..X...X.XXXXX', 'X..X.XX.XX...X..', 'XXXX.X.X.X...X..', 'X..X.X...X...X..', 'X..X.X...X...X..', 'X..X.X...X...X..'].map(z => z.replace(/ /g, '.')), { X: '#20202c' }); b.tx(53, 29, ['X', 'X', 'X', '.', 'X'], { X: '#c02838' });
    // Augen: Lochverstärker mit Pupillen, Brauen aus Büroklammern
    if (p === 'aua') { kreuzauge(b, 34, 46, 1); kreuzauge(b, 53, 46, -1); } else for (const [x, l] of [[34, .05], [53, -.05]]) { b.ei(x, 45, 6.6, 5.6, W, { n: 0, l: .1 + l }).ei(x + (x < 40 ? 1 : -1), 46, 3.2, 3.6, p === 'hol' ? fr('y') : R, { n: 0, l: -.05 }).re(x + (x < 40 ? 0 : -2), 44, 2, 4, DUNKEL).re(x + (x < 40 ? -1 : -3), 43, 2, 2, '#ffffff'); }
    b.eck([[25, 36], [42, 43], [42, 46], [25, 40]], S, .5).eck([[62, 36], [45, 43], [45, 46], [62, 40]], S, .35); b.arm(27, 38, 40, 43, .6, .6, fr('g')).arm(60, 38, 47, 43, .6, .6, fr('g'), { l: -.1 });
    // Maul mit Heftklammerzähnen, daraus hängt das Formular
    b.eck([[26, 55], [61, 55], [58, 71], [29, 71]], hex('#30101c')); b.eck([[31, 66], [56, 66], [54, 71], [33, 71]], R, .35); for (let i = 0; i < 7; i++) { b.eck([[27 + i * 5, 55], [31 + i * 5, 55], [29 + i * 5, 60 - (i & 1)]], hex('#fcf4dc')); b.set(30 + i * 5, 56, hex('#c8bc98')); } for (const i of [0, 5, 6]) b.eck([[29 + i * 4.3, 71], [32.5 + i * 4.3, 71], [31 + i * 4.3, 66]], hex('#e4d8bc'));
    b.eck([[34, 63], [51, 62], [54, 84], [46, 86], [36, 83]], W, (x, y) => .95 - (x - 34) / 70 - (y < 66 ? .3 : 0)); b.re(37, 68, 10, 2, '#303848'); for (const y of [72, 75, 78]) b.re(38, y, y === 78 ? 7 : 12, 1, '#7884a0'); b.eck([[45, 77], [52, 76], [52, 81], [46, 82]], R, .7).re(47, 78, 4, 1, W[3]).re(47, 80, 3, 1, W[3]);
    if (!arme) return b;
    // Arme: links Stempel, rechts Faust
    b.arm(15, 48, 6, 42, 3.6, 3.2, K, n).arm(6, 42, 8, 32, 3.2, 3, K, n); b.arm(8, 27, 8, 18, 2, 2, HOLZ); b.ei(8, 15, 4, 4, HOLZ, { l: .1 }); b.re(2, 28, 13, 5, (x, y) => ton(HOLZ, .8 - (x - 2) / 26 - (y - 28) * .08, x, y, .3)).re(3, 33, 11, 2, '#c02838'); b.ei(8, 26, 4.4, 3.8, K, { ...n, l: .1 });
    b.arm(67, 48, 76, 56, 3.6, 3.2, K, { ...n, l: -.15 }).arm(76, 56, 74, 65, 3.2, 3, K, { ...n, l: -.15 }); b.ei(74, 68, 5, 4.6, K, { ...n, l: -.06 }); for (const x of [71, 74, 77]) b.re(x, 68, 1, 4, K[0]);
    return b.rand(hex(DUNKEL));
  }
};

/* ---------- Gegner in Posen: steh, geh1, geh2, hol (ausholen), schlag, aua, tot ---------- */
const kreuzauge = (b, x, y, r) => { b.arm(x - 5 * r, y - 4, x + 4 * r, y, 1, 1, [0x14101c, 0x14101c]).arm(x + 4 * r, y, x - 5 * r, y + 4, 1, 1, [0x14101c, 0x14101c]); };
function aktePose(p) {
  const K = rampe('#4c3820 #6c5430 #947848 #b89c68 #d8c08c #f0e0b4'), W = rampe('#9498b0 #c0c4d4 #e4e8f0 #ffffff'), S = fr('D'), R = fr('R'), n = { n: .04 };
  if (p === 'tot') { const b = M_(100, 34); for (let i = 0; i < 9; i++) { const x = 6 + h2(i, 1) * 74, y = 20 + h2(i, 2) * 9; b.eck([[x, y], [x + 16, y - 3], [x + 19, y + 2], [x + 3, y + 5]], W, .95 - (i & 1) * .15); b.re(Math.round(x + 5), Math.round(y), 8, 1, '#7080a8'); } b.eck([[22, 26], [30, 12], [78, 12], [84, 26]], K, (x, y) => .62 - (y - 12) / 60); b.eck([[22, 26], [84, 26], [82, 31], [24, 31]], K, .25); b.eck([[42, 15], [66, 15], [68, 22], [41, 22]], W, .95).re(43, 15, 23, 2, R[2]); kreuzauge(b, 50, 23, 1); kreuzauge(b, 62, 23, -1); return b.rand(hex(DUNKEL)); }
  const g = GROSS.akteKoerper(p), b = M_(100, 110); b.setz(g, 10, 18 + (p === 'geh1' || p === 'geh2' ? -1 : p === 'aua' ? 2 : 0));
  const st = (x, y, o = {}) => { b.arm(x, y - 9, x, y - 18, 2, 2, HOLZ); b.ei(x, y - 21, 4.4, 4.4, HOLZ, { l: .1 }); b.re(x - 7, y - 8, 15, 6, (X, Y) => ton(HOLZ, .8 - (X - x + 7) / 28 - (Y - y + 8) * .07, X, Y, .3)).re(x - 6, y - 2, 13, 3, o.glut ? '#f8d048' : '#c02838'); b.ei(x, y - 10, 5, 4, K, { ...n, l: .1 }); };
  if (p === 'hol') { b.arm(25, 66, 13, 54, 3.8, 3.4, K, n).arm(13, 54, 12, 30, 3.4, 3.2, K, n); st(12, 36, { glut: 1 }); }
  else if (p === 'schlag') { b.arm(25, 66, 16, 78, 4, 4, K, n).arm(16, 78, 26, 88, 4.4, 4.8, K, { ...n, l: .08 }); b.ei(29, 90, 6.4, 5.8, K, { ...n, l: .14 }); for (const x of [26, 29, 32]) b.re(x, 91, 1, 4, K[0]); }
  else if (p === 'aua') { b.arm(25, 66, 10, 60, 3.6, 3.2, K, n).arm(10, 60, 4, 46, 3.2, 3, K, n); b.ei(4, 44, 4.4, 4.4, K, n); }
  else { b.arm(25, 66, 16, 60, 3.6, 3.2, K, n).arm(16, 60, 18, 50, 3.2, 3, K, n); st(18, 54); }
  const y2 = p === 'aua' ? 50 : p === 'geh1' ? 82 : 84; b.arm(77, 66, 86, 73, 3.6, 3.2, K, { ...n, l: -.15 }).arm(86, 73, 84, y2, 3.2, 3, K, { ...n, l: -.15 }); b.ei(84, y2 + 3, 5, 4.6, K, { ...n, l: -.06 }); for (const x of [81, 84, 87]) b.re(x, y2 + 3, 1, 4, K[0]);
  return b.rand(hex(DUNKEL));
}
// Spritpreis-Schreier. Das Anzeigefeld (ANZEIGE) bleibt leer, den Preis schreibt das Spiel hinein.
export const ANZEIGE = { x: 32, y: 27, w: 36, h: 14 };
function spritPose(p) {
  const R = fr('R'), D = fr('d'), Y = fr('y'), S = fr('D'), n = { n: .04 };
  if (p === 'tot') { const b = M_(104, 44); b.ei(52, 38, 50, 5, rampe('#1c1828 #30284c #54407c #7c70a0'), { n: .1 }); b.eck([[18, 36], [24, 14], [74, 10], [80, 34]], R, (x, y) => .6 - (x - 18) / 130 + (y < 16 ? .2 : 0)); b.eck([[74, 10], [82, 14], [88, 32], [80, 34]], R, .2); b.eck([[30, 18], [52, 16], [54, 25], [31, 27]], hex('#14141c')); mini(b, 35, 19, '000', '#506858'); kreuzauge(b, 61, 18, 1); kreuzauge(b, 72, 17, -1); b.re(60, 27, 14, 3, '#38101c'); b.ei(12, 34, 8, 6, Y, { n: .02 }); b.arm(84, 30, 96, 36, 2, 2, S).arm(96, 36, 88, 41, 2, 2, S); return b.rand(hex(DUNKEL)); }
  const b = M_(104, 112), k = p === 'geh1' ? -1 : p === 'geh2' ? 1 : 0, o = p === 'aua' ? 3 : 0;
  // Füße, Schlauch hinten
  b.arm(38, 92, 36, 102 - (k < 0 ? 4 : 0), 5, 4.4, S).arm(62, 92, 64, 102 - (k > 0 ? 4 : 0), 5, 4.4, S, { l: -.1 }); b.ei(33, 106 - (k < 0 ? 5 : 0), 10, 4.6, D).ei(67, 106 - (k > 0 ? 5 : 0), 10, 4.6, D, { l: -.12 });
  const hebel = (x, y, r) => { b.re(x - 3, y - 4, 13, 9, (X, Y2) => ton(D, .8 - (Y2 - y + 4) * .07, X, Y2, .3)).re(x + (r > 0 ? 10 : -13), y - 2, 10, 4, D[3]).re(x + (r > 0 ? 19 : -14), y - 1, 3, 2, D[1]); b.arm(x, y + 5, x + 6, y + 9, 1, 1, S); };
  if (p === 'hol') b.arm(74, 40, 92, 34, 2.6, 2.6, S).arm(92, 34, 88, 12, 2.6, 2.4, S);
  else if (p === 'schlag') b.arm(74, 40, 90, 60, 2.6, 2.8, S).arm(90, 60, 72, 84, 2.8, 3.2, S);
  else b.arm(74, 40, 92, 50, 2.6, 2.6, S).arm(92, 50, 88, 76, 2.6, 2.4, S);
  // Körper
  b.fuell(24, 18 + o, 52, 76 - o, (x, y) => { const e = (x === 24 || x === 75) && (y < 20 + o || y > 91); if (e) return; const ka = x < 26 ? .22 : x > 72 ? -.3 : 0, un = y > 88 ? -.24 : 0, br = x > 66 ? -.12 : 0, beule = Math.hypot(x - 66, y - 82) < 5 ? -.14 : 0; return ton(R, .64 - (x - 24) / 170 - (y - 18) / 260 + ka + un + br + beule + (h2(x, y >> 1, 5) - .5) * .05, x, y, .4); }); b.re(24, 88, 52, 2, '#f0e8d8').re(24, 90, 52, 1, '#a8a0a0');
  b.ei(50, 14 + o, 22, 9.5, Y, { n: .02 }); b.eck([[50, 7 + o], [55, 14 + o], [50, 20 + o], [45, 14 + o]], R, .5); b.re(27, 20 + o, 46, 2, D[1]);
  const A = ANZEIGE; b.re(A.x - 3, A.y - 3, A.w + 6, A.h + 6, (x, y) => ton(D, y < A.y ? .8 : .3, x, y, .3)).re(A.x, A.y, A.w, A.h, '#0c1c18');
  // Gesicht
  const wut = p === 'hol' || p === 'schlag'; if (p === 'aua') { kreuzauge(b, 41, 53, 1); kreuzauge(b, 60, 53, -1); } else for (const [x, l] of [[41, 0], [60, -.1]]) { b.ei(x, 54, 6.4, 5.4, fr('w'), { n: 0, l: .15 + l }).ei(x + (x < 50 ? 1 : -1), 55, 3.2, 3.4, wut ? fr('y') : fr('B'), { n: 0 }).re(x + (x < 50 ? 0 : -2), 53, 2, 4, DUNKEL).re(x - 2, 52, 2, 2, '#ffffff'); } b.eck([[32, 44], [48, 51], [48, 54], [32, 48]], R[0]).eck([[69, 44], [53, 51], [53, 54], [69, 48]], R[0]);
  const mh = wut ? 21 : p === 'aua' ? 9 : 13; b.eck([[35, 65], [66, 65], [62, 65 + mh], [39, 65 + mh]], hex('#30101c')); b.ei(50, 63 + mh, 8, 3, fr('p'), { n: 0 }); for (let i = 0; i < 6; i++) b.re(36 + i * 5, 65, 4, 4, i & 1 ? '#fcf4dc' : '#e8dcc0'); if (mh > 9) for (let i = 0; i < 4; i++) b.re(41 + i * 5, 62 + mh, 4, 3, '#dccfb0');
  // linker Arm: Faust, rechts Zapfpistole
  const yl = p === 'aua' ? 38 : wut ? 48 : 74 + k * 2; b.arm(26, 48, 12, 58, 3.4, 3.2, S).arm(12, 58, 12, yl, 3.2, 3, S); b.ei(12, yl + (yl < 58 ? -4 : 4), 5.6, 5.4, R, n);
  if (p === 'hol') hebel(84, 10, -1); else if (p === 'schlag') hebel(62, 88, -1); else hebel(84, 80, 1);
  return b.rand(hex(DUNKEL));
}
function zuckerPose(p) {
  const W1 = fr('w'); if (p === 'tot') { const b = M_(44, 12); for (let i = 0; i < 16; i++) { const x = 3 + h2(i, 4) * 36, y = 5 + h2(i, 5) * 5, r = 1 + h2(i, 6) * 2.6; b.eck([[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], W1, .6 + h2(i, 7) * .4); } b.eck([[18, 4], [30, 2], [30, 9], [18, 10]], fr('y'), .8); return b.rand(hex(DUNKEL)); }
  const b = M_(46, 50), t = { hol: 6, schlag: -4, aua: 3, geh1: -2 }[p] || 0, l = [[7, 19 + t], [23, 13 + t], [39, 19 + t], [39, 35], [23, 42], [7, 35]], mi = [23, 25 + t];
  const f = p === 'geh1' ? [4, 0] : p === 'geh2' ? [0, 4] : p === 'schlag' ? [4, 5] : [0, 0]; b.arm(15, 39, 12, 46 - f[0], 1.8, 1.8, W1).arm(30, 39, 33, 46 - f[1], 1.8, 1.8, W1, { l: -.2 }); b.arm(8, 30, 2, p === 'schlag' ? 22 : p === 'aua' ? 20 : 34, 1.6, 1.6, W1).arm(38, 30, 43, p === 'schlag' ? 20 : p === 'aua' ? 20 : 34, 1.6, 1.6, W1, { l: -.15 });
  b.eck([l[0], l[1], l[2], mi], W1, .98).eck([l[0], mi, l[4], l[5]], W1, .8).eck([mi, l[2], l[3], l[4]], W1, .42); b.fuell(7, 9, 33, 34, (x, y) => b.get(x, y) !== LEER && h2(x, y, 3) > .88 ? hex('#ffffff') : undefined);
  const y = t; if (p === 'aua') { kreuzauge(b, 12, 27 + y, .6); kreuzauge(b, 20, 29 + y, -.6); } else { const c = p === 'hol' ? '#e81830' : '#c03878'; b.auge(10, 24 + y, c, 5, 4).auge(17, 26 + y, c, 5, 4); b.px([[9, 21], [10, 21], [11, 22], [12, 22], [13, 23], [14, 23], [17, 25], [18, 24], [19, 24], [20, 23], [21, 23]].map(([a, c2]) => [a, c2 + y]), DUNKEL); }
  const m = p === 'schlag' ? 8 : 4; b.re(10, 32 + Math.max(0, y >> 1), 11, m - (p === 'hol' ? 1 : 0), '#38101c'); for (let i = 0; i < 4; i++) b.re(10 + i * 3, 32 + Math.max(0, y >> 1), 2, 2, '#fcfcfc');
  b.arm(31, 15 + t, 34, 8 + t, .9, .9, fr('R')); b.eck([[26, 25 + t / 2], [40, 20 + t / 2], [40, 29 + t / 2], [26, 34 + t / 2]], fr('y'), .8); b.tx(30, 24 + (t >> 1), ['X.X', '..X', '.X.', 'X..', 'X.X'], { X: '#a02020' }); return b.rand(hex(DUNKEL));
}
export const POSEN = ['steh', 'geh1', 'geh2', 'hol', 'schlag', 'aua', 'tot'], GEGNERBILD = { akte: aktePose, sprit: spritPose, zucker: zuckerPose };
export const FASS = r => { const b = M_(34, 34); b.ei(17, 17, 15, 15, HOLZ, { n: .06 }); for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) { const u = x - 16.5, v = y - 16.5, d = Math.hypot(u, v), w = u * Math.cos(r) + v * Math.sin(r); if (b.get(x, y) === LEER) continue; if (d > 12.4 && d < 14.6) b.set(x, y, ton(fr('d'), .75 - (u + v) / 50, x, y)); else if (d < 12.4 && Math.abs(((w + 40) % 5) - 2.5) < .5) b.set(x, y, HOLZ[1]); } b.ei(17 + Math.cos(r) * 6, 17 + Math.sin(r) * 6, 2, 2, HOLZ, { l: -.4, n: 0 }); return b.rand(hex(DUNKEL)); };
