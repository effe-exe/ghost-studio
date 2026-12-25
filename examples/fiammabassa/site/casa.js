const $ = (s, p = document) => p.querySelector(s);
// ---- le mosse
const T = '<path class="c" d="M12 24h32l-4 20H16Z"/><path d="M8 20h40l-6 28H14ZM46 24c12-2 11 16-2 15"/>';
const MOSSE = [
  { n: 'Taglio Nero', d: 'Moka liscia, tostatura scura. Senza zucchero capisci subito chi ha vinto.', p: '1,40 €', s: [.95, .4, .1], i: T },
  { n: 'Nuvola Bassa', d: 'Moka e latte montato a mano, che si posa piano. Per chi combatte appena sveglio.', p: '2,20 €', s: [.5, .55, .7], i: T + '<path d="M10 20c2-10 12-10 14-5 4-8 18-4 16 5"/>' },
  { n: 'Cielo Freddo', d: 'Moka lasciata raffreddare e agitata col ghiaccio. Colpisce in ritardo.', p: '3,00 €', s: [.75, .95, .35], i: '<path class="c" d="M17 22h22l-3 26H20Z"/><path d="M14 10h28l-5 42H19ZM22 26h8v8h-8ZM31 34l6 5-5 5-5-5"/>' },
  { n: 'Doppio Cacao', d: 'Moka, cacao amaro e una punta di crema. Colpo gentile, effetto lungo.', p: '2,80 €', s: [.6, .5, .95], i: T + '<path d="M18 14l4-8M28 14l3-8M38 14l3-8"/>' }
];
const box = $('.mosse'), scheda = $('.scheda');
MOSSE.forEach((m, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mossa'; b.setAttribute('role', 'radio'); b.innerHTML = `<b>${m.n}</b><svg viewBox="0 0 62 54" aria-hidden="true">${m.i}</svg>`; b.onclick = () => scegli(i); box.append(b); });
box.addEventListener('keydown', (e) => { const g = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!g) return; e.preventDefault(); const i = ([...box.children].indexOf(document.activeElement) + g + MOSSE.length) % MOSSE.length; scegli(i); box.children[i].focus(); });
function scegli(i) {
  const m = MOSSE[i]; [...box.children].forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; });
  scheda.innerHTML = `<div><h3>${m.n}</h3><p>${m.d}</p><strong>${m.p}</strong></div><div class="forza">${['Forza', 'Attesa', 'Dolcezza'].map((t, k) => `<div>${t}<i role="img" aria-label="${Math.round(m.s[k] * 10)} su 10" style="--n:${m.s[k]};--c:var(--${['rosso', 'blu', 'giallo'][k]})"></i></div>`).join('')}</div>`;
}
scegli(0);

// ---- la prova della fiamma: tieni premuto per salire, lascia per scendere
const gas = $('.gas'), scritta = $('span', gas), esito = $('.esito'), ago = $('.misura b'), quanto = $('.misura i'), forno = $('.fornello'), fiamme = $('.fiamme');
for (let i = 0; i < 9; i++) fiamme.insertAdjacentHTML('beforeend', `<path d="M${46 + i * 18.5} 266c-9-8-5-16 0-26 5 10 9 18 0 26Z"/>`);
let giu = false, corre = false, h = 0, v = 0, bene = 0, tempo = 0, prima = 0;
const mostra = () => { ago.style.bottom = `calc(${h * 100}% - 7px)`; quanto.style.setProperty('--q', bene / 6); [...fiamme.children].forEach((f, i) => f.style.transform = `scaleY(${corre ? .5 + h * 2.4 + Math.sin(tempo * 9 + i * 2) * .1 : .12})`); };
function fine(ok) { corre = giu = false; gas.classList.remove('giu'); scritta.textContent = 'Riprova'; forno.classList.toggle('canta', ok); esito.textContent = ok ? 'Senti? Canta. Hai la mano da barista.' : h > .66 ? 'Bruciato. Macinone ride, tu riprova più piano.' : 'Tempo scaduto. Tieni la fiamma nella zona blu più a lungo.'; if (ok) dispatchEvent(new Event('canta')); h = 0; mostra(); }
function batti(t) {
  if (!corre) return; const dt = Math.min(.05, (t - prima) / 1000 || 0); prima = t; tempo += dt;
  v += ((giu ? 1.15 : -.95) - v * 1.4) * dt; h += v * dt; if (h < 0) { h = 0; v = 0; } if (h > 1) { h = 1; v = 0; }
  const dentro = h > .3 && h < .66; if (dentro) bene += dt; else bene = Math.max(0, bene - dt * .5);
  scritta.textContent = `${Math.max(0, Math.ceil(10 - tempo))} secondi`; mostra();
  if (bene >= 6) return fine(true); if (h >= 1) return fine(false); if (tempo >= 10) return fine(false); requestAnimationFrame(batti);
}
let riposo = 0;
const premi = () => { if (!corre) { if (performance.now() - riposo < 500) return; corre = true; h = .12; v = 0; bene = tempo = 0; forno.classList.remove('canta'); esito.textContent = ''; prima = performance.now(); requestAnimationFrame(batti); } giu = true; gas.classList.add('giu'); };
const lascia = () => { if (!corre) riposo = performance.now(); giu = false; gas.classList.remove('giu'); };
gas.addEventListener('pointerdown', (e) => { if (e.button) return; gas.setPointerCapture?.(e.pointerId); premi(); }); for (const e of ['pointerup', 'pointercancel', 'blur']) gas.addEventListener(e, lascia);
gas.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) premi(); } }); gas.addEventListener('keyup', lascia); gas.addEventListener('contextmenu', (e) => e.preventDefault());
mostra();

// ---- suono: spento finché non lo chiedi, fatto dal browser, nessun file
const suono = $('.suono'); let ac, soffio, filtro, canto; suono.hidden = !window.AudioContext;
suono.onclick = async () => {
  const su = suono.getAttribute('aria-pressed') !== 'true'; suono.setAttribute('aria-pressed', su);
  if (!ac) { ac = new AudioContext(); const b = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) d[i] = l = l * .6 + (Math.random() * 2 - 1) * .4; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; filtro = ac.createBiquadFilter(); filtro.type = 'bandpass'; filtro.Q.value = .7; soffio = ac.createGain(); soffio.gain.value = 0; s.connect(filtro).connect(soffio).connect(ac.destination); s.start(); }
  if (su) { await ac.resume(); soffio.gain.setTargetAtTime(.05, ac.currentTime, .2); } else ac.suspend();
};
addEventListener('scena', ({ detail: { u } }) => { if (ac?.state !== 'running') return; const colpo = Math.exp(-((u % 1 - .5) ** 2) * 40), f = Math.abs(u - 4) < .4; filtro.frequency.setTargetAtTime(f ? 2400 : 300 + colpo * 1500, ac.currentTime, .06); soffio.gain.setTargetAtTime(f ? .04 : .03 + colpo * .16, ac.currentTime, .06); if (u > 4.55 && u < 5.2) gorgoglia(); });
addEventListener('canta', () => ac?.state === 'running' && [0, 160, 320, 520, 700].forEach((t) => setTimeout(() => { canto = 0; gorgoglia(); }, t)));
function gorgoglia() { const t = ac.currentTime; if (t < (canto || 0)) return; canto = t + .09; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(110 + Math.random() * 90, t); o.frequency.exponentialRampToValueAtTime(330 + Math.random() * 160, t + .09); g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .13); }
