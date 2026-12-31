// Shared by both pages: language, header, footer, bag and the ring size guide.
import { T, byId, SIZES, usSize } from './data.js';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('durra-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('durra-' + k, JSON.stringify(v)); } catch { /* private mode: keep it for this visit only */ } } };
export { store };
const asked = new URLSearchParams(location.search).get('lang');
export let lang = T[asked] ? asked : store.get('lang', 'en');
export const t = k => T[lang][k] ?? k, price = n => '$' + n.toLocaleString('en-US');
export const name = p => p[lang][0], link = p => `product.html?id=${p.id}`;
const watchers = []; export const onLang = f => { watchers.push(f); f(); };
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const FOLLOW = `<ul><li role="img" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/></svg></li><li role="img" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/></svg></li><li role="img" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/></svg></li><li role="img" aria-label="Snapchat" title="Snapchat"><svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M15.943 11.526c-.111-.303-.323-.465-.564-.599a1 1 0 0 0-.123-.064l-.219-.111c-.752-.399-1.339-.902-1.746-1.498a3.4 3.4 0 0 1-.3-.531c-.034-.1-.032-.156-.008-.207a.3.3 0 0 1 .097-.1c.129-.086.262-.173.352-.231.162-.104.289-.187.371-.245.309-.216.525-.446.66-.702a1.4 1.4 0 0 0 .069-1.16c-.205-.538-.713-.872-1.329-.872a1.8 1.8 0 0 0-.487.065c.006-.368-.002-.757-.035-1.139-.116-1.344-.587-2.048-1.077-2.61a4.3 4.3 0 0 0-1.095-.881C9.764.216 8.92 0 7.999 0s-1.76.216-2.505.641c-.412.232-.782.53-1.097.883-.49.562-.96 1.267-1.077 2.61-.033.382-.04.772-.036 1.138a1.8 1.8 0 0 0-.487-.065c-.615 0-1.124.335-1.328.873a1.4 1.4 0 0 0 .067 1.161c.136.256.352.486.66.701.082.058.21.14.371.246l.339.221a.4.4 0 0 1 .109.11c.026.053.027.11-.012.217a3.4 3.4 0 0 1-.295.52c-.398.583-.968 1.077-1.696 1.472-.385.204-.786.34-.955.8-.128.348-.044.743.28 1.075q.18.189.409.31a4.4 4.4 0 0 0 1 .4.7.7 0 0 1 .202.09c.118.104.102.26.259.488q.12.178.296.3c.33.229.701.243 1.095.258.355.014.758.03 1.217.18.19.064.389.186.618.328.55.338 1.305.802 2.566.802 1.262 0 2.02-.466 2.576-.806.227-.14.424-.26.609-.321.46-.152.863-.168 1.218-.181.393-.015.764-.03 1.095-.258a1.14 1.14 0 0 0 .336-.368c.114-.192.11-.327.217-.42a.6.6 0 0 1 .19-.087 4.5 4.5 0 0 0 1.014-.404c.16-.087.306-.2.429-.336l.004-.005c.304-.325.38-.709.256-1.047m-1.121.602c-.684.378-1.139.337-1.493.565-.3.193-.122.61-.34.76-.269.186-1.061-.012-2.085.326-.845.279-1.384 1.082-2.903 1.082s-2.045-.801-2.904-1.084c-1.022-.338-1.816-.14-2.084-.325-.218-.15-.041-.568-.341-.761-.354-.228-.809-.187-1.492-.563-.436-.24-.189-.39-.044-.46 2.478-1.199 2.873-3.05 2.89-3.188.022-.166.045-.297-.138-.466-.177-.164-.962-.65-1.18-.802-.36-.252-.52-.503-.402-.812.082-.214.281-.295.49-.295a1 1 0 0 1 .197.022c.396.086.78.285 1.002.338q.04.01.082.011c.118 0 .16-.06.152-.195-.026-.433-.087-1.277-.019-2.066.094-1.084.444-1.622.859-2.097.2-.229 1.137-1.22 2.93-1.22 1.792 0 2.732.987 2.931 1.215.416.475.766 1.013.859 2.098.068.788.009 1.632-.019 2.065-.01.142.034.195.152.195a.4.4 0 0 0 .082-.01c.222-.054.607-.253 1.002-.338a1 1 0 0 1 .197-.023c.21 0 .409.082.49.295.117.309-.04.56-.401.812-.218.152-1.003.638-1.18.802-.184.169-.16.3-.139.466.018.14.413 1.991 2.89 3.189.147.073.394.222-.041.464"/></svg></li><li role="img" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg></li></ul>`;
document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main" data-t="skip"></a>
<header class="bar"><a class="logo" href="index.html" data-l="home">DURRA</a>
<nav><a href="index.html#collection" data-t="collection"></a><a href="index.html#story" data-t="story"></a><button type="button" data-open="guide" data-t="sizeNav"></button></nav>
<div class="tools"><button type="button" id="lang"></button><button type="button" id="bagBtn" data-open="bag"><span data-t="bag"></span> <span id="count">0</span></button></div></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="brand"><p class="logo" dir="ltr">DURRA</p><p data-t="foot"></p><p class="dim" data-t="demo"></p></div>
<div class="fnav"><a href="index.html#collection" data-t="collection"></a><a href="index.html#story" data-t="story"></a><button type="button" data-open="guide" data-t="sizeNav"></button><a href="credits.html" data-t="credits"></a></div>
<div class="follow"><p data-t="follow"></p>${FOLLOW}</div>
<p class="site-credit" dir="ltr">© <span>${new Date().getFullYear()}</span> <strong>ALAA ALJANABY</strong> &nbsp;|&nbsp; Designed &amp; Built by Alaa &nbsp;|&nbsp; Baghdad, Iraq</p></footer>
<dialog id="bag" class="drawer" aria-labelledby="bagH"><div class="dhead"><h2 id="bagH" data-t="bag"></h2><button type="button" class="x" data-close data-l="close"></button></div><div id="bagBody"></div></dialog>
<dialog id="guide" class="drawer" aria-labelledby="gH"><div class="dhead"><h2 id="gH" data-t="gH"></h2><button type="button" class="x" data-close data-l="close"></button></div>
<div class="tabs" role="tablist"><button type="button" role="tab" id="tA" aria-controls="pA" aria-selected="true" data-t="gA"></button><button type="button" role="tab" id="tB" aria-controls="pB" aria-selected="false" tabindex="-1" data-t="gB"></button></div>
<div id="pA" role="tabpanel" aria-labelledby="tA"><p data-t="gAp"></p><div class="strip" aria-hidden="true"><i></i></div><label><span data-t="gAl"></span><output id="oA"></output><input type="range" id="rA" min="46" max="70" step="0.5" value="54"></label></div>
<div id="pB" role="tabpanel" aria-labelledby="tB" hidden><p data-t="gB1"></p><div class="screen"><div class="card" id="card"></div></div><label><span data-t="gB1l"></span><input type="range" id="rS" min="200" max="560" step="1" value="324"></label><p data-t="gB2"></p><div class="screen"><div class="circ" id="circ"></div></div><label><span data-t="gB2l"></span><output id="oB"></output><input type="range" id="rB" min="14.6" max="22.3" step="0.1" value="17.2"></label></div>
<div class="result" aria-live="polite"><span data-t="gR"></span><p id="gOut"></p><small id="gMore"></small></div><button type="button" class="btn" id="gSave" data-t="save"></button></dialog>`);

// ---- language
function paint() {
  const d = document.documentElement; d.lang = lang; d.dir = T[lang].dir;
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $$('[data-l]').forEach(e => e.setAttribute('aria-label', t(e.dataset.l))); $$('[data-alt]').forEach(e => e.alt = t(e.dataset.alt));
  $('#lang').textContent = T[lang].other; $('#lang').lang = lang === 'en' ? 'ar' : 'en';
}
$('#lang').onclick = () => { lang = lang === 'en' ? 'ar' : 'en'; store.set('lang', lang); paint(); watchers.forEach(f => f()); };

// ---- dialogs
const show = id => { const d = $('#' + id); if (id === 'bag') drawBag(); d.showModal(); if (id === 'guide') measure(); };
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), c = e.target.closest('[data-close]');
  if (o) show(o.dataset.open); else if (c) c.closest('dialog').close(); else if (e.target.nodeName === 'DIALOG') { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); }
});

// ---- bag
let bag = store.get('bag', []).filter(l => byId(l.id));
const pic = l => l.metal ? `assets/img/v/${l.id}-${l.metal}-${l.stone}.webp` : `assets/img/${l.id}.webp`;
const same = (a, b) => ['id', 'metal', 'stone', 'size'].every(k => a[k] === b[k]);
export function addToBag(line) { const f = bag.find(l => same(l, line)); f ? f.n++ : bag.push({ ...line, n: 1 }); keep(); show('bag'); }
function keep() { store.set('bag', bag); const n = bag.reduce((s, l) => s + l.n, 0), c = $('#count'); c.textContent = n; c.classList.toggle('on', n > 0); }
function drawBag(done) {
  const b = $('#bagBody');
  if (done) { b.innerHTML = `<div class="note" role="status"><p class="big">${t('thanks')}</p><p>${t('thanksP')}</p><button type="button" class="btn" data-close>${t('keep')}</button></div>`; $('.btn', b).focus(); return; }
  if (!bag.length) { b.innerHTML = `<div class="note"><p class="big">${t('empty')}</p><p>${t('emptyP')}</p><a class="btn" href="index.html#collection" data-close>${t('see')}</a></div>`; return; }
  b.innerHTML = `<ul class="lines">${bag.map((l, i) => { const p = byId(l.id); return `<li><a href="${link(p)}"><img src="${pic(l)}" alt="" width="84" height="112"></a><div><p class="n">${name(p)}</p><p class="dim">${[l.metal && t(l.metal), l.stone && t(l.stone), l.size && `${t('size')} ${l.size}`].filter(Boolean).join(lang === 'ar' ? '، ' : ', ')}</p>
    <div class="qty"><button type="button" data-q="-1" data-i="${i}" aria-label="${t('less')}">−</button><span>${l.n}</span><button type="button" data-q="1" data-i="${i}" aria-label="${t('plus')}">+</button><button type="button" class="rm" data-q="0" data-i="${i}">${t('remove')}</button></div></div><p class="p">${price(p.price * l.n)}</p></li>`; }).join('')}</ul>
    <div class="sum"><span>${t('total')}</span><span>${price(bag.reduce((s, l) => s + l.n * byId(l.id).price, 0))}</span></div><button type="button" class="btn" id="pay">${t('checkout')}</button>`;
}
$('#bagBody').onclick = e => {
  const q = e.target.closest('[data-q]');
  if (q) { const i = +q.dataset.i, d = +q.dataset.q, l = bag[i]; d ? l.n += d : l.n = 0; if (l.n < 1) bag.splice(i, 1); keep(); drawBag(); ($(`[data-q="${d}"][data-i="${i}"]`) || $('#bag .x')).focus(); }
  if (e.target.id === 'pay') { bag = []; keep(); drawBag(true); }
};

// ---- size guide. A bank card is 85.6 mm wide, which tells us the size of a millimetre on this screen.
let mode = 'A';
const near = mm => SIZES.reduce((a, b) => Math.abs(b - mm) < Math.abs(a - mm) ? b : a);
function measure() {
  const px = +$('#rS').value / 85.6, circ = mode === 'A' ? +$('#rA').value : +$('#rB').value * Math.PI, s = near(circ);
  $('#oA').textContent = `${$('#rA').value} ${t('mm')}`; $('#oB').textContent = `${$('#rB').value} ${t('mm')}`; $('.strip i').style.inlineSize = (circ - 40) / 32 * 100 + '%';
  $('#card').style.width = $('#rS').value + 'px'; $('#circ').style.width = $('#rB').value * px + 'px';
  $('#gOut').textContent = `${t('eu')} ${s}`; $('#gMore').textContent = `US ${usSize(s)}، ${t('gD')} ${(s / Math.PI).toFixed(1)} ${t('mm')}`.replace('،', lang === 'ar' ? '،' : ','); $('#gSave').value = s;
}
['rA', 'rB', 'rS'].forEach(i => $('#' + i).oninput = measure);
const tab = m => { mode = m; for (const k of 'AB') { const on = k === m; $('#t' + k).setAttribute('aria-selected', on); $('#t' + k).tabIndex = on ? 0 : -1; $('#p' + k).hidden = !on; } measure(); };
for (const k of 'AB') { $('#t' + k).onclick = () => tab(k); $('#t' + k).onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { const o = k === 'A' ? 'B' : 'A'; tab(o); $('#t' + o).focus(); } }; }
$('#gSave').onclick = () => { const s = +$('#gSave').value; store.set('size', s); $('#guide').close(); dispatchEvent(new CustomEvent('ringsize', { detail: s })); toast(`${t('saved')}: ${t('eu')} ${s}`); };

let tt; export function toast(m) { let e = $('#toast'); if (!e) { e = document.createElement('p'); e.id = 'toast'; e.setAttribute('role', 'status'); document.body.append(e); } requestAnimationFrame(() => { e.textContent = m; e.classList.add('on'); }); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); }
if (!$('#hero')) { const f = () => document.body.classList.toggle('solid', scrollY > 30); addEventListener('scroll', f, { passive: true }); f(); } paint(); keep(); onLang(() => { if ($('#bag').open) drawBag(); measure(); });
