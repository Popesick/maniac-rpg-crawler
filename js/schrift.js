// Pixelschrift 5x7 aus maniac-rpg-32 (core.js).
const FONT = {};
(() => {
  const hex = '0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43 007F414141 0204081020 004141417F 0402010204 4040404040 0003070800 2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44 0008364100 0000770000 0041360800 0201020402'.split(' ');
  const put = (c, h) => FONT[c] = h.match(/../g).map(x => parseInt(x, 16));
  hex.forEach((h, i) => put(String.fromCharCode(32 + i), h));
  const x = { 'ä': '2155547940', 'ö': '3845444538', 'ü': '3C4140217C', 'Ä': '7914121479', 'Ö': '3D4242423D', 'Ü': '3D4040403D', 'ß': '7E01495620', 'é': '3854565519', '–': '0808080808', '„': '0007000700', '“': '0007000700', '”': '0007000700', '’': '0008070300',
    '→': '08082A1C08', '←': '081C2A0808', '♥': '0E1F3E1F0E', '►': '7F3E1C0800', '▼': '0C1C3C1C0C', '×': '4428102844', '§': '004A554529', '█': '7F7F7F7F7F', '°': '0006090600', 'µ': 'FC2020103C', '™': '0701070207', '·': '0000180000', '€': '143E555541', '✓': '1020100804' };
  for (const k in x) put(k, x[k]);
})();
const sheets = {};
function glyphs(col) {
  if (sheets[col]) return sheets[col];
  const ks = Object.keys(FONT), c = document.createElement('canvas'); c.width = ks.length * 7; c.height = 9;
  const q = c.getContext('2d'); q.fillStyle = col; const ix = {};
  const n = parseInt(col.slice(1), 16), hell = (n >> 16) + (n >> 8 & 255) * 2 + (n & 255) > 400; // helle Schrift wirft einen Schatten
  for (const [f, d] of hell ? [['#101024', 1], [col, 0]] : [[col, 0]]) { q.fillStyle = f; ks.forEach((k, i) => { ix[k] = i * 7; FONT[k].forEach((v, x) => { for (let y = 0; y < 8; y++) if (v >> y & 1) q.fillRect(i * 7 + x + d, y + d, 1, 1); }); }); }
  return sheets[col] = { c, ix };
}
// q: Zeichenfläche. Liefert die x-Stelle nach dem Text.
export function schreib(q, s, x, y, col = '#ffffff', gr = 1) { const sh = glyphs(col); q.imageSmoothingEnabled = false; for (const ch of String(s)) { if (ch !== ' ') q.drawImage(sh.c, sh.ix[ch] ?? sh.ix['?'], 0, 7, 9, x, y, 7 * gr, 9 * gr); x += 6 * gr; } return x; }
export const breite = (s, gr = 1) => String(s).length * 6 * gr;
