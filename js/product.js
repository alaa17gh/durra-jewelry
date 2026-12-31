import { PRODUCTS, byId, SIZES } from './data.js';
import { $, $$, t, price, name, link, lang, onLang, addToBag, store, calm } from './ui.js';
const p = byId(new URLSearchParams(location.search).get('id')), main = $('#main');
const COL = { clear: '#eef3f8', garnet: '#a30f24', sapphire: '#1c45b8', emerald: '#0d8a55', carnelian: '#a52a10', onyx: '#15161a', lapis: '#16389a', jade: '#0b6a44', silver: 'linear-gradient(135deg,#fff,#8d939b 55%,#e8ebee)', gold: 'linear-gradient(135deg,#fff0c4,#b98228 55%,#f4d38d)' };
const pick = p?.stones ? { metal: 'silver', stone: p.stones[0], size: store.get('size', null) } : {}; let view;

if (!p) onLang(() => { document.title = 'DURRA'; main.innerHTML = `<div class="lost"><h1>${t('missing')}</h1><a class="btn" href="index.html#collection">${t('back')}</a></div>`; });
else {
  main.innerHTML = `<div class="stage"><img id="still" src="assets/img/${p.id}.webp" alt="" width="960" height="1280">${p.stones ? '<canvas id="c" tabindex="0" role="img"></canvas><p class="drag"></p>' : ''}</div><div class="info"></div><section class="more"></section>`;
  const opts = (k, list) => `<fieldset><legend>${t(k)}<span>${t(pick[k])}</span></legend><div class="sw">${list.map(v => `<label title="${t(v)}"><input type="radio" name="${k}" value="${v}" ${pick[k] === v ? 'checked' : ''}><i style="background:${COL[v]}"></i><span class="vh">${t(v)}</span></label>`).join('')}</div></fieldset>`;
  onLang(() => {
    document.title = `${name(p)} | ${lang === 'ar' ? 'درّة' : 'DURRA'}`; $('#still').alt = name(p); if (p.stones) { $('#c').setAttribute('aria-label', t('stage')); $('.drag').textContent = t('drag'); }
    $('.info').innerHTML = `<h1>${name(p)}</h1><p class="price">${price(p.price)}</p><p class="lead">${p[lang][1]}</p><form id="buy" novalidate>${p.stones ? opts('metal', ['silver', 'gold']) + opts('stone', p.stones) + `<div class="sizes"><label for="size">${t('size')}</label><button type="button" class="ln" data-open="guide">${t('find')}</button><select id="size" aria-describedby="err"><option value="">${t('choose')}</option>${SIZES.map(s => `<option ${s === pick.size ? 'selected' : ''} value="${s}">${t('eu')} ${s}</option>`).join('')}</select><p id="err" role="alert"></p></div>` : ''}<button class="btn">${t('add')}</button></form><ul class="spec">${p[lang][2].map(s => `<li>${s}</li>`).join('')}</ul>`;
    const more = [...PRODUCTS.filter(o => o.id !== p.id && o.type !== p.type), ...PRODUCTS.filter(o => o.id !== p.id && o.type === p.type)], at = PRODUCTS.indexOf(p), three = [0, 3, 6].map(i => more[(at + i) % more.length]);
    $('.more').innerHTML = `<h2>${t('more')}</h2><ul>${three.map(o => `<li><a href="${link(o)}"><span class="pic"><img src="assets/img/${o.id}.webp" alt="" width="960" height="1280" loading="lazy"></span><span class="n">${name(o)}</span><span class="p">${price(o.price)}</span></a></li>`).join('')}</ul>`;
  });
  const info = $('.info');
  info.addEventListener('change', e => { const n = e.target.name || e.target.id; if (n === 'size') { pick.size = +e.target.value || null; $('#err').textContent = ''; } else if (n in pick) { pick[n] = e.target.value; e.target.closest('fieldset').querySelector('legend span').textContent = t(pick[n]); view?.[n](pick[n]); if (!view) $('#still').src = `assets/img/v/${p.id}-${pick.metal}-${pick.stone}.webp`; } });
  info.addEventListener('submit', e => { e.preventDefault(); if (p.stones && !pick.size) { $('#err').textContent = t('needSize'); $('#size').focus(); return; } addToBag({ id: p.id, ...pick }); });
  addEventListener('ringsize', e => { if (!p.stones) return; pick.size = e.detail; $('#size').value = e.detail; $('#err').textContent = ''; });
  if (p.stones) import('./ring3d.js').then(m => { const c = $('#c'); view = m.viewer(c, p.id, { ...pick, still: calm }); requestAnimationFrame(() => requestAnimationFrame(() => $('.stage').classList.add('live'))); c.addEventListener('pointerdown', () => $('.drag').classList.add('off'), { once: true }); c.addEventListener('keydown', e => { const d = { ArrowLeft: .18, ArrowRight: -.18 }[e.key]; if (d) { e.preventDefault(); view.turn(d); } }); }).catch(() => { view = null; $('#c').remove(); $('.drag').remove(); });
}
