// SVG propios en estilo sticker (contorno negro, color plano, un brillo).
// Paleta: solo tokens de DESIGN.md §1.2.
const K = '#121012', R = '#E8251C', RD = '#B5140E', S = '#F08A78', C = '#FFF4E2', P = '#F3C26A', M = '#FFE01A', D2 = '#1E1B1F', V = '#7B3FCF';
const o = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

export const symbols = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-perrito" viewBox="0 0 128 84">
  <rect x="16" y="20" width="96" height="26" rx="13" fill="#E3A64C" ${o}/>
  <rect x="4" y="30" width="120" height="22" rx="11" fill="${S}" ${o}/>
  <path d="M14 34h96" stroke="${C}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  <path d="M18 40l9-7 9 7 9-7 9 7 9-7 9 7 9-7 9 7 9-7 9 7" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18 40l9-7 9 7 9-7 9 7 9-7 9 7 9-7 9 7 9-7 9 7" fill="none" stroke="${M}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="14" y="46" width="100" height="30" rx="15" fill="${P}" ${o}/>
  <path d="M26 56h40" stroke="${C}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
</symbol>
<symbol id="i-hamburguesa" viewBox="0 0 112 100">
  <path d="M10 44C10 14 30 6 56 6s46 8 46 38z" fill="${P}" ${o}/>
  <path d="M26 22c6-6 14-8 22-8" stroke="${C}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/>
  <g fill="${C}" stroke="${K}" stroke-width="1.5"><ellipse cx="40" cy="26" rx="3" ry="2"/><ellipse cx="58" cy="18" rx="3" ry="2"/><ellipse cx="74" cy="28" rx="3" ry="2"/><ellipse cx="54" cy="34" rx="3" ry="2"/><ellipse cx="84" cy="20" rx="3" ry="2"/></g>
  <rect x="8" y="44" width="96" height="10" rx="5" fill="${R}" ${o}/>
  <rect x="6" y="54" width="100" height="18" rx="9" fill="${D2}" ${o}/>
  <path d="M8 54h96v4c-6 0-6 10-12 10s-6-8-12-8-6 12-12 12-6-10-12-10-6 8-12 8-6-10-12-10-6 6-12 6-6-6-12-6z" fill="${M}" ${o}/>
  <path d="M10 76h92a0 0 0 0 1 0 0c0 10-8 16-18 16H28c-10 0-18-6-18-16z" fill="${P}" ${o}/>
</symbol>
<symbol id="i-chuzo" viewBox="0 0 132 84">
  <path d="M4 44h124" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
  <path d="M4 44h124" stroke="${P}" stroke-width="4" stroke-linecap="round"/>
  <rect x="16" y="24" width="24" height="40" rx="8" fill="${RD}" ${o} transform="rotate(-6 28 44)"/>
  <rect x="42" y="26" width="22" height="36" rx="10" fill="${P}" ${o}/>
  <rect x="66" y="22" width="24" height="42" rx="8" fill="${RD}" ${o} transform="rotate(5 78 43)"/>
  <rect x="92" y="28" width="20" height="32" rx="10" fill="${S}" ${o}/>
  <path d="M22 32l6-3M72 30l7-1M46 34l5 0" stroke="${C}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
</symbol>
<symbol id="i-mazorca" viewBox="0 0 100 104">
  <g ${o}>
    <circle cx="30" cy="40" r="9" fill="${M}"/><circle cx="46" cy="32" r="9" fill="${M}"/><circle cx="62" cy="34" r="9" fill="${M}"/><circle cx="74" cy="42" r="8" fill="${M}"/>
    <circle cx="38" cy="44" r="8" fill="${M}"/><circle cx="56" cy="44" r="9" fill="${M}"/>
  </g>
  <path d="M24 44c8 6 16-4 24 2s14-6 22 0 10 4 10 4" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <path d="M24 44c8 6 16-4 24 2s14-6 22 0 10 4 10 4" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
  <path d="M14 50h72l-9 48H23z" fill="${C}" ${o}/>
  <path d="M17 64h66l-2 12H19z" fill="${R}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M26 56l2 34" stroke="${P}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
</symbol>
<symbol id="i-papas" viewBox="0 0 100 104">
  <g ${o}><rect x="26" y="10" width="11" height="52" rx="3" fill="${M}" transform="rotate(-10 31 36)"/><rect x="40" y="4" width="11" height="58" rx="3" fill="${M}"/><rect x="54" y="8" width="11" height="54" rx="3" fill="${M}" transform="rotate(8 59 35)"/><rect x="66" y="16" width="11" height="46" rx="3" fill="${M}" transform="rotate(16 71 39)"/></g>
  <path d="M16 44h68l-8 54H24z" fill="${R}" ${o}/>
  <path d="M26 60c8 6 40 6 48 0" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
</symbol>
<symbol id="i-vaso" viewBox="0 0 80 104">
  <path d="M46 4l-6 22" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
  <path d="M14 24h52l-7 74H21z" fill="${C}" ${o}/>
  <path d="M17 50h46l-3 30H20z" fill="${R}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="10" y="18" width="60" height="10" rx="5" fill="${M}" ${o}/>
</symbol>
<symbol id="i-moto" viewBox="0 0 80 56">
  <circle cx="16" cy="42" r="10" fill="${K}"/><circle cx="16" cy="42" r="4" fill="${C}"/>
  <circle cx="64" cy="42" r="10" fill="${K}"/><circle cx="64" cy="42" r="4" fill="${C}"/>
  <path d="M14 40h30l8-14h12l4 14" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="8" y="12" width="26" height="22" rx="4" fill="${M}" ${o}/>
  <path d="M60 26l-4-12h-6" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
</symbol>
<symbol id="i-casa" viewBox="0 0 48 48"><path d="M6 22L24 7l18 15v20H6z" fill="${C}" ${o}/><rect x="19" y="28" width="10" height="14" fill="${R}" stroke="${K}" stroke-width="3"/></symbol>
<symbol id="i-pin" viewBox="0 0 40 52"><path d="M20 49C10 36 4 28 4 19a16 16 0 0 1 32 0c0 9-6 17-16 30z" fill="${R}" ${o}/><circle cx="20" cy="19" r="6" fill="${C}" stroke="${K}" stroke-width="3"/></symbol>
<symbol id="i-cel" viewBox="0 0 40 40"><rect x="10" y="3" width="20" height="34" rx="5" fill="currentColor" stroke="${K}" stroke-width="3"/><rect x="14" y="8" width="12" height="20" rx="2" fill="${K}"/></symbol>
<symbol id="i-lista" viewBox="0 0 40 40"><rect x="7" y="5" width="26" height="32" rx="4" fill="currentColor" stroke="${K}" stroke-width="3"/><path d="M13 15h14M13 21h14M13 27h9" stroke="${K}" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="i-bolsa" viewBox="0 0 40 40"><path d="M7 14h26l-2 22H9z" fill="currentColor" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M14 14v-3a6 6 0 0 1 12 0v3" fill="none" stroke="${K}" stroke-width="3"/></symbol>
<symbol id="i-billete" viewBox="0 0 40 40"><rect x="4" y="10" width="32" height="20" rx="3" fill="currentColor" stroke="${K}" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="none" stroke="${K}" stroke-width="3"/></symbol>
<symbol id="i-wa" viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.3 19.4L3 29l6.8-1.7A13 13 0 1 0 16 3z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M11.5 9.5c-.6 0-1.6.6-1.6 2.2 0 3.6 4.8 9.4 9.9 9.9 1.6.1 2.6-1 2.6-1.8l-.2-1-2.6-1.2-1.3 1.4c-1.8-.6-3.7-2.4-4.4-4.2l1.3-1.3-1-2.7z" fill="currentColor"/></symbol>
<symbol id="i-ig" viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="7" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="16" cy="16" r="5.5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="23" cy="9" r="1.6" fill="currentColor"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="i-flecha" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</defs></svg>`;

export const icon = (id, cls = '', label = '') =>
  `<svg class="ic ${cls}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><use href="#i-${id}"/></svg>`;

// Zigzag de mostaza (línea firma). Ancho en unidades del viewBox.
export const zigzag = (w = 1200, h = 40, amp = 12, step = 40, cls = 'sauce') => {
  let d = `M2 ${h / 2}`;
  for (let x = 2, up = true; x < w; x += step / 2, up = !up) d += ` Q${x + step / 4} ${up ? h / 2 - amp * 2 : h / 2 + amp * 2} ${x + step / 2} ${h / 2}`;
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" pathLength="1"/></svg>`;
};

// Sticker circular firma: círculo rojo + anillo de texto que gira.
export const sticker = (inner, { id = 'ring', size = 'lg', text = 'LOS PERRITOS DE SANTA · VÍA EL PLACER · SANTA ELENA · ' } = {}) => `
<div class="stk stk-${size}">
  <svg class="stk-ring" viewBox="0 0 200 200" aria-hidden="true">
    <defs><path id="${id}" d="M100 100m-84 0a84 84 0 1 1 168 0a84 84 0 1 1-168 0"/></defs>
    <text><textPath href="#${id}" textLength="520" lengthAdjust="spacing">${text}</textPath></text>
  </svg>
  <div class="stk-core">${inner}</div>
</div>`;
