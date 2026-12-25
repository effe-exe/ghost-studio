// Il film segue lo scroll. Tutto dipende da un solo numero: dove sei nella pagina.
const $ = (s, p = document) => p.querySelector(s), clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const storia = $('#storia'), palco = $('.palco'), tela = $('canvas', palco), cx = tela.getContext('2d', { alpha: false });
const scene = [...palco.querySelectorAll('.scena')], testi = scene.map((s) => $('.testo', s)), onoma = $('.onoma'), caffe = $('.caffe'), scorri = $('.scorri');
const calma = matchMedia('(prefers-reduced-motion: reduce)'), largo = matchMedia('(min-aspect-ratio: 1/1)');
const MOSSE = scene.length - 1, PASSO = 1.45;           // schermi di scroll per ogni mossa
const risparmio = navigator.connection?.saveData;
let lato, film, fermi = [], pos = 0, meta = 0, giro = 0, chiave = '', sveglio = false;

// I fotogrammi arrivano a pacchi, una scena per file: [lunghezza indice][indice JSON][immagini]; lunghezza 0 = stesso disegno di prima
class Film {
  constructor(m, lato) { Object.assign(this, m[lato]); this.lato = lato; this.ver = m.versione; this.tipo = m.tipo; this.blob = []; this.pronti = new Map(); this.attesa = new Set(); this.inizio = [0]; for (const n of this.scene) this.inizio.push(this.inizio.at(-1) + n); }
  async carica(da) {
    const ordine = [...this.scene.keys()].sort((a, b) => Math.abs(a - da) - Math.abs(b - da) || b - a);
    for (const i of ordine) { if (this.chiuso) return; try {
      const r = await fetch(`/film/${this.lato}-${i + 1}.bin?v=${this.ver}`); if (!r.ok) throw 0;
      const b = await r.arrayBuffer(), d = new DataView(b), n = d.getUint32(0, true), idx = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
      let o = 4 + n; idx.forEach((l, k) => { const j = this.inizio[i] + k; this.blob[j] = l ? new Blob([new Uint8Array(b, o, l)], { type: this.tipo }) : this.blob[j - 1]; o += l; });
      sveglia(); } catch { /* resta l'immagine ferma */ } }
  }
  // mossa k, avanzamento q: indice del fotogramma
  indice(p) { const k = Math.min(MOSSE - 1, Math.floor(p)); return this.inizio[k] + Math.min(this.scene[k] - 1, Math.floor((p - k) * this.scene[k])); }
  prendi(i) {
    for (let d = 0; d < 10; d++) for (const j of [i + d, i - d]) if (this.blob[j] && !this.pronti.has(j) && !this.attesa.has(j) && this.attesa.size < 6) {
      this.attesa.add(j); createImageBitmap(this.blob[j]).then((b) => { this.attesa.delete(j); if (this.chiuso) return b.close(); this.pronti.set(j, b); sveglia(); }, () => this.attesa.delete(j)); }
    for (const [j, b] of this.pronti) if (Math.abs(j - i) > 16) { b.close(); this.pronti.delete(j); }
    for (let d = 0; d < 9; d++) { const b = this.pronti.get(i - d) ?? this.pronti.get(i + d); if (b) return b; }
  }
  chiudi() { this.chiuso = true; this.pronti.forEach((b) => b.close()); this.pronti.clear(); this.blob = []; }
}
const manifesto = risparmio ? Promise.resolve(null) : fetch('/film/manifest.json').then((r) => r.ok ? r.json() : null).catch(() => null);

async function scegli() {
  lato = largo.matches ? 'o' : 'v'; film?.chiudi(); film = null; chiave = '';
  const mio = lato; fermi = scene.map((_, i) => { const im = new Image(); im.decoding = 'async'; if (i < 2) im.src = `/s/${i}-${mio}.webp`; else setTimeout(() => im.src = `/s/${i}-${mio}.webp`, 300 * i); im.onload = sveglia; return im; });
  const m = await manifesto; if (m && mio === lato && m[mio]) { film = new Film(m, mio); film.carica(Math.min(MOSSE - 1, Math.floor(pos))); }
}
function misura() { const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(palco.clientWidth * d), h = Math.round(palco.clientHeight * d); if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; chiave = ''; } sveglia(); }
function stendi(im, z = 1, a = 1) { const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, s = Math.max(tela.width / iw, tela.height / ih) * z; cx.globalAlpha = a; cx.drawImage(im, (tela.width - iw * s) / 2, (tela.height - ih * s) / 2, iw * s, ih * s); }
function dipingi(p) {
  if (film) { const i = film.indice(p), b = film.prendi(i); if (b) { const c = 'f' + [...film.pronti].find(([, x]) => x === b)[0]; if (c !== chiave) { chiave = c; stendi(b); } return; } }
  const k = Math.min(MOSSE, Math.floor(p)), q = p - k, a = fermi[k], b = fermi[k + 1], c = `s${k}${q.toFixed(3)}${!!a?.naturalWidth}${!!b?.naturalWidth}`;
  if (c === chiave) return; chiave = c;
  if (a?.naturalWidth) stendi(a, 1 + q * q * 1.5); if (b?.naturalWidth && q > .55) stendi(b, 1.35 - .35 * clamp((q - .55) / .45), clamp((q - .55) / .2));
  cx.globalAlpha = 1;
}
// Il testo si legge da fermo: entra vicino alla scena, resta, esce prima della mossa dopo.
function scrivi(u) {
  scene.forEach((s, k) => {
    const d = u - k, v = k === 0 ? 1 - clamp((d - .16) / .1) : k === MOSSE ? clamp((d + .2) / .12) : Math.min(clamp((d + .26) / .1), 1 - clamp((d - .2) / .1));
    s.classList.toggle('ora', v > .01); s.style.opacity = v; s.inert = v < .5; testi[k].style.transform = `translateX(${d < 0 ? (1 - v) * -26 : (1 - v) * 14}px)`;
  });
  const k = Math.floor(u), q = u - k, t = scene[Math.min(MOSSE, k + 1)]?.dataset.suono, v = t ? Math.min(clamp((q - .36) / .08), 1 - clamp((q - .64) / .08)) : 0;
  if (t && onoma.textContent !== t) onoma.textContent = t;
  onoma.style.opacity = v; if (v) { const r = innerWidth * .94 / Math.max(1, onoma.offsetWidth); onoma.style.transform = `translateX(-50%) rotate(${k % 2 ? 5 : -6}deg) scale(${Math.min(1.1, r) * (.72 + .4 * clamp((q - .36) / .3))})`; }
  caffe.setAttribute('y', 78 - 78 * clamp(u / MOSSE)); scorri.style.opacity = 1 - clamp(u / .1);
}
function passo() {
  giro = 0; const r = storia.getBoundingClientRect(), corsa = r.height - innerHeight; if (r.bottom < -50) return;
  const u = clamp(-r.top / corsa) * MOSSE;
  // il film rallenta attorno a ogni scena, così il testo e l'immagine si posano insieme
  const k = Math.min(MOSSE - 1, Math.floor(u)), q = u - k; meta = k + q - Math.sin(q * 2 * Math.PI) * .1;
  pos += (meta - pos) * (Math.abs(meta - pos) > 1.5 ? 1 : .2); if (Math.abs(meta - pos) < .0015) pos = meta;
  scrivi(u); dipingi(pos); dispatchEvent(new CustomEvent('scena', { detail: { u } })); if (pos !== meta) sveglia();
}
function sveglia() { if (sveglio && !giro) giro = requestAnimationFrame(passo); }
function avvia() {
  const vivo = !calma.matches; document.documentElement.classList.toggle('viva', vivo); sveglio = vivo; storia.style.setProperty('--schermi', MOSSE * PASSO + 1);
  if (vivo) { scegli(); misura(); } else { film?.chiudi(); film = null; scene.forEach((s, k) => { s.inert = false; s.style.opacity = ''; testi[k].style.transform = ''; }); }
}
addEventListener('scroll', sveglia, { passive: true }); addEventListener('pageshow', sveglia); new ResizeObserver(misura).observe(palco);
largo.addEventListener('change', () => sveglio && scegli()); calma.addEventListener('change', avvia);
// per filmare la pagina: porta la storia a un punto esatto e dice quando è disegnato
window.storiaA = async (u) => { const r = storia.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * u / MOSSE, behavior: 'instant' }); for (let i = 0; i < 200; i++) { passo(); pos = meta; if (!film || film.pronti.has(film.indice(pos))) { chiave = ''; dipingi(pos); return true; } await new Promise((r) => setTimeout(r, 15)); } return false; };
avvia();
