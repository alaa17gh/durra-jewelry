import { PRODUCTS, TYPES } from './data.js';
import { $, $$, t, price, name, link, lang, onLang, calm } from './ui.js';

// ---- opening: 84 frames of film, moved by the scroll
const N = 84, hero = $('#hero'), cv = $('#film'), cx = cv.getContext('2d'), tall = matchMedia('(max-aspect-ratio: 4/5)').matches;
const frames = Array(N), src = i => `assets/${tall ? 'hero-m' : 'hero'}/${String(i + 1).padStart(3, '0')}.webp`;
// where the rings sit in the last frames (0 to 1 across the picture), and when each one catches the light
const GLINTS = tall ? [[.695, .465, .85, 1], [.725, .595, .95, .8]] : [[.588, .47, .85, 1], [.595, .6, .95, .8]];
let now = 0, want = 0, last = '', W = 0, H = 0;
const load = i => frames[i] ? Promise.resolve() : new Promise(r => { const m = new Image(); m.onload = () => { frames[i] = m; r(); }; m.onerror = r; m.src = src(i); });
const order = [0, N - 1, ...[16, 8, 4, 2, 1].flatMap(s => Array.from({ length: Math.ceil(N / s) }, (_, k) => k * s))].filter((v, i, a) => a.indexOf(v) === i);
async function fetchAll() { await load(calm ? N - 1 : 0); last = ''; hero.classList.add('ready'); if (calm) return; const q = order.slice(1); await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { await load(q.shift()); last = ''; } })); }
function size() { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); W = cv.width = Math.round(r.width * d); H = cv.height = Math.round(r.height * d); last = ''; }
function star(x, y, r, a) {
  cx.save(); cx.globalCompositeOperation = 'lighter'; cx.translate(x, y); cx.globalAlpha = a;
  const g = cx.createRadialGradient(0, 0, 0, 0, 0, r * .5); g.addColorStop(0, '#fff'); g.addColorStop(.12, 'rgba(235,242,255,.75)'); g.addColorStop(1, 'rgba(200,215,255,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r * .5, 0, 7); cx.fill();
  for (const [ang, len] of [[.12, 1], [1.69, .72], [.9, .34], [2.48, .34]]) { cx.save(); cx.rotate(ang); const l = cx.createLinearGradient(-r * len, 0, r * len, 0); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.5, '#fff'); l.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = l; cx.beginPath(); cx.ellipse(0, 0, r * len, r * .012, 0, 0, 7); cx.fill(); cx.restore(); }
  cx.restore();
}
function draw(p) {
  const f = Math.min(N - 1, p / .86 * (N - 1)); let i = Math.round(f), k = 0; while (!frames[i] && k < N) { k++; i = frames[Math.round(f) - k] ? Math.round(f) - k : frames[Math.round(f) + k] ? Math.round(f) + k : i; }
  const m = frames[i]; if (!m) return;
  const push = 1 + Math.max(0, p - .86) * .55, s = Math.max(W / m.width, H / m.height) * push, w = m.width * s, h = m.height * s, x = (W - w) / 2, y = (H - h) / 2;
  cx.drawImage(m, x, y, w, h);
  for (const [gx, gy, at, amp] of GLINTS) { const a = Math.max(0, 1 - Math.abs(p - at) / .075); if (a) star(x + gx * w, y + gy * h, Math.min(W, H) * .42 * amp * (.5 + a * .5), a * a * (3 - 2 * a)); }
}
const title = $('#title');
function heroTick() {
  const r = hero.getBoundingClientRect(), span = r.height - innerHeight; want = calm ? 1 : Math.min(1, Math.max(0, -r.top / span)); now += (want - now) * .16; if (Math.abs(want - now) < .0004) now = want;
  const key = now.toFixed(4); if (key === last || r.bottom < -50) return; last = key; draw(now);
  if (!calm) { const o = Math.min(1, Math.max(0, (now - .12) / .3)); title.style.setProperty('--o', o); $('#hint').style.opacity = Math.max(0, 1 - now * 14); }
}

// ---- the collection: scrolling down moves the row sideways
const sec = $('#collection'), row = $('#row'), wideMq = matchMedia('(min-width: 900px) and (hover: hover)'); let type = 'all', travel = 0;
function cards() {
  row.innerHTML = PRODUCTS.filter(p => type === 'all' || p.type === type).map(p => `<li><a href="${link(p)}"><span class="pic"><img src="assets/img/${p.id}.webp" alt="" width="960" height="1280" loading="lazy">${p.stones ? `<span class="tag">${t('in3d')}</span>` : ''}</span><span class="n">${name(p)}</span><span class="p">${price(p.price)}</span></a></li>`).join('');
  $('#types').innerHTML = TYPES.map(k => `<button type="button" data-k="${k}" aria-pressed="${k === type}">${t(k)}</button>`).join(''); measureRow();
}
const pinned = () => wideMq.matches && !calm;
function measureRow() { row.style.transform = ''; travel = pinned() ? Math.max(0, row.scrollWidth - row.clientWidth) : 0; sec.style.height = travel ? innerHeight + travel + 'px' : ''; sec.classList.toggle('pin', travel > 0); }
$('#types').onclick = e => { const k = e.target.dataset.k; if (!k) return; const wasIn = sec.getBoundingClientRect().top < 0; type = k; cards(); row.scrollTo?.(0, 0); if (wasIn) scrollTo({ top: sec.offsetTop, behavior: 'instant' }); $(`[data-k="${k}"]`).focus({ preventScroll: true }); };
function rowTick() { if (!travel) return; const y = Math.min(travel, Math.max(0, -sec.getBoundingClientRect().top)); row.style.transform = `translate3d(${lang === 'ar' ? y : -y}px,0,0)`; }
row.addEventListener('focusin', e => { if (!travel) return; const li = e.target.closest('li'), i = $$('li', row).indexOf(li), w = li.offsetWidth; $('.rowbox').scrollLeft = 0; const vis = Math.min(travel, Math.max(0, -sec.getBoundingClientRect().top)); if (i * w < vis || (i + 1) * w > vis + row.clientWidth) scrollTo({ top: sec.offsetTop + Math.min(travel, i * w), behavior: 'instant' }); });

// ---- the picture that opens up
const wide = $('#wide'); function wideTick() { if (calm) return; const r = wide.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; const p = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / (r.height - innerHeight * .55))), e = 1 - (1 - p) ** 2.2; wide.style.setProperty('--e', e.toFixed(4)); }

function loop() { document.body.classList.toggle('solid', hero.getBoundingClientRect().bottom < 90); heroTick(); rowTick(); wideTick(); requestAnimationFrame(loop); }
let ww = innerWidth; addEventListener('resize', () => { size(); if (innerWidth !== ww || wideMq.matches) { ww = innerWidth; measureRow(); } });
size(); fetchAll(); onLang(() => { document.title = t('title'); cards(); }); document.fonts?.ready.then(measureRow);
if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView({ behavior: 'instant' }));
loop();
