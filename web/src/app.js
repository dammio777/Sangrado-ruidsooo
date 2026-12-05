// Los Perritos de Santa — interacción. Vanilla, un solo ticker (rAF),
// listeners pasivos, nada bloquea el scroll. Todo el contenido ya está en el HTML.
{
const S = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const params = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conn = navigator.connection || {};
const lowPower = reduced || conn.saveData || (navigator.hardwareConcurrency || 8) <= 2;
const fine = matchMedia('(pointer: fine) and (min-width: 960px)').matches;
const isDesk = () => innerWidth >= 960;
const store = (() => { try { const k = '__t'; localStorage.setItem(k, k); localStorage.removeItem(k); return localStorage; } catch { return null; } })();
const sess = (() => { try { return sessionStorage; } catch { return null; } })();
const cop = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
const track = (name, data) => { try { window.va?.('event', { name, data }); } catch {} };
const byId = Object.fromEntries(S.menu.map((p) => [p.id, p]));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ease = { slap: 'cubic-bezier(.34,1.6,.64,1)', out: 'cubic-bezier(.16,1,.3,1)' };
if (!reduced) html.classList.add('js-motion');

/* ── Toast ─────────────────────────────────────────── */
const toastEl = $('#toast'); let toastT;
const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600); };

/* ── Efectos de firma ──────────────────────────────── */
const slap = (el, deg = -3, delay = 0) => {
  if (reduced || !el.animate) return;
  el.animate([{ transform: `scale(1.18) rotate(${deg * 3}deg)`, opacity: 0 }, { transform: `scale(1) rotate(${deg}deg)`, opacity: 1 }], { duration: 450, delay, easing: ease.slap, fill: 'backwards' });
};
const GLYPHS = '*·°~+';
const scramble = (el, dur = 700) => {
  if (reduced || el.dataset.busy) return;
  const final = el.textContent; el.dataset.busy = 1; const t0 = performance.now();
  el.setAttribute('aria-label', final);
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur); const n = Math.floor(final.length * p);
    el.textContent = final.slice(0, n) + [...final.slice(n)].map((c) => (c === ' ' ? ' ' : GLYPHS[(Math.random() * 5) | 0])).join('');
    if (p < 1) requestAnimationFrame(step); else { el.textContent = final; delete el.dataset.busy; }
  };
  requestAnimationFrame(step);
};

/* ── Partir títulos en líneas (mask-lines) ─────────── */
const splitLines = (el) => {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map((w) => `<span class="wtmp" aria-hidden="true">${esc(w)} </span>`).join('');
  const lines = []; let top = null;
  $$('.wtmp', el).forEach((s) => { if (s.offsetTop !== top) { lines.push([]); top = s.offsetTop; } lines.at(-1).push(s.textContent); });
  el.innerHTML = lines.map((l, i) => `<span class="line-m" aria-hidden="true"><span style="--l:${i}">${esc(l.join('').trim())}</span></span>`).join('');
};
const splitWords = (el) => { el.setAttribute('aria-label', el.textContent.trim()); el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${esc(w)}</span>`).join(' '); };

/* ── INTRO "Prendiendo la plancha" (≤ 1,2 s) ───────── */
const intro = $('#intro');
const skipIntro = reduced || params.has('nointro') || location.hash || sess?.getItem('lpds-intro');
if (!skipIntro && intro && document.body.animate) {
  sess?.setItem('lpds-intro', '1');
  intro.hidden = false;
  const c = $('.intro-c', intro), logo = $('.intro-logo', intro), z = $('.intro-z path', intro);
  const anims = [
    c.animate([{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(50% at 50% 50%)' }], { duration: 600, easing: ease.out, fill: 'forwards' }),
    logo.animate([{ transform: 'scale(1.18) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(-2deg)', opacity: 1 }], { duration: 450, delay: 330, easing: ease.slap, fill: 'forwards' }),
    z.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 650, delay: 420, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' }),
  ];
  let done = false;
  const end = (fast) => {
    if (done) return; done = true; removeEventListener('pointerdown', onIn); removeEventListener('keydown', onIn); removeEventListener('wheel', onIn); removeEventListener('touchstart', onIn);
    const out = intro.animate([{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }, { clipPath: 'circle(0% at 50% 50%)', opacity: 1 }], { duration: fast ? 250 : 420, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    out.onfinish = () => { intro.remove(); heroIn(); };
    anims.forEach((a) => a.finish?.());
  };
  const onIn = () => end(true);
  addEventListener('pointerdown', onIn, { passive: true }); addEventListener('keydown', onIn); addEventListener('wheel', onIn, { passive: true }); addEventListener('touchstart', onIn, { passive: true });
  setTimeout(() => end(false), 1100);
} else { intro?.remove(); requestAnimationFrame(() => heroIn()); }

function heroIn() {
  const hero = $('.hero');
  $$('[data-scramble]', hero).forEach((e) => scramble(e));
  slap($('.hero-art .stk'), 0, 80);
  slap($('.stamp'), -8, 260);
  $('.hero-z')?.classList.add('in');
  const m = $('.hero-mascot');
  if (m && !reduced) m.animate([{ transform: 'rotate(14deg) translateY(100%)' }, { transform: 'rotate(14deg) translateY(0)' }], { duration: 700, delay: 500, easing: ease.slap, fill: 'backwards' });
}

/* ── Rotador de palabras + producto en el sticker ──── */
{
  const w = $('.rot-w'), ics = $$('.hic'); const words = ['perrito', 'hamburguesa', 'chuzo', 'maicitos']; let i = 0;
  if (w && !reduced) setInterval(() => {
    if (document.hidden) return;
    i = (i + 1) % words.length;
    w.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 180, easing: 'ease-in' }).onfinish = () => {
      w.textContent = words[i];
      w.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: ease.out });
    };
    ics.forEach((el, k) => el.classList.toggle('on', k === i));
    if (ics[i]) slap(ics[i], [-3, 2, -2, 3][i]);
  }, 1600);
}

/* ── PEDIDO (store + localStorage 12 h) ────────────── */
const KEY = 'lpds-pedido-v2', TTL = 12 * 3600e3;
const addonById = Object.fromEntries(S.addons.map((a) => [a.id, a]));
const blank = () => ({ items: [], branch: S.branches[0].id, mode: 'recoger', name: '', addr: '', ref: '', pay: '', note: '', t: Date.now() });
let order = (() => { try { const o = JSON.parse(store?.getItem(KEY)); if (o && Date.now() - o.t < TTL) return { ...blank(), ...o, items: (o.items || []).filter((it) => byId[it.id]) }; store?.removeItem(KEY); } catch {} return blank(); })();
const save = () => { order.t = Date.now(); try { store?.setItem(KEY, JSON.stringify(order)); } catch {} };
const count = () => order.items.reduce((a, it) => a + it.qty, 0);
const unit = (it) => { const p = byId[it.id]; return (p.options[it.opt]?.price || 0) + (it.adds || []).reduce((a, id) => a + (addonById[id]?.price || 0), 0); };
const priced = () => order.items.length > 0;
const total = () => order.items.reduce((a, it) => a + unit(it) * it.qty, 0);
const ONE = ['Única', '250 g', '×4'];
const detailOf = (it) => {
  const p = byId[it.id]; const d = [];
  const o = p.options[it.opt]; if (o && !ONE.includes(o.label)) d.push(o.label);
  if (it.cheese) d.push(`queso ${it.cheese.toLowerCase()}`);
  (it.adds || []).forEach((id) => addonById[id] && d.push(`+ ${addonById[id].name}`));
  if (it.note) d.push(it.note);
  return d;
};
const addItem = (id, { opt = 0, cheese = '', adds = [], note = '' } = {}, qty = 1) => {
  const key = [id, opt, cheese, [...adds].sort().join('+'), note].join('|'); const ex = order.items.find((it) => it.key === key);
  if (ex) ex.qty += qty; else order.items.push({ key, id, opt, cheese, adds, note, qty });
  save(); renderOrder(); track('agregar_producto', { id });
};
const setQty = (key, q) => { const it = order.items.find((x) => x.key === key); if (!it) return; it.qty = q; if (q <= 0) order.items = order.items.filter((x) => x.key !== key); save(); renderOrder(); };
const branch = () => S.branches.find((b) => b.id === order.branch) || S.branches[0];

const message = () => {
  const L = [S.copy.greeting];
  order.items.forEach((it) => { const d = detailOf(it); L.push(`• ${it.qty} × ${byId[it.id].full}${d.length ? ` (${d.join(' · ')})` : ''} — ${cop(unit(it) * it.qty)}`); });
  L.push(`Total: ${cop(total())}${order.mode === 'domicilio' ? ' + domicilio' : ''}`);
  L.push(`Sede: ${branch().name}`);
  L.push(order.mode === 'domicilio' ? `Domicilio a: ${order.addr || '(dirección)'}${order.ref ? ` · Ref: ${order.ref}` : ''}` : 'Recojo en el local');
  if (order.name) L.push(`Nombre: ${order.name}`);
  if (order.pay) L.push(`Pago: ${order.pay}`);
  if (order.note) L.push(`Nota: ${order.note}`);
  return L.join('\n');
};
const waLink = (text, num = branch().whatsapp) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;

const renderOrder = () => {
  const n = count();
  $$('[data-count]').forEach((b) => { b.textContent = n; b.hidden = n === 0; });
  const obar = $('#obar');
  obar.hidden = n === 0;
  $('[data-count-text]', obar).textContent = `${n} ${n === 1 ? 'producto' : 'productos'}`;
  $('[data-total]', obar).textContent = n ? cop(total()) : '';
  $$('[data-cta-label]').forEach((s) => (s.textContent = n ? 'Abrir mi pedido' : 'Escribir por WhatsApp'));
  const ul = $('#com-lines');
  ul.innerHTML = order.items.map((it) => { const p = byId[it.id]; const d = detailOf(it); return `<li class="ln"><span class="ln-n">${esc(p.full)}${d.length ? `<small>${esc(d.join(' · '))}</small>` : ''}</span><span class="ln-p">${esc(cop(unit(it) * it.qty))}</span><div class="stepper" role="group" aria-label="Cantidad de ${esc(p.full)}"><button type="button" data-q="${esc(it.key)}" data-d="-1" aria-label="Quitar uno"><svg class="ic"><use href="#i-minus"/></svg></button><output aria-live="polite">${it.qty}</output><button type="button" data-q="${esc(it.key)}" data-d="1" aria-label="Agregar uno"><svg class="ic"><use href="#i-plus"/></svg></button></div></li>`; }).join('');
  ul.hidden = n === 0;
  $('#com-empty').hidden = n > 0;
  $('#com-total').innerHTML = n ? `<span>Total${order.mode === 'domicilio' ? ' <small>+ domicilio</small>' : ''}</span><span>${esc(cop(total()))}</span>` : '';
  const send = $('#send'); send.href = n ? waLink(message()) : waLink(S.copy.hello);
  send.lastChild.textContent = n ? ' Enviar pedido por WhatsApp' : ' Escribir por WhatsApp';
  $('#copy').hidden = n === 0;
  visibility();
};

/* fly-to-cart */
const flyFrom = (src) => {
  const target = isDesk() || $('#obar').hidden ? $('.nav-order') : $('#obar');
  if (!src || !target || reduced || !document.body.animate) return;
  const a = src.getBoundingClientRect(), b = target.getBoundingClientRect();
  const g = src.cloneNode(true); Object.assign(g.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: 85, pointerEvents: 'none', margin: 0 });
  document.body.append(g);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  g.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.12) rotate(20deg)`, opacity: .4 }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => { g.remove(); target.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 300, easing: ease.slap }); };
  try { if (!reduced && /Android/i.test(navigator.userAgent)) navigator.vibrate?.(8); } catch {}
};
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add) {
    e.preventDefault(); const p = byId[add.dataset.add]; const card = add.closest('.pc');
    if (p.options.length > 1 || p.cheese) { openDetail(p.id, card); return; }
    addItem(p.id); flyFrom($('.pc-ic, img', card)); toast(`${p.full} al pedido`); return;
  }
  const op = e.target.closest('[data-order]');
  if (op && count() > 0) { e.preventDefault(); openComanda(); return; }
  if (op) track('enviar_whatsapp', { from: 'directo' });
  const q = e.target.closest('[data-q]');
  if (q) { const it = order.items.find((x) => x.key === q.dataset.q); if (it) setQty(it.key, it.qty + +q.dataset.d); return; }
  const tr = e.target.closest('[data-track]'); if (tr) track(tr.dataset.track);
});

/* ── Hoja de detalle (shared-open): tamaño, queso, adiciones ── */
const det = $('#det'); let detId = null, detQ = 1, detFrom = null;
const detSel = () => {
  const f = $('#det-f');
  return { opt: +(f.querySelector('input[name=opt]:checked')?.value || 0), cheese: f.querySelector('input[name=cheese]:checked')?.value || '', adds: [...f.querySelectorAll('input[name=add]:checked')].map((x) => x.value), note: $('#det-n').value.trim() };
};
const detPrice = () => { const sel = detSel(); return unit({ id: detId, ...sel }) * detQ; };
const detUpdate = () => { $('#det-add').textContent = `Agregar · ${cop(detPrice())}`; };
const openDetail = (id, from) => {
  const p = byId[id]; if (!p) return; detId = id; detQ = 1; detFrom = from;
  $('#det-t').textContent = p.full;
  $('#det-d').textContent = p.description || '';
  $('#det-m').innerHTML = S.media.products[id] ? `<img src="${esc(S.media.products[id])}" alt="${esc(p.full)}">` : `<div class="ph"><svg class="ic ph-ic" aria-hidden="true"><use href="#i-${esc(p.icon)}"/></svg></div>`;
  let h = '';
  if (p.options.length > 1) h += `<fieldset class="field"><legend class="lbl">Elige</legend><div class="seg seg-col">${p.options.map((o, i) => `<label><input type="radio" name="opt" value="${i}"${i ? '' : ' checked'}><span>${esc(o.label)}</span><b>${esc(cop(o.price))}</b></label>`).join('')}</div></fieldset>`;
  if (p.cheese) h += `<fieldset class="field"><legend class="lbl">Queso: ¡tú decides!</legend><div class="seg">${S.cheeseChoice.map((c, i) => `<label><input type="radio" name="cheese" value="${esc(c)}"${i ? '' : ' checked'}> ${esc(c)}</label>`).join('')}</div></fieldset>`;
  if (!p.drink) h += `<details class="field adds-d"><summary class="lbl">Adiciones (opcional)</summary><div class="seg seg-col">${S.addons.map((a) => `<label><input type="checkbox" name="add" value="${esc(a.id)}"><span>${esc(a.name)}</span><b>+${esc(cop(a.price))}</b></label>`).join('')}</div></details>`;
  $('#det-ad').innerHTML = h;
  $('#det-q').textContent = 1; $('#det-n').value = '';
  $('#det-n').closest('.field').hidden = !!p.drink;
  detUpdate();
  det.showModal();
  if (from && !reduced) { const a = from.getBoundingClientRect(), b = det.getBoundingClientRect(); det.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, transformOrigin: '0 0', opacity: .6 }, { transform: 'none', transformOrigin: '0 0', opacity: 1 }], { duration: 420, easing: ease.out }); }
  if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
};
$$('[data-open]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openDetail(a.dataset.open, a.closest('.pc')); }));
$$('[data-step]', det).forEach((b) => b.addEventListener('click', () => { detQ = Math.max(1, detQ + +b.dataset.step); $('#det-q').textContent = detQ; detUpdate(); }));
$('#det-f').addEventListener('change', detUpdate);
$('#det-f').addEventListener('submit', (e) => {
  if (e.submitter?.value !== 'add') return;
  e.preventDefault(); const sel = detSel();
  addItem(detId, sel, detQ); det.close(); flyFrom(detFrom && $('.pc-ic, img', detFrom)); toast(`${detQ} × ${byId[detId].full} al pedido`);
});
det.addEventListener('close', () => { if (location.hash === `#${detId}`) history.replaceState(null, '', location.pathname + location.search); });
$('#det-share').addEventListener('click', async () => {
  const url = `${location.href.split('#')[0]}#${detId}`;
  try { if (navigator.share) { await navigator.share({ title: byId[detId].full, url }); return; } } catch {}
  try { await navigator.clipboard.writeText(url); toast('Enlace copiado'); } catch { toast(url); }
});

/* ── Comanda (ticket-print) ────────────────────────── */
const com = $('#comanda'); const form = $('#com-f');
const ticketNo = (() => { let n = 1; try { n = +(store?.getItem('lpds-n') || 0) + 1; } catch {} return String(n).padStart(3, '0'); })();
if ($('#ticket-no')) $('#ticket-no').textContent = `PEDIDO N.º ${ticketNo}`; $('#com-no').textContent = `PEDIDO N.º ${ticketNo} · VÍA EL PLACER`;
const openComanda = () => {
  ['name', 'addr', 'ref', 'note'].forEach((k) => { const f = form.elements[k]; if (f) f.value = order[k] || ''; });
  const m = form.querySelector(`input[name=mode][value="${order.mode}"]`); if (m) m.checked = true;
  const br = form.querySelector(`input[name=branch][value="${order.branch}"]`); if (br) br.checked = true;
  if (order.pay) { const p = form.querySelector(`input[name=pay][value="${CSS.escape(order.pay)}"]`); if (p) p.checked = true; }
  $('#dom').hidden = order.mode !== 'domicilio'; $('#cut').hidden = true;
  renderOrder(); com.showModal(); track('abrir_pedido');
  $$('.tl', com).forEach((el, i) => el.style.setProperty('--n', i));
  if (!reduced) { com.classList.remove('printing'); void com.offsetWidth; com.classList.add('printing'); }
  visibility();
};
$('#obar').addEventListener('click', openComanda);
$('[data-close]', com).addEventListener('click', () => com.close());
com.addEventListener('close', visibility);
[com, det].forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
form.addEventListener('input', () => {
  const fd = new FormData(form);
  Object.assign(order, { branch: fd.get('branch') || S.branches[0].id, mode: fd.get('mode') || 'recoger', name: fd.get('name') || '', addr: fd.get('addr') || '', ref: fd.get('ref') || '', note: fd.get('note') || '', pay: fd.get('pay') || '' });
  $('#dom').hidden = order.mode !== 'domicilio'; save(); renderOrder();
});
form.addEventListener('submit', (e) => e.preventDefault());
$('#send').addEventListener('click', () => {
  if (!count()) return;
  track('enviar_whatsapp', { items: count() });
  try { store?.setItem('lpds-n', String(+ticketNo)); } catch {}
  $('#cut').hidden = false;
});
const copyOrder = async () => { try { await navigator.clipboard.writeText(message()); toast(S.copy.copied); } catch { toast('No se pudo copiar. Escríbenos al 300 902 7818.'); } };
$('#copy').addEventListener('click', copyOrder); $('#copy2').addEventListener('click', copyOrder);

/* ── Abierto / cerrado (America/Bogota) ────────────── */
const DAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const now = () => (params.get('now') ? new Date(params.get('now') + '-05:00') : new Date());
const bogota = (d) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value])); return { dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute }; };
const hhmm = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const fmt = (s) => { const [h, m] = s.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
const status = () => {
  if (S.b.status === 'proximamente') return { key: 'soon', label: 'Próximamente' };
  const H = S.b.hours; if (!H) return { key: 'open', label: 'Abierto' };
  const { dow, min } = bogota(now());
  const today = H[DAYS[dow]] || []; const r = today.find((x) => min >= hhmm(x.open) && min < hhmm(x.close));
  if (r) return { key: 'open', label: `Abierto · cierra ${fmt(r.close)}`, close: r.close };
  for (let k = 0; k < 8; k++) { const d = (dow + k) % 7; const next = (H[DAYS[d]] || []).find((x) => k > 0 || hhmm(x.open) > min); if (next) return { key: 'closed', label: `Cerrado · abre ${k === 0 ? 'hoy' : k === 1 ? 'mañana' : DAYS[d]} ${fmt(next.open)}`, day: k === 0 ? 'hoy' : k === 1 ? 'mañana' : DAYS[d], open: fmt(next.open) }; }
  return { key: 'closed', label: 'Cerrado' };
};
let lastStatus = '';
const applyStatus = () => {
  const s = status();
  $$('.pill .pill-t, [data-status] .pill-t').forEach((el) => { if (el.textContent !== s.label) { el.textContent = s.label; if (lastStatus) scramble(el, 600); } });
  lastStatus = s.label;
  const cs = $('#com-status');
  if (s.key === 'closed') { cs.hidden = false; cs.textContent = S.copy.closed.replace('{dia}', s.day).replace('{hora}', s.open); }
  else if (s.key === 'soon') { cs.hidden = false; cs.textContent = `${S.copy.soon} Igual puedes dejarnos tu pedido y te confirmamos.`; }
  else cs.hidden = true;
  if (S.b.hours) { const { dow } = bogota(now()); $$('.hours tr').forEach((tr) => tr.classList.toggle('today', +tr.dataset.dow === (dow + 6) % 7)); }
  const ho = $('#hero-open'); if (ho && s.close) ho.textContent = `Abierto ahora · hasta las ${fmt(s.close)}`;
};
applyStatus(); setInterval(() => { if (!document.hidden) applyStatus(); }, 60e3);

/* ── Nav, moods, superficie ────────────────────────── */
const nav = $('#nav'); const burger = $('.burger'); const menu = $('#menu');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); menu.hidden = !open;
  if (open) { nav.dataset.surface = 'brand'; $$('nav a', menu).forEach((a, i) => !reduced && a.animate([{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, delay: i * 60, easing: ease.out, fill: 'backwards' })); }
});
menu.addEventListener('click', (e) => { if (e.target.closest('a')) burger.click(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) burger.click(); });

const sections = $$('main > section[data-surface], .foot');
const themeMeta = $('meta[name=theme-color]'); const THEME = { brand: '#E8251C', light: '#FFF4E2', dark: '#121012' };
const moodObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && e.target.dataset.mood) themeMeta.content = THEME[e.target.dataset.mood]; }), { rootMargin: '-45% 0px -45% 0px' });
sections.forEach((s) => moodObs.observe(s));
const surfaceAt = () => { const y = nav.offsetHeight / 2; for (const s of sections) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) return s.dataset.surface; } return 'brand'; };

// indicador activo de links
const links = $$('.nav-links a'); const ind = $('.nav-ind');
const linkObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return; const a = links.find((l) => l.hash === `#${e.target.id}`);
  if (a) { ind.style.left = `${a.offsetLeft}px`; ind.style.width = `${a.offsetWidth}px`; ind.style.opacity = 1; a.setAttribute('aria-current', 'true'); links.filter((l) => l !== a).forEach((l) => l.removeAttribute('aria-current')); }
}), { rootMargin: '-40% 0px -55% 0px' });
['carta', 'domicilios', 'clientes', 'ubicacion'].forEach((id) => { const el = $(`#${id}`); if (el) linkObs.observe(el); });
const heroObs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ind.style.opacity = 0; links.forEach((l) => l.removeAttribute('aria-current')); } }, { rootMargin: '-40% 0px -55% 0px' });
heroObs.observe($('#inicio'));

// anclas: foco al título
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a || a.dataset.open) return;
  const t = document.getElementById(a.hash.slice(1)); if (!t) return;
  e.preventDefault(); t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  const h = t.matches('h1,h2,h3,[tabindex]') ? t : $('h2,h3', t) || t; if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
  setTimeout(() => h.focus({ preventScroll: true }), reduced ? 0 : 500);
});

/* ── Chips de categoría ────────────────────────────── */
const chips = $$('[data-chip]');
const chipObs = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const id = e.target.id.replace('cat-', ''); chips.forEach((c) => { const on = c.dataset.chip === id; c.classList.toggle('on', on); if (on) c.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); }); }), { rootMargin: '-35% 0px -60% 0px' });
$$('.cat').forEach((c) => chipObs.observe(c));

/* ── Revelados ─────────────────────────────────────── */
if (!reduced) {
  $$('[data-lines]').forEach(splitLines);
  $$('[data-words]').forEach(splitWords);
  $$('.steps li, .ficha, .hp-b, .notice, .ubi, .foot-q, .ruta, .pieza').forEach((el, i) => { el.dataset.reveal = ''; el.style.setProperty('--d', i % 3); });
}
const revObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return; const el = e.target; el.classList.add('in'); revObs.unobserve(el);
  if (el.matches('[data-scramble]')) scramble(el);
  if (el.matches('.wall')) $$('.pol', el).forEach((p, i) => { p.classList.add('in'); slap(p, parseFloat(getComputedStyle(p).getPropertyValue('--r')) || 0, i * 90); });
  if (el.matches('[data-count-to]')) countUp(el);
}), { rootMargin: '0px 0px -12% 0px' });
$$('[data-reveal], [data-lines], .sauce:not(.intro-z):not(.hero-z), main [data-scramble], .wall, [data-count-to]').forEach((el) => revObs.observe(el));
const countUp = (el) => { if (reduced) return; const to = +el.dataset.countTo, t0 = performance.now(); const f = (t) => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
$$('[data-scramble-hover]').forEach((el) => el.addEventListener('pointerenter', () => scramble(el, 600)));
// failsafe: si algo no se reveló en 4 s (pestaña de fondo, etc.), mostrarlo
setTimeout(() => $$('[data-reveal]:not(.in), [data-lines]:not(.in)').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('in'); }), 4000);

/* ── Ticker único: anillos, skew, stack, ruta, queso, nav ── */
const rings = $$('.stk-ring'); let rot = 0, lastY = scrollY, vel = 0, lastT = performance.now(), dir = 1;
const mq = $('.mq'); const tracks = $$('.mq-track');
const stackItems = $$('.sc'); const route = $('#route'), moto = $('#moto'), rutaFig = $('.ruta');

let mqVisible = false; new IntersectionObserver(([e]) => { mqVisible = e.isIntersecting; mq.classList.toggle('paused', !e.isIntersecting); }).observe(mq);
const prog = (el, a = 1, b = 0) => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (innerHeight * a - r.top) / (r.height + innerHeight * (a - b)))); };
let navH = 60;
let routeLen = route ? route.getTotalLength() : 0;
const tick = (t) => {
  const dt = Math.min(64, t - lastT) / 1000; lastT = t;
  const y = scrollY; const dy = y - lastY; lastY = y;
  vel += ((dt ? dy / dt : 0) - vel) * 0.15;
  if (!reduced && !document.hidden) {
    if (Math.abs(dy) > 0) dir = dy > 0 ? 1 : -1;
    const boost = 1 + Math.min(3, Math.abs(vel) / 900);
    rot += 36 * dt * boost * dir;
    rings.forEach((r) => (r.style.transform = `rotate(${rot}deg)`));
    if (mqVisible) { const sk = Math.max(-10, Math.min(10, vel / 220)); tracks.forEach((tr) => tr.style.setProperty('--skew', `${sk.toFixed(2)}deg`)); }
    // stack-cards: la de atrás baja a .94 y se oscurece
    for (let i = 0; i < stackItems.length - 1; i++) {
      const a = stackItems[i].getBoundingClientRect(), b = stackItems[i + 1].getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
      const inn = stackItems[i].firstElementChild; inn.style.setProperty('--s', (1 - 0.06 * p).toFixed(4)); inn.style.setProperty('--b', (1 - 0.35 * p).toFixed(3));
    }
    if (route && rutaFig) { const p = prog(rutaFig, 0.9, 0.35); route.style.setProperty('--route', (1 - p).toFixed(4)); const pt = route.getPointAtLength(routeLen * p); const pt2 = route.getPointAtLength(Math.min(routeLen, routeLen * p + 2)); const ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 57.3; moto.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang * 0.35})`); }
  }
  // nav: superficie, tamaño, esconder al bajar rápido
  if (menu.hidden) { const s = surfaceAt(); if (nav.dataset.surface !== s) nav.dataset.surface = s; }
  nav.classList.toggle('small', y > 40);
  const anyOpen = det.open || com.open || !menu.hidden;
  if (!anyOpen) { if (vel > 1400 && y > 400) nav.classList.add('hide'); else if (vel < -80 || y < 200) nav.classList.remove('hide'); }
  const nh = nav.classList.contains('hide') ? 0 : (y > 40 ? 52 : 60); if (nh !== navH) { navH = nh; html.style.setProperty('--nav-h', `${nh}px`); }
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
if (reduced && route) { route.style.setProperty('--route', 0); const p = route.getPointAtLength(routeLen); moto.setAttribute('transform', `translate(${p.x} ${p.y})`); }

/* ── Visibilidad FAB / barra de pedido ─────────────── */
let inPide = false;
new IntersectionObserver(([e]) => { inPide = e.isIntersecting; visibility(); }, { threshold: 0.25 }).observe($('#ubicacion'));
function visibility() {
  const open = det.open || com.open; const n = count();
  $('#fab').classList.toggle('off', n > 0 || inPide || open);
  $('#obar').classList.toggle('off', inPide || open);
}

/* ── Cursor (desktop) ──────────────────────────────── */
if (fine && !reduced) {
  const cur = $('.cursor'); const lab = $('b span', cur); let x = -100, y = -100, rx = x, ry = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; const t = e.target.closest?.('[data-cursor]'); const over = e.target.closest?.('input,textarea,a,button'); cur.classList.toggle('lab', !!t && !over); if (t) lab.textContent = t.dataset.cursor; }, { passive: true });
  addEventListener('pointerleave', () => cur.classList.add('hide')); addEventListener('pointerenter', () => cur.classList.remove('hide'));
  const loop = () => { rx += (x - rx) * 0.2; ry += (y - ry) * 0.2; cur.style.setProperty('--x', `${x}px`); cur.style.setProperty('--y', `${y}px`); cur.style.setProperty('--rx', `${rx}px`); cur.style.setProperty('--ry', `${ry}px`); requestAnimationFrame(loop); };
  loop();
  // tilt sutil en tarjetas
  $$('.pc').forEach((c) => { c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`); c.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 6}deg`); }, { passive: true }); c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }); });
}

/* ── Mapa bajo demanda, volver arriba, footer ──────── */
$('#ver-mapa').addEventListener('click', (e) => {
  const m = $('#mapa'); m.hidden = false; e.currentTarget.hidden = true;
  m.innerHTML = `<iframe title="Mapa: Los Perritos de Santa, Vía El Placer" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent('Vía El Placer, Santa Elena, Medellín')}&output=embed"></iframe>`;
  track('como_llegar', { via: 'mapa' });
});
$('#arriba').addEventListener('click', () => { dir = -1; scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); $('#inicio').setAttribute('tabindex', '-1'); setTimeout(() => $('#inicio').focus({ preventScroll: true }), 600); });
const fm = $('.foot-mascot'); new IntersectionObserver(([e]) => fm.classList.toggle('up', e.isIntersecting), { threshold: 0.6 }).observe($('.foot .small'));
const mega = $('.mega');
const fitMega = () => { const pad = parseFloat(getComputedStyle(mega.parentElement).paddingLeft); const target = Math.min(mega.parentElement.clientWidth - 2 * pad, 1320) - 2; let fs = 100; for (let k = 0; k < 3; k++) { mega.style.fontSize = `${fs}px`; const w = [...mega.children].reduce((a, c) => a + c.getBoundingClientRect().width, 0); fs = Math.max(30, fs * target / w); } mega.style.fontSize = `${Math.floor(fs * 10) / 10}px`; };
addEventListener('load', fitMega);
document.fonts?.ready.then(fitMega); addEventListener('resize', fitMega, { passive: true }); fitMega();

/* ── Pendientes (?pending o #pendientes) ───────────── */
const pend = $('#pend');
if (params.has('pending') || location.hash === '#pendientes') pend.hidden = false;
$('[data-close-pend]').addEventListener('click', () => (pend.hidden = true));

/* ── Deep link #producto-id ────────────────────────── */
const deep = () => { const id = location.hash.slice(1); if (byId[id]) setTimeout(() => openDetail(id, $(`#${CSS.escape(id)}`)), 300); };
addEventListener('hashchange', deep); deep();

/* ── Video del hero: solo después del load, en vista y sin saveData ── */
const hv = $('.hero-art video');
if (hv && !lowPower) addEventListener('load', () => new IntersectionObserver(([e]) => (e.isIntersecting ? hv.play().catch(() => {}) : hv.pause())).observe(hv));

renderOrder();
}
