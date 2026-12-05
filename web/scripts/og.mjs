// Genera public/assets/og.png (1200×630) con Playwright, usando las fuentes y el logo del sitio.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const b64 = async (p) => (await readFile(path.join(root, p))).toString('base64');
const font = await b64('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2');
const logo = await b64('public/assets/logo-arte.webp');
const html = `<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font})}
body{margin:0;width:1200px;height:630px;background:#E8251C;display:flex;align-items:center;gap:40px;padding:0 70px;box-sizing:border-box;overflow:hidden;font-family:B}
.s{flex:none;width:400px;height:400px;border-radius:50%;background:#121012;display:grid;place-items:center;box-shadow:10px 10px 0 #121012}
.s div{width:330px;height:330px;border-radius:50%;background:#E8251C;border:4px solid #121012;display:grid;place-items:center}
.s img{width:270px}
h1{font-weight:800;font-stretch:75%;font-size:112px;line-height:.86;letter-spacing:-.03em;color:#FFF4E2;margin:0}
h1 b{display:block;color:#FFE01A;-webkit-text-stroke:4px #121012;paint-order:stroke fill;text-shadow:6px 6px 0 #121012}
svg{position:absolute;left:0;bottom:26px;width:1200px;height:40px}</style>
<div class="s"><div><img src="data:image/webp;base64,${logo}"></div></div><h1>La vida es mejor comiendo <b>perrito</b></h1>
<svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 20 Q22 0 45 20 T90 20 T135 20 T180 20 T225 20 T270 20 T315 20 T360 20 T405 20 T450 20 T495 20 T540 20 T585 20 T630 20 T675 20 T720 20 T765 20 T810 20 T855 20 T900 20 T945 20 T990 20 T1035 20 T1080 20 T1125 20 T1170 20 T1215 20" fill="none" stroke="#FFE01A" stroke-width="6" stroke-linecap="round"/></svg>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
await writeFile(path.join(root, 'public/assets/og.png'), await p.screenshot());
await b.close(); console.log('✔ public/assets/og.png');
