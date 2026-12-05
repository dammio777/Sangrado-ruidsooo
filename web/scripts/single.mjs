// Empaqueta dist/ en un solo index.html autocontenido (fuentes, imágenes, CSS y JS en línea)
// para subirlo tal cual a GitHub (Pages). Solo og.png queda aparte: las redes no leen data URIs.
import { readFile, writeFile, readdir, mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist'), repo = path.dirname(root);
const mime = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml' };
const uri = async (rel) => `data:${mime[rel.split('.').pop()]};base64,${(await readFile(path.join(dist, rel))).toString('base64')}`;
const files = await readdir(dist);
let html = await readFile(path.join(dist, 'index.html'), 'utf8');
let css = await readFile(path.join(dist, files.find((f) => /^styles\..*\.css$/.test(f))), 'utf8');
const js = await readFile(path.join(dist, files.find((f) => /^app\..*\.js$/.test(f))), 'utf8');
// Yellowtail no se usa en la página: fuera
css = css.replace(/@font-face\{[^}]*yellowtail\.woff2[^}]*\}/, '');
for (const m of new Set(css.match(/url\((fonts\/[^)]+)\)/g) || [])) css = css.split(m).join(`url(${await uri(m.slice(4, -1))})`);
html = html.replace(/<link rel="preload" href="fonts\/[^"]+"[^>]*>/, '');
html = html.replace(/<link rel="stylesheet" href="styles\.[^"]+\.css">/, () => `<style>${css}</style>`);
html = html.replace(/<script (type="module" )?src="app\.[^"]+\.js"( defer)?><\/script>/, (m, mod) => `<script${mod ? ' type="module"' : ''}>${js.replace(/<\/script/gi, '<\\/script')}</script>`);
for (const rel of new Set(html.match(/(?<=(src|href)=")assets\/(?!og\.png)[^"]+/g) || [])) html = html.split(`"${rel}"`).join(`"${await uri(rel)}"`);
if (/(src|href)="(fonts|assets\/(?!og))|styles\.[0-9a-f]+\.css|app\.[0-9a-f]+\.js/.test(html)) throw new Error('quedó una referencia externa sin empaquetar');
await writeFile(path.join(repo, 'index.html'), html);
await mkdir(path.join(repo, 'assets'), { recursive: true });
await copyFile(path.join(dist, 'assets/og.png'), path.join(repo, 'assets/og.png'));
console.log(`✔ index.html autocontenido: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB (+ assets/og.png para redes)`);
