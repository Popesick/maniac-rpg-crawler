// Malwerkzeug aus maniac-rpg-32 (pixel.js, monster.js, mods.js, baukasten.js, forum3d.js), hier als Modul. Licht kommt überall von links oben.
const LEER = -1;
const hex = s => { const n = parseInt(s.slice(1), 16); return q15(n >> 16, n >> 8 & 255, n & 255); };
const q15 = (r, g, b) => { const f = v => { v = Math.max(0, Math.min(31, Math.round(v / 255 * 31))); return v << 3 | v >> 2; }; return f(r) << 16 | f(g) << 8 | f(b); };
const rampe = s => s.split(' ').map(hex);
const mal = (c, r, g = r, b = r) => q15((c >> 16) * r, (c >> 8 & 255) * g, (c & 255) * b);
const misch = (a, b, t) => q15((a >> 16) * (1 - t) + (b >> 16) * t, (a >> 8 & 255) * (1 - t) + (b >> 8 & 255) * t, (a & 255) * (1 - t) + (b & 255) * t);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
// Helligkeit 0..1 -> Farbe aus der Rampe (dunkel nach hell)
const ton = (r, v, x, y, d = .5) => { const i = v * (r.length - 1) + ((BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16 - .5) * d; return r[Math.max(0, Math.min(r.length - 1, Math.round(i)))]; };
const zufall = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const h2 = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const rausch = (x, y, s = 0) => { const X = Math.floor(x), Y = Math.floor(y), k = t => t * t * (3 - 2 * t), f = k(x - X), g = k(y - Y); return (h2(X, Y, s) * (1 - f) + h2(X + 1, Y, s) * f) * (1 - g) + (h2(X, Y + 1, s) * (1 - f) + h2(X + 1, Y + 1, s) * f) * g; };
class Bild {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Int32Array(w * h).fill(LEER); }
  set(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : LEER; }
  // fn(x, y) liefert Farbe oder undefined (Pixel bleibt)
  fuell(x0, y0, w, h, fn) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const c = fn(x, y); if (c !== undefined) this.set(x, y, c); } return this; }
  rand(c) { const o = this.d.slice(), g = (x, y) => x >= 0 && y >= 0 && x < this.w && y < this.h && o[y * this.w + x] !== LEER; for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!g(x, y) && (g(x - 1, y) || g(x + 1, y) || g(x, y - 1) || g(x, y + 1))) this.set(x, y, c); return this; }
  setz(b, X, Y) { for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const c = b.d[y * b.w + x]; if (c !== LEER) this.set(X + x, Y + y, c); } return this; }
  schatten(cx, cy, rx, ry, t = .62) { return this.fuell(Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(rx * 2) + 1, Math.ceil(ry * 2) + 1, (x, y) => { const c = this.get(x, y); if (c !== LEER && ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) return mal(c, t * .94, t, t * 1.16); }); }
  leinwand() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; const q = c.getContext('2d'), i = q.createImageData(this.w, this.h); this.d.forEach((v, k) => { if (v === LEER) return; i.data[k * 4] = v >> 16; i.data[k * 4 + 1] = v >> 8 & 255; i.data[k * 4 + 2] = v & 255; i.data[k * 4 + 3] = 255; }); q.putImageData(i, 0, 0); return c; }
}
// Sprite aus Textzeilen
function raster(zeilen, pal) { const b = new Bild(zeilen[0].length, zeilen.length); zeilen.forEach((z, y) => { if (z.length !== b.w) console.error('Zeile ' + y + ' ist ' + z.length + ' breit statt ' + b.w); [...z].forEach((c, x) => { if (c === '.') return; if (!pal[c]) console.error('Farbe fehlt: ' + c); else b.set(x, y, hex(pal[c])); }); }); return b; }
const HAUT = { l: '#ffe6c8', s: '#f4c494', S: '#d8946a', t: '#a85c40' };
const FARBE = {
  hell: '#a85c40 #d8946a #f4c494 #ffe6c8', gebraeunt: '#8c4c34 #c08058 #e4ac7c #f8d0a4', dunkel: '#5c3024 #8c5038 #b87450 #dca078',
  braun: '#2c1812 #54301c #84542c #b88048', dunkelbraun: '#20120e #402418 #64402a #90643c', schwarz: '#0c0a14 #20202e #3a3a4e #62627c', rot: '#6c2414 #a84420 #dc7430 #f8ac5c', grau: '#44424c #74727c #a8a4ac #dcd8dc', blond: '#7c5420 #b88830 #e8c050 #fcec98'
};
const R4 = s => rampe(FARBE[s] || s);
const HOLZ = rampe('#2c1a1a #4c2e24 #704830 #98683c #c49458 #e4c088');
const FR = { k: '#0c0c14 #1c1c28 #303040 #4c4c60', d: '#20222c #3c404c #5c626e #868c94 #b4b8bc', g: '#40444c #6c727c #9ca2a8 #c8ccd0 #f0f4f4', w: '#7c809c #a8acc4 #d0d4e0 #eceff4 #ffffff', R: '#48101c #801c28 #c0383c #e8685c #fcaa94', r: '#34101c #581c24 #8c2c34 #bc4c48 #e08074', O: '#50200c #8c3c10 #d06c1c #f49c3c #fcd080', o: '#40200c #6c3c18 #a06428 #cc9044 #ecc07c', y: '#5c3c0c #a07018 #dcac30 #f8dc64 #fffcc0', N: '#14381c #24602c #40903c #74bc50 #b8e480', n: '#10281c #1c4428 #306438 #50884c #80b06c', l: '#24380c #44601c #70903c #a0bc58 #d0e08c', C: '#0c3c4c #18687c #34a0b0 #74d0d4 #c8f8f4', c: '#0c2838 #184858 #2c7080 #509ca4 #8cc8c8', B: '#141c54 #243c94 #3c6cd0 #70a4f0 #b8dcfc', b: '#10143c #1c2468 #30429c #5068c4 #8c9ce4', M: '#48104c #802480 #bc48b0 #e480d0 #fcc4f0', v: '#241040 #44246c #6c449c #9870c8 #c8a8ec', p: '#5c2440 #a04c70 #dc88a4 #f8bccc #fce8ec', e: '#1c100c #382014 #5c3820 #845834 #b08454', t: '#4c3820 #7c6038 #b09058 #d8bc80 #f4e4b4', S: '#7c4434 #b87454 #e4a87c #f8d0a4 #ffecd0', D: '#14141c #282a38 #40444e #60646e #8c9096' };
const fr = k => rampe(FR[k]);
// Malhilfe: Kugeln, Glieder und Flächen mit Licht von links oben
class Maler extends Bild {
  // Ellipse, w = Drehung, o: { n: Fellrauschen, l: heller/dunkler, m(u, v): Maske, z: Zusatzhelligkeit }
  ei(cx, cy, rx, ry, R, o = {}) { const q = Math.max(rx, ry) + 1, c = Math.cos(o.w || 0), s = Math.sin(o.w || 0), n = o.n ?? .1; return this.fuell(Math.floor(cx - q), Math.floor(cy - q), Math.ceil(q * 2) + 1, Math.ceil(q * 2) + 1, (x, y) => { const X = x + .5 - cx, Y = y + .5 - cy, u = (X * c + Y * s) / rx, v = (Y * c - X * s) / ry, e = u * u + v * v; if (e > 1 + (o.zott ? (h2(x, y >> 1, 9) - .5) * .3 : 0) || (o.m && !o.m(u, v))) return; const gu = X / rx, gv = Y / ry; return ton(R, .6 + (o.l || 0) - gu * .26 - gv * .32 - (e > .72 ? .14 * (gu + gv > -.2 ? 1.4 : -.3) : 0) + (h2(x >> (o.g || 0), y, 7) - .5) * n * 2, x, y, .4); }); }
  // Glied von a nach b mit Halbmesser r0..r1
  arm(x0, y0, x1, y1, r0, r1, R, o = {}) { const q = Math.max(r0, r1) + 1, L = Math.hypot(x1 - x0, y1 - y0) || 1, dx = (x1 - x0) / L, dy = (y1 - y0) / L; return this.fuell(Math.floor(Math.min(x0, x1) - q), Math.floor(Math.min(y0, y1) - q), Math.ceil(Math.abs(x1 - x0) + q * 2) + 1, Math.ceil(Math.abs(y1 - y0) + q * 2) + 1, (x, y) => { const X = x + .5 - x0, Y = y + .5 - y0, t = Math.max(0, Math.min(L, X * dx + Y * dy)), r = r0 + (r1 - r0) * t / L, a = (X - dx * t) / r, b = (Y - dy * t) / r, e = a * a + b * b; if (e > 1 + (o.zott ? (h2(x, y >> 1, 9) - .5) * .34 : 0)) return; return ton(R, .58 + (o.l || 0) - a * .3 - b * .26 - (e > .7 && a + b > 0 ? .16 : 0) + (h2(x, y, 7) - .5) * (o.n ?? .1) * 2, x, y, .4); }); }
  // Vieleck (Punktliste) mit fn(x, y) oder Rampe
  eck(p, R, l = .55) { const X = p.map(q => q[0]), Y = p.map(q => q[1]), x0 = Math.floor(Math.min(...X)), y0 = Math.floor(Math.min(...Y)); return this.fuell(x0, y0, Math.ceil(Math.max(...X)) - x0 + 1, Math.ceil(Math.max(...Y)) - y0 + 1, (x, y) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y + .5) !== (p[j][1] > y + .5) && x + .5 < (p[j][0] - p[i][0]) * (y + .5 - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d; if (d) return typeof R === 'function' ? R(x, y) : typeof R === 'number' ? R : ton(R, typeof l === 'function' ? l(x, y) : l + (h2(x, y, 7) - .5) * .12, x, y, .4); }); }
  re(x, y, w, h, c) { const f = typeof c === 'function' ? c : typeof c === 'string' ? (k => () => k)(hex(c)) : () => c; return this.fuell(x, y, w, h, f); }
  px(l, c) { const f = typeof c === 'string' ? hex(c) : c; for (const [x, y] of l) this.set(x, y, f); return this; }
  // Zeichen aus Textzeilen
  tx(X, Y, z, pal) { z.forEach((q, j) => [...q].forEach((c, i) => { if (pal[c] !== undefined) this.set(X + i, Y + j, typeof pal[c] === 'string' ? hex(pal[c]) : pal[c]); })); return this; }
  // rechte Hälfte = Spiegelung der linken, dabei etwas dunkler
  spiegel(f = .88) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w >> 1; x++) { const c = this.get(x, y); this.set(this.w - 1 - x, y, c === LEER ? LEER : mal(c, f, f, Math.min(1, f + .04))); } return this; }
  auge(x, y, c = '#e83030', w = 3, h = 3) { this.re(x, y, w, h, '#fcfcf4'); this.re(x + (w > 2 ? 1 : 0), y + 1, w > 2 ? 2 : 1, h - 1, c); this.set(x + (w > 2 ? 1 : 0), y + 1, hex('#14101c')); return this; }
}
const DUNKEL = '#14101c', M_ = (w, h) => new Maler(w, h);
const ZIFF = { A: '.X.X.XXXXX.XX.X', D: 'XX.X.XX.XX.XXX.', E: 'XXXX..XX.X..XXX', G: '.XXX..X.XX.X.XX', I: 'XXX.X..X..X.XXX', L: 'X..X..X..X..XXX', M: 'X.XXXXXXXX.XX.X', N: 'XX.X.XX.XX.XX.X', O: 'XXXX.XX.XX.XXXX', R: 'XX.X.XXX.X.XX.X', S: '.XXX...X...XXX.', T: 'XXX.X..X..X..X.', U: 'X.XX.XX.XX.XXXX', Z: 'XXX..X.X.X..XXX', '+': '....X.XXX.X....', '%': 'X.X..X.X.X..X.X', 5: 'XXXX..XX...XXX.', 0: 'XXXX.XX.XX.XXXX', '!': '.X..X..X.....X.' };
const mini = (b, x, y, s, c, g = 1) => { for (const z of s) { if (z !== ' ') [...ZIFF[z]].forEach((p, i) => { if (p === 'X') b.re(x + i % 3 * g, y + (i / 3 | 0) * g, g, g, c); }); x += (z === ' ' ? 2 : 4) * g; } return b; };
const mund = (b, x, y, w, h, z = 4) => { b.re(x, y, w, h, '#38101c'); for (let i = 1; i < w - 1; i += z) b.re(x + i, y, z - 1, 2, '#fcf8ec'); for (let i = 2; i < w - 2; i += z) b.re(x + i, y + h - 2, z - 1, 2, '#e4dcc8'); };
const grimm = (b, x, y, c = DUNKEL, w = 6) => { for (let i = 0; i < w; i++) b.re(x + i, y + (i >> 1), 1, 2, c).re(x + w * 2 + 3 - i, y + (i >> 1), 1, 2, c); };
const kasten = (b, x, y, w, h, R, l = .7) => b.re(x, y, w, h, (X, Y) => ton(R, l - (X - x) / w * .24 - (Y - y) / h * .18 + (X === x || Y === y ? .2 : 0) - (X === x + w - 1 || Y === y + h - 1 ? .28 : 0), X, Y, .35));
function grossfigur(s) {
  const b = M_(72, 88), R = k => rampe(FARBE[s[k]] || s[k]), H = R('haut'), A = R('haar'), T1 = R('hemd'), P = R('hose'), Q = R('schuh'), M = 36, k = { b, H, A, T: T1, P, M };
  if (s.hinten) s.hinten(k);
  b.arm(31, 58, 29, 79, 6, 4.6, P).arm(41, 58, 43, 79, 6, 4.6, P, { l: -.12 }); b.ei(27, 82.5, 7, 3.6, Q, { n: .03 }).ei(45, 82.5, 7, 3.6, Q, { n: .03, l: -.12 }); b.re(21, 85, 13, 1, Q[0]).re(39, 85, 13, 1, Q[0]);
  b.eck([[23, 36], [49, 36], [48, 62], [24, 62]], T1, (x, y) => .66 - (x - 23) / 62 - Math.max(0, y - 56) * .03 - (Math.abs(x - 25 - (y - 36) * .1) < 1 && y > 44 ? .14 : 0)); b.ei(24, 40, 6.4, 6, T1, { n: .03 }).ei(48, 40, 6.4, 6, T1, { n: .03, l: -.14 });
  if (s.jacke) s.jacke(k);
  const arm = (x, X, Y, l, U = T1) => { b.arm(x, 41, X, 51, 5.2, 4.6, U, { l, n: .04 }).arm(X, 51, X + (x < M ? 3 : -2), Y, 4.4, 3.8, U, { l, n: .04 }); b.ei(X + (x < M ? 4 : -3), Y + 4, 3.8, 3.8, H, { l, n: .02 }); }; k.arm = arm; const [y1, y2] = s.arme || [61, 61]; if (s.kurz) { arm(22, 17, y1, 0, H); arm(50, 55, y2, -.12, H); b.arm(23, 40, 19, 47, 6, 5.4, T1, { n: .03 }).arm(49, 40, 53, 47, 6, 5.4, T1, { n: .03, l: -.12 }); } else { arm(22, 17, y1, 0); arm(50, 55, y2, -.12); }
  b.re(32, 30, 9, 7, (x, y) => ton(H, .5 - (y < 34 ? .3 : 0) - (x - 32) / 40, x, y, .3));
  if (s.mitte) s.mitte(k);
  // Kopf
  b.ei(24, 21, 2.6, 4, H, { n: 0 }).ei(48, 21, 2.6, 4, H, { n: 0, l: -.2 }); b.fuell(23, 5, 27, 30, (x, y) => { const u = (x + .5 - M) / 12.2, v = (y + .5 - 18) / (y < 18 ? 13 : 15), e = Math.abs(u) ** (y > 18 ? 2 + (y - 18) * .02 : 2.2) + Math.abs(v) ** 2.2; return e > 1 ? undefined : ton(H, .76 - u * .2 - Math.max(0, v) * .22 - (e > .8 && u > 0 ? .16 : 0), x, y, .35); });
  b.re(27, 25, 4, 2, misch(H[2], hex('#e07868'), .22)).re(41, 25, 4, 2, misch(H[1], hex('#c86058'), .22));
  for (const [x, d] of [[28, 0], [38, 1]]) { b.re(x, 18, 6, 4, '#fcfaf4').re(x, 17, 6, 1, H[0]).re(x + 2, 18, 3, 4, s.auge).re(x + 3, 19, 2, 2, DUNKEL).re(x + 2, 18, 1, 1, '#ffffff'); b.set(x, 21, H[1]); b.set(x + 5, 21, H[1]); b.re(x + 1, 22, 4, 1, H[1]); if (s.braue) b.eck(d ? [[x - 1, 15.5], [x + 6, 13.5], [x + 7, 15], [x, 17]] : [[x - 1, 13.5], [x + 6, 15.5], [x + 5, 17], [x - 2, 15]], A, .3); }
  b.re(35, 20, 2, 5, H[3]).re(37, 21, 1, 5, H[1]).re(34, 25, 4, 1, H[1]).re(35, 25, 1, 1, H[3]); b.re(32, 29, 8, 1, '#803830').re(33, 30, 6, 1, H[1]); if (s.grinst) b.re(33, 29, 6, 1, '#fcf8f0').re(32, 28, 1, 1, '#803830').re(39, 28, 1, 1, '#803830');
  if (s.kopf) s.kopf(k); if (s.hand) s.hand(k); return b.rand(hex(DUNKEL));
}
const straehnen = (k, fn, l = 0) => k.b.fuell(17, 0, 39, 46, (x, y) => fn(x + .5 - k.M, y) ? ton(k.A, .56 + l - (x - k.M) * .012 - y * .008 + Math.sin(x * 1.1 + y * .35) * .14 + (h2(x, y >> 2, 4) - .5) * .2, x, y, .4) : undefined);
const glaeser = (b, c, gl, h = 6) => { const R = hex(c); for (const x of [26, 37]) b.fuell(x, 16, 9, h + 1, (X, Y) => { const ra = X === x || X === x + 8 || Y === 16 || Y === 16 + h; if (ra) return (X === x || X === x + 8) && (Y === 16 || Y === 16 + h) ? undefined : Y === 16 ? mal(R, 1.25) : R; if (gl && X - x + Y - 16 < 4) { const c0 = b.get(X, Y); return misch(c0, hex(gl), .5); } }); b.re(35, 18, 2, 1, R).re(23, 18, 3, 1, R).re(46, 18, 3, 1, R); };
const revers = (k, D) => { const b = k.b; b.eck([[30, 35], [42, 35], [36, 54]], rampe('#9c98b0 #d0ccdc #f4f0f4 #ffffff'), .75); b.eck([[29, 34], [32, 34], [36, 53], [33, 55], [27, 42]], D, .85).eck([[43, 34], [40, 34], [36, 53], [38, 55], [45, 42]], D, .6); b.re(36, 55, 1, 9, D[0]); for (const y of [56, 60]) b.re(34, y, 1, 1, D[3]); };
const marke32 = (b, x, y) => b.eck([[x, y], [x + 6, y], [x + 6, y + 4], [x + 3, y + 7], [x, y + 4]], fr('y'), (X, Y) => .85 - (Y - y) * .08).re(x + 2, y + 2, 2, 2, '#fffce0');
const buch = (b, x, y, w, h, F, z) => { b.re(x, y, w, h, (X, Y) => X > x + w - 3 && Y > y && Y < y + h - 1 ? hex((Y & 1) ? '#f8f4e8' : '#c8c0b0') : X < x + 2 ? F[0] : ton(F, .72 - (Y - y) / h * .3, X, Y, .3)); if (z) b.tx(x + ((w - z[0].length) >> 1), y + 3, z, { X: '#fcdc70' }); };
const PARAGRAF = ['.XX.', 'X..X', 'X...', '.XX.', 'X..X', 'X..X', '.XX.', '...X', 'X..X', '.XX.'];
export { LEER, hex, q15, rampe, mal, misch, ton, zufall, h2, rausch, Bild, raster, FARBE, HOLZ, FR, fr, Maler, DUNKEL, M_, mini, mund, grimm, kasten, grossfigur, straehnen, glaeser, revers, marke32, buch };
