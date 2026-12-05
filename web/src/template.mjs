// Prerender: arma el index.html completo desde site.config.mjs.
// Todo el contenido (carta, ubicación, WhatsApp) queda en el HTML inicial
// y funciona sin JS: sin JS, "Pedir"/"Agregar" son enlaces directos a WhatsApp.
import { symbols, icon, zigzag, sticker } from './icons.mjs';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cop = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export function render(site, { css, js, fontsPreload }) {
  const { business: b, categories, menu, delivery, payments, media, customers, copy, menuConfirmed, addons, sauces, cheeseChoice, showMenu = true } = site;
  const wa = (text) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(text)}`;
  const items = showMenu ? menu.filter((m) => !m.draft) : [];
  const PREFIX = { perros: 'Perro', perras: 'Perra', hamburguesas: 'Hamburguesa', maicitos: 'Maicitos' };
  const full = (p) => (PREFIX[p.category] ? `${PREFIX[p.category]} ${p.name.charAt(0).toLowerCase()}${p.name.slice(1)}` : p.name);
  const minPrice = (p) => Math.min(...p.options.map((o) => o.price));
  const soon = b.status === 'proximamente';
  const statusLabel = soon ? 'Próximamente' : 'Abierto';
  const heroWords = ['perrito', 'hamburguesa', 'chuzo', 'maicitos'];
  const iconFor = (catId) => categories.find((c) => c.id === catId)?.icon ?? 'perrito';
  const mapsQ = encodeURIComponent('Los Perritos de Santa, Vía El Placer, Santa Elena, Medellín');
  const maps = b.coords ? `https://www.google.com/maps/search/?api=1&query=${b.coords.lat},${b.coords.lng}` : `https://www.google.com/maps/search/?api=1&query=${mapsQ}`;
  const waze = b.coords ? `https://waze.com/ul?ll=${b.coords.lat},${b.coords.lng}&navigate=yes` : `https://waze.com/ul?q=${mapsQ}&navigate=yes`;
  const ig = b.instagram;

  const priceSeal = (p) => {
    const many = new Set(p.options.map((o) => o.price)).size > 1;
    return many ? `<span class="seal seal-from" aria-hidden="true"><small>desde</small><b>${cop(minPrice(p))}</b></span>` : '';
  };
  const optLabel = (o) => (['Única', '250 g', '×4'].includes(o.label) ? '' : o.label);
  const optsList = (p) => (p.options.length > 1 || optLabel(p.options[0]))
    ? `<ul class="pc-opts">${p.options.map((o) => `<li><span>${esc(o.label)}</span><b>${cop(o.price)}</b></li>`).join('')}</ul>`
    : `<p class="pc-price">${cop(p.options[0].price)}</p>`;

  const card = (p) => `
    <li class="pc${media.products[p.id] ? ' pc-photo' : ''}" id="${esc(p.id)}" data-id="${esc(p.id)}" data-cursor="AGREGAR">
      ${media.products[p.id] ? `<div class="pc-media"><img src="${esc(media.products[p.id])}" alt="${esc(full(p))}" loading="lazy" width="800" height="1000"></div>` : `<span class="pc-ic" aria-hidden="true">${icon(iconFor(p.category))}</span>`}
      ${priceSeal(p)}
      <div class="pc-body">
        <h4 class="pc-name"><a href="#${esc(p.id)}" class="pc-link" data-open="${esc(p.id)}">${esc(p.name)}</a></h4>
        ${p.description ? `<p class="pc-line">${esc(p.description)}</p>` : ''}
        ${optsList(p)}
      </div>
      <a class="add" href="${wa(`${copy.greeting}\n• 1 × ${full(p)} (${p.options[0].label}) — ${cop(p.options[0].price)}`)}" data-add="${esc(p.id)}" aria-label="Agregar ${esc(full(p))} al pedido">${icon('plus')}<span>Agregar</span></a>
    </li>`;

  const stackCard = (c, i) => `
    <li class="sc sc-${c.card}" style="--i:${i}">
      <div class="sc-in">
        <h3 class="sc-t">${esc(c.big)}</h3>
        <p class="sc-p">Desde <b>${cop(Math.min(...items.filter((p) => p.category === c.id).map(minPrice)))}</b></p>
        <a class="sc-a" href="#cat-${c.id}">Ver en la carta ${icon('flecha')}</a>
        <div class="sc-art">${media.products[c.icon] ? `<img src="${esc(media.products[c.icon])}" alt="" loading="lazy">` : icon(c.icon, 'sc-ic')}</div>
      </div>
    </li>`;

  const hoursBlock = b.hours
    ? `<table class="hours"><tbody>${['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map((d, i) => `<tr data-dow="${i}"><th>${d}</th><td>${(b.hours[d] || []).map((r) => `${r.open}–${r.close}`).join(', ') || 'Cerrado'}</td></tr>`).join('')}</tbody></table>`
    : `<p class="tbd">Horario por confirmar. Lo publicamos con la gran apertura.</p>`;

  const ld = {
    '@context': 'https://schema.org', '@type': 'FastFoodRestaurant', name: b.name, description: b.tagline,
    address: { '@type': 'PostalAddress', streetAddress: `Vía El Placer, ${b.landmark.toLowerCase()}`, addressLocality: 'Santa Elena, Medellín', addressRegion: b.region, addressCountry: b.country },
    telephone: `+${b.whatsapp}`, servesCuisine: 'Comida rápida', sameAs: [ig.url],
    ...(showMenu ? { hasMenu: { '@type': 'Menu', hasMenuSection: categories.map((c) => ({ '@type': 'MenuSection', name: c.label, hasMenuItem: items.filter((p) => p.category === c.id).map((p) => ({ '@type': 'MenuItem', name: full(p), ...(p.description ? { description: p.description } : {}), offers: p.options.map((o) => ({ '@type': 'Offer', name: o.label, price: o.price, priceCurrency: 'COP' })) })) })) } } : {}),
    ...(b.coords ? { geo: { '@type': 'GeoCoordinates', latitude: b.coords.lat, longitude: b.coords.lng } } : {}),
  };

  return `<!DOCTYPE html>
<html lang="es-CO" class="no-js">
<head>
<meta charset="utf-8">
<title>Los Perritos de Santa</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Comida rápida en la Vía El Placer, Santa Elena, al frente del D1. Pide por WhatsApp.">
<meta name="theme-color" content="#E8251C">
<meta property="og:title" content="Los Perritos de Santa | Perritos, hamburguesas, chuzos y maicitos en Santa Elena">
<meta property="og:description" content="La vida es mejor comiendo perrito. Pide por WhatsApp: 300 902 7818.">
<meta property="og:image" content="assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="es_CO"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="assets/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="artifact-thumbnail" href="assets/og.png">
${fontsPreload}
<link rel="stylesheet" href="${css}">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
${symbols}
<a class="skip" href="#${showMenu ? 'carta' : 'domicilios'}">${showMenu ? 'Saltar a la carta' : 'Saltar al contenido'}</a>
<div class="trama" aria-hidden="true"></div>

<div class="intro" id="intro" aria-hidden="true" hidden>
  <div class="intro-c"></div>
  <img class="intro-logo" src="${media.logo}" alt="" width="497" height="440">
  ${zigzag(1200, 60, 14, 80, 'sauce intro-z')}
</div>

<header class="nav" id="nav" data-surface="brand">
  <a class="nav-brand" href="#inicio" aria-label="Los Perritos de Santa, inicio">
    ${sticker(`<img src="${media.logo}" alt="" width="497" height="440">`, { id: 'ring-nav', size: 'xs', text: 'PERRITOS · SANTA · ' })}
    <span class="nav-name">Perritos <span class="de">de</span> Santa</span>
  </a>
  <nav class="nav-links" aria-label="Secciones">
    ${showMenu ? '<a href="#carta">La carta</a>' : ''}<a href="#domicilios">Domicilios</a><a href="#clientes">Clientes</a><a href="#ubicacion">Ubicación</a>
    <span class="nav-ind" aria-hidden="true"></span>
  </nav>
  <span class="pill" id="status-pill"><span class="live" aria-hidden="true"></span><span class="pill-t">${statusLabel}</span></span>
  <a class="btn btn-sm nav-order" href="${wa(copy.hello)}" data-order>Pedir <span class="badge" data-count hidden>0</span></a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><span></span><span></span></button>
</header>

<div class="menu" id="menu" data-surface="brand" hidden>
  <nav aria-label="Menú">
    ${showMenu ? `<a href="#carta">${icon('lista')}<span>La carta</span></a>` : ''}
    <a href="#domicilios">${icon('moto')}<span>Domicilios</span></a>
    <a href="#clientes">${icon('bolsa')}<span>Clientes</span></a>
    <a href="#ubicacion">${icon('pin')}<span>Ubicación</span></a>
  </nav>
  <a class="btn btn-xl" href="${wa(copy.hello)}" target="_blank" rel="noopener">${icon('wa')} Escribir por WhatsApp</a>
</div>

<main id="main">
<section class="hero" id="inicio" data-surface="brand" data-mood="brand">
  <div class="hero-txt">
    <p class="eyebrow tag" data-scramble>SANTA ELENA · VÍA EL PLACER</p>
    <h1 class="hero-logo"><img src="${media.logo}" alt="Los Perritos de Santa" width="497" height="440" fetchpriority="high"></h1>
    <p class="display hero-d">La vida es mejor comiendo <span class="rot" aria-hidden="true"><span class="rot-w">${heroWords[0]}</span></span><span class="sr">perrito, hamburguesa, chuzo o maicitos.</span></p>
    <p class="lead hero-sub">Al frente del D1, en la Vía El Placer.</p>
    <div class="hero-cta">
      <a class="btn" href="${wa(copy.hello)}" data-order target="_blank" rel="noopener">${icon('wa')} Pide por WhatsApp</a>
      ${showMenu ? '<a class="btn btn-ghost" href="#carta">Ver la carta</a>' : ''}
    </div>
  </div>
  <div class="hero-art" data-cursor="MMM">
    ${soon ? `<p class="stamp">${copy.soon}${b.openingDate ? `<br><small>${esc(b.openingDate)}</small>` : ''}</p>` : `<p class="stamp stamp-open" id="hero-open">Abierto ahora</p>`}
    ${sticker(media.heroVideo
      ? `<video src="${media.heroVideo}" poster="${media.heroPoster ?? ''}" muted loop playsinline preload="none"></video>`
      : `<div class="hero-ics">${heroWords.map((w, i) => icon(['perrito', 'hamburguesa', 'chuzo', 'mazorca'][i], `hic${i ? '' : ' on'}`)).join('')}</div>`, { id: 'ring-hero', size: 'lg' })}
    <img class="mascot hero-mascot" src="${media.mascot}" alt="" width="240" height="282" loading="lazy">
  </div>
  ${zigzag(1600, 48, 12, 90, 'sauce hero-z')}
</section>

<section class="mq" data-surface="dark" aria-label="Lo que hacemos">
  <div class="mq-row mq-1"><div class="mq-track">${Array(4).fill(`<span>Perritos</span><i class="mq-s"></i><span>Hamburguesas</span><i class="mq-s"></i><span>Chuzos</span><i class="mq-s"></i><span>Maicitos</span><i class="mq-s"></i>`).join('')}</div></div>
  <div class="mq-row mq-2"><div class="mq-track">${Array(6).fill('<span>AL FRENTE DEL D1 · VÍA EL PLACER · SANTA ELENA ·</span>').join('')}</div></div>
</section>

${showMenu ? `<section class="grandes band" id="grandes" data-surface="brand" data-mood="brand" aria-labelledby="t-grandes">
  <h2 class="heading" id="t-grandes" data-lines>Los cuatro grandes</h2>
  <ol class="stack">${categories.filter((c) => c.big).map(stackCard).join('')}</ol>
</section>

<div class="fade" style="--a:var(--c-brand);--b:var(--c-light)" aria-hidden="true"></div>
<section class="carta band" id="carta" data-surface="light" data-mood="light" aria-labelledby="t-carta" tabindex="-1">
  <div class="carta-head">
    <h2 class="display" id="t-carta" data-lines>La carta</h2>
    <p class="eyebrow mono-tag" id="ticket-no" data-scramble>PEDIDO N.º 001</p>
  </div>
  ${menuConfirmed ? '' : `<div class="notice"><p>${copy.menuSoon} Por ahora puedes armar tu pedido con lo de siempre y te confirmamos precios por WhatsApp.</p><a class="btn btn-sm" href="${ig.url}" target="_blank" rel="noopener">${icon('ig')} Ver «La Carta» en Instagram</a></div>`}
  <div class="chips-wrap"><nav class="chips" aria-label="Categorías">${categories.map((c, i) => `<a class="chip${i ? '' : ' on'}" href="#cat-${c.id}" data-chip="${c.id}">${icon(c.icon, 'chip-ic')}${esc(c.label)}</a>`).join('')}<a class="chip" href="#cat-adiciones" data-chip="adiciones">${icon('plus', 'chip-ic')}Adiciones</a></nav></div>
  <div class="casa">
    <p class="casa-q"><b>Queso cuajada o mozzarella,</b> ¡tú decides!</p>
    <p class="casa-g">Nuestro guacamole es artesanal.</p>
    <div class="casa-s"><span class="lbl">Salsas de la casa</span><ul>${sauces.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </div>
  <div class="cats">${categories.map((c) => `
    <section class="cat" id="cat-${c.id}" aria-labelledby="h-${c.id}">
      <div class="cat-h"><h3 class="subheading" id="h-${c.id}">${esc(c.label)}</h3>${c.note ? `<p class="cat-n">${esc(c.note)}</p>` : ''}</div>
      <ul class="grid">${items.filter((p) => p.category === c.id).map(card).join('')}</ul>
    </section>`).join('')}
    <section class="cat adds" id="cat-adiciones" aria-labelledby="h-adiciones">
      <div class="cat-h"><h3 class="subheading" id="h-adiciones">Adiciones</h3><p class="cat-n">Las eliges al agregar cada producto.</p></div>
      <ul class="adds-l">${addons.map((a) => `<li><span>${esc(a.name)}</span><b>${cop(a.price)}</b></li>`).join('')}</ul>
    </section>
  </div>
  ${zigzag(1600, 48, 12, 90, 'sauce sauce-deep')}
</section>

<div class="fade" style="--a:var(--c-light);--b:var(--c-dark)" aria-hidden="true"></div>` : ''}
<section class="queso band" data-surface="dark" data-mood="dark" aria-labelledby="t-queso">
  <h2 class="sr" id="t-queso">No dejes para mañana lo que puedes comerte hoy.</h2>
  ${media.cheeseVideo ? `<video class="queso-v" src="${media.cheeseVideo}" muted loop playsinline preload="none"></video>` : ''}
  <img class="pieza" src="${media.piece}" alt="No dejes para mañana lo que puedes comerte hoy." width="675" height="901" loading="lazy">
</section>

<section class="noche band" id="domicilios" data-surface="dark" data-mood="dark" aria-labelledby="t-dom" tabindex="-1">
  <p class="eyebrow tag-y" data-scramble>CÓMO PEDIR</p>
  <h2 class="heading" id="t-dom" data-lines>${delivery.available ? copy.deliveryTitle : copy.pickupTitle}</h2>
  <ol class="steps">
    <li>${icon('lista', 'st-ic')}<b>1</b><span>${showMenu ? 'Arma tu pedido en la carta.' : 'Nos dices qué quieres.'}</span></li>
    <li>${icon('cel', 'st-ic')}<b>2</b><span>Lo mandas por WhatsApp, ya escrito.</span></li>
    <li>${icon('bolsa', 'st-ic')}<b>3</b><span>${delivery.available ? 'Recoges o te llega.' : 'Lo recoges en el local.'}</span></li>
  </ol>
  <div class="ruta-wrap">
    <figure class="ruta" aria-label="Ilustración de la ruta de domicilio por la Vía El Placer">
      <svg viewBox="0 0 640 380" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g class="stars">${Array.from({ length: 22 }, (_, i) => { const x = (i * 97) % 640, y = (i * 53) % 120 + 8; return `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.4 : 2.2}"/>`; }).join('')}</g>
        <path class="hill h1" d="M0 200C90 140 160 170 240 130s150 10 220-30 140 20 180 0V380H0z"/>
        <path class="hill h2" d="M0 260c80-40 170-10 250-40s170-20 250-50 110 0 140 0V380H0z"/>
        <path class="via" d="M60 330C150 330 170 250 260 250S390 300 430 220 560 150 600 110"/>
        <path class="via-l" d="M60 330C150 330 170 250 260 250S390 300 430 220 560 150 600 110"/>
        <path class="route" id="route" d="M60 330C150 330 170 250 260 250S390 300 430 220 560 150 600 110" pathLength="1"/>
        <use href="#i-pin" x="38" y="282" width="44" height="56"/>
        <use href="#i-casa" x="582" y="70" width="44" height="44"/>
        <g class="moto" id="moto"><use href="#i-moto" x="-22" y="-30" width="44" height="31"/></g>
        <text x="92" y="362" class="ruta-l">Los Perritos · al frente del D1</text>
        <text x="560" y="58" class="ruta-l" text-anchor="end">Tu casa</text>
      </svg>
      <figcaption>Ilustración, no a escala.</figcaption>
    </figure>
    <dl class="ficha">
      <div><dt>Domicilios</dt><dd>${delivery.available ? 'Santa Elena y Guarne' : 'Por ahora, solo recoger'}</dd></div>
${b.branches.map((br) => `<div><dt>${esc(br.name)}</dt><dd><a href="https://wa.me/${br.whatsapp}" target="_blank" rel="noopener">${esc(br.display)}</a></dd></div>`).join('')}
      <div class="ficha-n"><dd>Zona, costo y tiempo te los confirmamos por WhatsApp antes de despachar.</dd></div>
    </dl>
  </div>
  <div class="hp">
    <div class="hp-b"><h3 class="subheading">Horario</h3><span class="pill pill-y" data-status><span class="live" aria-hidden="true"></span><span class="pill-t">${statusLabel}</span></span>${hoursBlock}</div>
    <div class="hp-b"><h3 class="subheading">Pagos</h3>${payments.length ? `<ul class="pays">${payments.map((p) => `<li class="chip chip-d">${icon('billete', 'chip-ic')}${esc(p)}</li>`).join('')}</ul>` : `<p class="tbd">Los métodos de pago están en nuestra destacada «Pagos» de Instagram.</p><a class="lnk" href="${ig.url}" target="_blank" rel="noopener">Ver destacada ${icon('flecha')}</a>`}</div>
  </div>
</section>

<section class="clientes band" id="clientes" data-surface="dark" data-mood="dark" aria-labelledby="t-cli" tabindex="-1">
  <h2 class="heading" id="t-cli" data-lines>${copy.customersTitle}</h2>
  <ul class="wall">${(customers.filter((c) => c.consent).length ? customers.filter((c) => c.consent).map((c, i) => `<li class="pol" style="--r:${[-4, 3, -2, 5, -3, 2, -5, 4][i % 8]}deg"><img src="${esc(c.src)}" alt="${esc(c.alt)}" loading="lazy"></li>`) : ['perrito', 'hamburguesa', 'chuzo', 'mazorca'].map((ic, i) => `<li class="pol pol-ph" style="--r:${[-4, 3, -2, 5][i]}deg">${icon(ic, 'pol-ic')}<span>Foto con permiso<br>próximamente</span></li>`)).join('')}</ul>
  <p class="cli-n">Las fotos de nuestros clientes salen aquí solo con su permiso. Mientras, míralas en la destacada «Clientes».</p>
</section>

<div class="fade" style="--a:var(--c-dark);--b:var(--c-brand)" aria-hidden="true"></div>
<section class="pide band" id="ubicacion" data-surface="brand" data-mood="brand" aria-labelledby="t-pide" tabindex="-1">
  <div class="pide-in">
  <h2 class="display pide-t" id="t-pide" data-lines>${copy.ctaTitle}</h2>
  <a class="btn btn-xl" href="${wa(copy.hello)}" data-order target="_blank" rel="noopener">${icon('wa')} <span data-cta-label>Escribir por WhatsApp</span></a>
  <div class="ubi" data-surface="brand-deep">
    <div class="ubi-t">
      <p class="eyebrow">UBICACIÓN</p>
      <p class="ubi-a">${esc(b.address)}.<br><strong>${esc(b.landmark)}.</strong></p>
      <div class="ubi-b">
        <a class="btn btn-sm" href="${maps}" target="_blank" rel="noopener" data-track="como_llegar">${icon('pin')} Google Maps</a>
        <a class="btn btn-sm" href="${waze}" target="_blank" rel="noopener" data-track="como_llegar">Waze</a>
        <button class="btn btn-sm btn-line" type="button" id="ver-mapa">Ver mapa</button>
      </div>
      <div class="mapa" id="mapa" hidden></div>
    </div>
    <div class="ubi-ig">
      <p class="eyebrow">INSTAGRAM</p>
      <a class="ig-h" href="${ig.url}" target="_blank" rel="noopener" data-scramble-hover>@${ig.handle}</a>
      <p class="ig-n"><b class="price" data-count-to="${ig.followers}">${ig.followers}</b> seguidores <small>(al ${ig.asOf.split('-').reverse().join('/')})</small></p>
      <a class="btn btn-sm" href="${ig.url}" target="_blank" rel="noopener">${icon('ig')} Síguenos</a>
      <p class="ig-n">WhatsApp: <b class="price">${b.whatsappDisplay}</b></p>
    </div>
  </div>
  </div>
</section>
</main>

<footer class="foot" data-surface="dark">
  <p class="mega" aria-label="Los Perritos de Santa"><span>LOS PERRITOS </span><span class="de">DE</span><span> SANTA</span></p>
  <p class="foot-q">${esc(b.tagline)}</p>
  <div class="foot-g">
    <nav aria-label="Pie de página">${showMenu ? '<a href="#carta">La carta</a>' : ''}<a href="#domicilios">Domicilios</a><a href="#clientes">Clientes</a><a href="#ubicacion">Ubicación</a></nav>
    <div><a href="${wa(copy.hello)}" target="_blank" rel="noopener">${icon('wa')} ${b.whatsappDisplay}</a><a href="${ig.url}" target="_blank" rel="noopener">${icon('ig')} @${ig.handle}</a></div>
    <button class="btn btn-sm btn-line" type="button" id="arriba">Volver arriba ↑</button>
  </div>
  <p class="small">© 2026 Los Perritos de Santa · Santa Elena, Medellín.</p>
  <img class="mascot foot-mascot" src="${media.mascot}" alt="" width="240" height="282" loading="lazy">
</footer>

<a class="fab" id="fab" href="${wa(copy.hello)}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${icon('wa')}</a>
<button class="obar" id="obar" type="button" hidden><span class="obar-t">Tu pedido · <b data-count-text>0 productos</b></span><span class="obar-p" data-total></span><span class="obar-go">Pedir ${icon('flecha')}</span></button>

<dialog class="sheet det" id="det" aria-labelledby="det-t">
  <form method="dialog" class="det-f" id="det-f">
    <button class="x" value="cancel" aria-label="Cerrar">${icon('x')}</button>
    <div class="det-m" id="det-m"></div>
    <div class="det-b">
      <h2 class="subheading" id="det-t"></h2>
      <p class="det-d" id="det-d"></p>
      <div class="det-ad" id="det-ad"></div>
      <div class="field"><span class="lbl" id="q-l">Cantidad</span>
        <div class="stepper" role="group" aria-labelledby="q-l"><button type="button" data-step="-1" aria-label="Quitar uno">${icon('minus')}</button><output id="det-q" aria-live="polite">1</output><button type="button" data-step="1" aria-label="Agregar uno">${icon('plus')}</button></div></div>
      <label class="field" for="det-n"><span class="lbl">Nota (opcional)</span><input id="det-n" type="text" maxlength="120" placeholder="Ej.: sin cebolla" autocomplete="off"></label>
      <div class="det-a"><button class="btn" type="submit" value="add" id="det-add">Agregar</button><button class="btn btn-line btn-sm" type="button" id="det-share">Compartir este producto</button></div>
    </div>
  </form>
</dialog>

<dialog class="sheet comanda" id="comanda" aria-labelledby="com-t" data-surface="light">
  <form class="com-f" id="com-f" novalidate>
    <button class="x" type="button" data-close aria-label="Cerrar pedido">${icon('x')}</button>
    <div class="ticket" id="ticket">
      <p class="tl com-closed" id="com-status" hidden></p>
      <h2 class="tl com-t" id="com-t">Tu pedido</h2>
      <p class="tl mono" id="com-no">PEDIDO N.º 001 · VÍA EL PLACER</p>
      <ul class="tl lines" id="com-lines"></ul>
      <p class="tl com-empty" id="com-empty">${copy.emptyOrder}</p>
      <p class="tl total" aria-live="polite" id="com-total"></p>
      <fieldset class="tl field"><legend class="lbl">¿A qué sede?</legend>
        <div class="seg">${b.branches.map((br, i) => `<label><input type="radio" name="branch" value="${esc(br.id)}"${i ? '' : ' checked'}> ${esc(br.name)}</label>`).join('')}</div></fieldset>
      <fieldset class="tl field"><legend class="lbl">¿Recoger o domicilio?</legend>
        <div class="seg"><label><input type="radio" name="mode" value="recoger" checked> Recoger</label>${delivery.available ? `<label><input type="radio" name="mode" value="domicilio"> Domicilio</label>` : ''}</div></fieldset>
      <label class="tl field" for="f-name"><span class="lbl">Tu nombre</span><input id="f-name" name="name" type="text" autocomplete="given-name" required></label>
      <div class="dom" id="dom" hidden>
        <label class="tl field" for="f-addr"><span class="lbl">Dirección</span><input id="f-addr" name="addr" type="text" autocomplete="street-address"></label>
        <label class="tl field" for="f-ref"><span class="lbl">Referencia</span><input id="f-ref" name="ref" type="text" placeholder="Ej.: casa de la reja verde"></label>
      </div>
      ${payments.length ? `<fieldset class="tl field"><legend class="lbl">Método de pago</legend><div class="seg">${payments.map((p, i) => `<label><input type="radio" name="pay" value="${esc(p)}"${i ? '' : ' checked'}> ${esc(p)}</label>`).join('')}</div></fieldset>` : `<p class="tl small muted">Métodos de pago: te los confirmamos por WhatsApp.</p>`}
      <label class="tl field" for="f-note"><span class="lbl">Nota</span><textarea id="f-note" name="note" rows="2" maxlength="200"></textarea></label>
      <div class="tl com-a">
        <a class="btn btn-xl" id="send" href="${wa(copy.hello)}" target="_blank" rel="noopener">${icon('wa')} Enviar pedido por WhatsApp</a>
        <button class="btn btn-line btn-sm" type="button" id="copy">Copiar pedido</button>
      </div>
      <div class="cut" id="cut" hidden><p>¡Listo! Tu pedido salió para WhatsApp.</p><p class="small">${copy.waError} <button type="button" class="lnk" id="copy2">Copiar pedido</button></p></div>
    </div>
  </form>
</dialog>

<div class="toast" id="toast" role="status" aria-live="polite"></div>
<div class="cursor" aria-hidden="true"><i></i><b><span></span></b></div>
<aside class="pend" id="pend" hidden><h2>Pendientes</h2><ol>${site.pending.map((p) => `<li>${esc(p)}</li>`).join('')}</ol><button type="button" class="btn btn-sm" data-close-pend>Cerrar</button></aside>
<script>window.SITE=${JSON.stringify({ b: { whatsapp: b.whatsapp, status: b.status, openingDate: b.openingDate, hours: b.hours, tz: b.timezone }, menu: items.map((p) => ({ id: p.id, name: p.name, full: full(p), category: p.category, description: p.description || '', options: p.options, cheese: !!p.cheese, drink: !!p.drink, icon: iconFor(p.category) })), addons, cheeseChoice, branches: b.branches, media: { products: media.products }, copy, delivery })}</script>
<script src="${js}" defer></script>
</body>
</html>`;
}
