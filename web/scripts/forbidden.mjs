// Busca marcas ajenas, logos de terceros y precios en 0 en src/ y dist/.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as site from '../src/site.config.mjs';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const walk = async (d) => (await readdir(d, { withFileTypes: true }).catch(() => [])).flatMap ? (await Promise.all((await readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])))).flat() : [];
const bad = [/coca[\s-]?cola/i, /zen[uú]\b/i, /colanta/i, /rappi|didi\s*food|ifood|uber\s*eats/i, /d1[-_]?logo/i];
let fail = 0;
for (const dir of ['src', 'dist', 'public']) {
  for (const f of await walk(path.join(root, dir))) {
    if (bad.some((r) => r.test(path.basename(f)))) { console.log('✖ archivo con marca ajena:', f); fail++; }
    if (/\.(m?js|css|html)$/.test(f)) { const t = await readFile(f, 'utf8'); for (const r of bad) if (r.test(t)) { console.log(`✖ ${path.relative(root, f)} contiene ${r}`); fail++; } }
  }
}
for (const p of site.menu) for (const o of p.options || []) if (o.price === 0) { console.log('✖ precio 0 en', p.id); fail++; }
console.log(fail ? `✖ ${fail} problemas` : '✔ sin Coca-Cola, sin logos de terceros, sin precios en 0');
process.exit(fail ? 1 : 0);
