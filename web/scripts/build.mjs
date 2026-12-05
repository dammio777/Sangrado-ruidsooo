// Build: valida la config, copia fuentes/medios y prerenderiza dist/index.html.
import { mkdir, copyFile, readFile, writeFile, rm, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as site from '../src/site.config.mjs';
import { render } from '../src/template.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const r = (...p) => path.join(root, ...p);

// ── Validación (equivale al esquema Zod del brief, sin dependencia) ──
const errors = [], warns = [];
const ids = new Set(site.categories.map((c) => c.id));
for (const p of site.menu) {
  if (p.draft) continue;
  if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) errors.push(`Producto con id inválido: ${p.id}`);
  if (!ids.has(p.category)) errors.push(`${p.id}: categoría desconocida "${p.category}"`);
  if (!Array.isArray(p.options) || !p.options.length) errors.push(`${p.id}: sin opciones de precio`);
  for (const o of p.options || []) { if (o.price === 0) errors.push(`${p.id}: precio 0 no permitido`); if (!Number.isInteger(o.price) || o.price < 0) errors.push(`${p.id}: precio inválido (${o.label})`); }
  if (/\[(CONFIRMAR|PONER)/.test(p.name)) errors.push(`${p.id}: nombre pendiente visible`);
}
for (const a of site.addons) if (!Number.isInteger(a.price) || a.price <= 0) errors.push(`Adición con precio inválido: ${a.id}`);
for (const c of site.customers) if (c.consent !== true) warns.push(`Foto de cliente sin consentimiento oculta: ${c.src}`);
if (!/^57\d{10}$/.test(site.business.whatsapp)) errors.push('WhatsApp inválido');
if (!['proximamente', 'abierto'].includes(site.business.status)) errors.push('status inválido');
if (errors.length) { console.error('✖ Errores de build:\n  ' + errors.join('\n  ')); process.exit(1); }
console.log(`⚠ Pendientes (${site.pending.length}) — se ven con ?pending o #pendientes`);
warns.forEach((w) => console.log('  · ' + w));

// ── Salida ──
await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, 'fonts'), { recursive: true });
await mkdir(path.join(dist, 'assets'), { recursive: true });
const nm = (p) => r('node_modules', p);
const fonts = {
  'bricolage.woff2': nm('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2'),
  'figtree.woff2': nm('@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2'),
  'spacemono-400.woff2': nm('@fontsource/space-mono/files/space-mono-latin-400-normal.woff2'),
  'spacemono-700.woff2': nm('@fontsource/space-mono/files/space-mono-latin-700-normal.woff2'),
  'yellowtail.woff2': nm('@fontsource/yellowtail/files/yellowtail-latin-400-normal.woff2'),
};
for (const [to, from] of Object.entries(fonts)) await copyFile(from, path.join(dist, 'fonts', to));
await cp(r('public'), dist, { recursive: true });

const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
const css = await readFile(r('src/styles.css'), 'utf8');
const js = await readFile(r('src/app.js'), 'utf8');
// minificado liviano (sin dependencias): quita comentarios de bloque y espacios
const cssMin = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s{2,}/g, ' ');
const cssName = `styles.${hash(cssMin)}.css`, jsName = `app.${hash(js)}.js`;
await writeFile(path.join(dist, cssName), cssMin);
await writeFile(path.join(dist, jsName), js);
const fontsPreload = `<link rel="preload" href="fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>`;
const out = render(site, { css: cssName, js: jsName, fontsPreload });
await writeFile(path.join(dist, 'index.html'), out);

const { gzipSync } = await import('node:zlib');
const kb = (s) => (gzipSync(s).length / 1024).toFixed(1);
console.log(`✔ dist/index.html  html ${kb(out)} KB · css ${kb(cssMin)} KB · js ${kb(js)} KB (gzip)`);
if (!existsSync(path.join(dist, 'assets/og.png'))) console.log('  · falta assets/og.png (correr scripts/og.mjs)');
