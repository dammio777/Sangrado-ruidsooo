// Verifica la matriz de contraste de DESIGN.md §1.5 (WCAG 2.x).
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
const L = (h) => { const [r, g, b] = hex(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const C = { crema: '#FFF4E2', negro: '#121012', mostaza: '#FFE01A', pan: '#F3C26A', salchicha: '#F08A78', plancha: '#B5140E', morado: '#7B3FCF', rojo: '#E8251C' };
// [texto, fondo, mínimo exigido según uso en el sitio]
const uses = [['crema', 'negro', 4.5], ['negro', 'crema', 4.5], ['negro', 'mostaza', 4.5], ['mostaza', 'negro', 4.5], ['negro', 'pan', 4.5], ['salchicha', 'negro', 4.5], ['crema', 'plancha', 4.5], ['plancha', 'crema', 4.5], ['crema', 'morado', 4.5], ['mostaza', 'plancha', 4.5], ['crema', 'rojo', 3], ['mostaza', 'rojo', 3], ['negro', 'rojo', 3]];
let fail = 0;
for (const [t, b, min] of uses) { const r = ratio(C[t], C[b]); const ok = r >= min; if (!ok) fail++; console.log(`${ok ? '✔' : '✖'} ${t} sobre ${b}: ${r.toFixed(2)} (mín ${min}${min === 3 ? ', solo texto grande' : ''})`); }
const never = ratio(C.mostaza, C.crema); console.log(`· mostaza sobre crema: ${never.toFixed(2)} → prohibido (no se usa)`);
process.exit(fail ? 1 : 0);
