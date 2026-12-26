// Anzeige über dem Bild: Porträtleiste, Fadenkreuz, Sprechblasen, Treffermeldungen. Eine kleine Zeichenfläche (270 Zeilen), die grob vergrößert wird.
import { gesicht } from './portraits.js'; import { schreib, breite } from './schrift.js'; import { LEUTE, REGEL } from './werte.js';
const Z = 270, umbruch = (s, n) => { const o = []; let l = ''; for (const w of s.split(' ')) { if (l && (l + ' ' + w).length > n) { o.push(l); l = w; } else l = l ? l + ' ' + w : w; } o.push(l); return o; };
export class Anzeige {
  constructor(cv) { this.c = cv; this.q = cv.getContext('2d'); this.P = {}; for (const id in LEUTE) { this.P[id] = {}; for (const z of ['ruhig', 'spricht', 'blinzelt', 'getroffen', 'matt', 'ko']) this.P[id][z] = gesicht(id, z).leinwand(); } this.t = 0; this.rede = null; this.hin = null; this.mark = 0; this.pfeile = []; this.stempel = 0; this.gross = null; this.wT = 0; this.heil = 0; this.uhr = 0; this.masse(); }
  leer() { this.rede = this.hin = this.gross = null; this.pfeile = []; this.stempel = this.mark = this.heil = 0; }
  masse() { this.b = Math.round(Z * innerWidth / innerHeight); this.c.width = this.b; this.c.height = Z; this.uhr = 0; }
  sag(i, s) { this.rede = { i, z: umbruch(s, 26), t: 2.6 }; }
  hinweis(s) { this.hin = { s, t: 1.8 }; }
  markier(tot) { this.mark = tot ? .3 : .14; this.markTot = tot; }
  autsch(w, n) { this.pfeile.push({ w, t: .9, n }); if (this.pfeile.length > 4) this.pfeile.shift(); }
  abgelehnt() { this.stempel = 1.1; this.sx = Math.random() * 60 - 30; }
  schildab() { this.schildT = .25; }
  gewechselt() { this.wT = .5; } geheilt() { this.heil = .6; }
  titel(a, b, t = 2.4) { this.gross = { a, b, t }; }
  mal(dt, K, info) {
    this.t += dt; this.uhr -= dt; for (const k of ['mark', 'stempel', 'wT', 'heil', 'schildT']) this[k] = Math.max(0, (this[k] || 0) - dt); for (const k of ['rede', 'hin', 'gross']) if (this[k] && (this[k].t -= dt) <= 0) this[k] = null; this.pfeile = this.pfeile.filter(p => (p.t -= dt) > 0); if (this.uhr > 0) return; this.uhr = 1 / 31;
    const q = this.q, B = this.b, re = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(x | 0, y | 0, Math.ceil(w), Math.ceil(h)); }, M = B >> 1; q.clearRect(0, 0, B, Z);
    // Rot am Rand, gerastert
    const rot = this.pfeile.length ? Math.max(...this.pfeile.map(p => p.t)) : 0, matt = !K.wer.ko && K.wer.hp / K.wer.max < .3; if (rot > .4 || matt) { const n = rot > .4 ? 12 * (rot - .3) : 3 + Math.sin(this.t * 6) * 2; q.fillStyle = 'rgba(200,24,32,.8)'; for (let y = 0; y < Z; y += 4) for (let i = 0; i < n; i++) { const o = ((y >> 2) + i & 1) * 2; q.fillRect(i * 4 + o, y, 2, 2); q.fillRect(B - 2 - i * 4 - o, y, 2, 2); } }
    if (K.schild > 0) { const n = K.schild < .6 && (this.t * 10 | 0) & 1 ? 0 : 1; if (n) { q.strokeStyle = this.schildT > 0 ? '#ffffff' : '#f8d040'; q.lineWidth = this.schildT > 0 ? 5 : 2; q.strokeRect(5, 5, B - 10, Z - 10); } }
    // Fadenkreuz
    const my = Z >> 1; for (const [x, y, w, h] of [[-6, 0, 4, 1], [3, 0, 4, 1], [0, -6, 1, 4], [0, 3, 1, 4]]) { re(M + x + 1, my + y + 1, w, h, '#14101c'); re(M + x, my + y, w, h, '#f8f4ec'); } if (this.mark > 0) { q.fillStyle = this.markTot ? '#f04838' : '#f8d040'; for (let i = 4; i < (this.markTot ? 10 : 8); i++) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) q.fillRect(M + a * i, my + b * i, this.markTot ? 2 : 1, this.markTot ? 2 : 1); }
    for (const p of this.pfeile) { const x = M - Math.sin(p.w) * 58, y = my - Math.cos(p.w) * 58; q.save(); q.translate(x | 0, y | 0); q.rotate(-p.w); re(-15, -4, 30, 8, '#14101c'); re(-13, -2, 26, 4, p.t > .5 ? '#f85040' : '#a02830'); q.restore(); }
    // Porträtleiste
    K.gruppe.forEach((p, i) => { const an = i === K.aktiv, x = 8 + i * 54, y = Z - 66 - (an ? 4 : 0), ruettel = p.aua > .3 && an ? Math.round(Math.sin(this.t * 60) * 2) : 0, r = this.rede?.i === i, z = p.ko ? 'ko' : p.aua > .15 ? 'getroffen' : r && (this.t * 9 | 0) & 1 ? 'spricht' : p.hp / p.max < .3 ? 'matt' : (this.t + i * 1.7) % 4 < .12 ? 'blinzelt' : 'ruhig';
      re(x - 2 + ruettel, y - 2, 52, 66, '#14101c'); re(x - 1 + ruettel, y - 1, 50, 64, an ? (this.wT > .25 ? '#ffffff' : '#f8d040') : '#5c5468'); re(x + ruettel, y, 48, 62, '#241c28'); q.drawImage(this.P[p.id][z], x + ruettel, y); if (!an && !p.ko) { q.fillStyle = 'rgba(20,16,28,.42)'; q.fillRect(x, y, 48, 48); }
      re(x + 1 + ruettel, y + 1, 9, 10, '#14101c'); schreib(q, i + 1, x + 3 + ruettel, y + 2, an ? '#f8d040' : '#c8c4d0'); const h = p.hp / p.max; re(x + 1 + ruettel, y + 49, 46, 6, '#14101c'); re(x + 2 + ruettel, y + 50, 44 * h, 4, h < .3 ? '#e83830' : h < .6 ? '#e8b030' : '#58b048'); re(x + 2 + ruettel, y + 50, 44 * h, 1, 'rgba(255,255,255,.4)'); if (this.heil > 0 && !p.ko) re(x + 2, y + 50, 44, 4, '#f8c0e8'); re(x + 1 + ruettel, y + 56, 46, 5, '#14101c'); re(x + 2 + ruettel, y + 57, 44 * p.bb / p.bbMax, 3, '#38a8d0'); const kx = x + 2 + 44 * p.kosten / p.bbMax; re(kx + ruettel, y + 56, 1, 5, '#e8f8fc');
      // Einwechselaktion: Abklingzeit als Schraffur im Porträt, sonst Blitz
      if (!p.ko && !an) { if (p.rein > 0) { const n = Math.ceil(p.rein); re(x + 34, y + 38, 13, 9, '#14101c'); schreib(q, n, x + 38, y + 39, '#a8a4b8'); } else { re(x + 38, y + 37, 9, 10, '#14101c'); for (const [a, b, w] of [[4, 1, 3], [3, 2, 3], [2, 3, 3], [2, 4, 5], [4, 5, 3], [3, 6, 3], [3, 7, 1]]) re(x + 38 + a, y + 37 + b, w, 1, '#f8d040'); } } if (p.ko) { re(x + 3, y + 19, 42, 11, '#14101c'); schreib(q, 'OFFLINE', x + 4, y + 21, '#f05040'); } });
    // Werte des Aktiven rechts unten
    const w = K.wer, rx = B - 8; const rt = (s, y, c, g = 1) => schreib(q, s, rx - breite(s, g), y, c, g); rt(w.n, Z - 50, '#f8f4ec'); rt(Math.ceil(w.hp) + ' Nerven', Z - 39, w.hp / w.max < .3 ? '#f05040' : '#90d870'); rt((w.bb | 0) + ' BB', Z - 28, w.bb < w.kosten ? '#8090a0' : '#78d0f0'); rt(w.kurz + ' (' + w.kosten + ')', Z - 14, w.bb < w.kosten ? '#808090' : '#f8d040');
    // Oben: Welle und Restzahl
    if (info.kopf) { schreib(q, info.kopf, 8, 8, '#f8f4ec'); schreib(q, info.rest, 8, 19, '#c8c4b0'); } if (info.fps) rt(info.fps, 8, '#78f898');
    // Sprechblase
    if (this.rede) { const { i, z } = this.rede, bw = Math.max(...z.map(l => breite(l))) + 10, bh = z.length * 10 + 7, x = 8 + i * 54, y = Z - 80 - bh; re(x + 1, y - 1, bw - 2, bh + 2, '#14101c'); re(x - 1, y + 1, bw + 2, bh - 2, '#14101c'); re(x + 1, y + 1, bw - 2, bh - 2, '#f8f4ec'); re(x + 12, y + bh, 7, 4, '#14101c'); re(x + 14, y + bh - 1, 4, 3, '#f8f4ec'); z.forEach((l, n) => schreib(q, l, x + 5, y + 4 + n * 10, '#241c38')); }
    if (this.hin) schreib(q, this.hin.s, M - (breite(this.hin.s) >> 1), my + 26, '#f8f4ec');
    if (this.stempel > 0) { const g = this.stempel > 1 ? 3 : 2, s = 'ABGELEHNT', bw = breite(s, g) + 10; q.save(); q.translate(M + this.sx | 0, my - 46); q.rotate(-.12); q.globalAlpha = Math.min(1, this.stempel * 1.6); q.fillStyle = '#f8f2de'; q.fillRect(-bw / 2 | 0, -5, bw, 9 * g + 6); q.strokeStyle = '#d02838'; q.lineWidth = 2; q.strokeRect(-bw / 2 | 0, -5, bw, 9 * g + 6); schreib(q, s, -bw / 2 + 6 | 0, 0, '#d02838', g); q.restore(); }
    if (this.gross) { const { a, b, t } = this.gross, g = 2; re(M - breite(a, g) / 2 - 10, 48, breite(a, g) + 20, b ? 40 : 26, 'rgba(20,16,28,.82)'); schreib(q, a, M - breite(a, g) / 2 | 0, 54, '#f8d040', g); if (b) schreib(q, b, M - breite(b) / 2 | 0, 74, '#f8f4ec'); } }
}
