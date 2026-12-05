// 4 frames de presentación para los dueños: capturas ×2 montadas en tableros 2400×1500.
// Requiere el sitio servido en http://localhost:4173 (dist/). Uso: node scripts/frames.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', '..', 'presentacion');
const SHOTS = path.join(OUT, '_capturas');
fs.mkdirSync(SHOTS, { recursive: true });
const URL = 'http://localhost:4173/?nointro';

const settle = async (p, sel, offset = 0) => {
  await p.evaluate(([s, o]) => { const el = s ? document.querySelector(s) : null; scrollTo(0, el ? el.getBoundingClientRect().top + scrollY + o : 0); }, [sel, offset]);
  await p.waitForTimeout(1400);
  await p.evaluate(() => { document.getElementById('nav').classList.remove('hide'); document.querySelectorAll('[data-reveal],[data-lines],.sauce,.pol').forEach((e) => e.classList.add('in')); });
  await p.waitForTimeout(700);
};

(async () => {
  const b = await chromium.launch();
  // Escritorio
  const d = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await d.goto(URL, { waitUntil: 'networkidle' }); await d.waitForTimeout(1500);
  await d.screenshot({ path: `${SHOTS}/d-hero.png` });
  await settle(d, '#carta', -10); await d.screenshot({ path: `${SHOTS}/d-carta.png` });
  await settle(d, '#t-dom', -150); await d.screenshot({ path: `${SHOTS}/d-noche.png` });
  // Celular
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await m.goto(URL, { waitUntil: 'networkidle' }); await m.waitForTimeout(1500);
  await m.screenshot({ path: `${SHOTS}/m-hero.png` });
  await settle(m, '#cat-perritos', -170);
  await m.evaluate(() => { document.querySelector('[data-add="perrito"]').click(); document.querySelector('[data-add="perrito"]').click(); document.querySelector('[data-add="maicitos"]').click(); });
  await m.waitForTimeout(3000); await m.screenshot({ path: `${SHOTS}/m-carta.png` });
  await m.click('#obar'); await m.waitForTimeout(1200);
  await m.fill('#f-name', 'Camila'); await m.evaluate(() => document.activeElement.blur());
  await m.evaluate(() => document.querySelector('#com-f').scrollTo(0, 0)); await m.waitForTimeout(400);
  await m.screenshot({ path: `${SHOTS}/m-comanda.png` });

  // Tableros
  const font = (f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, '..', 'dist', 'fonts', f)).toString('base64')})`;
  const img = (f) => `data:image/png;base64,${fs.readFileSync(path.join(SHOTS, f)).toString('base64')}`;
  const css = `@font-face{font-family:B;src:${font('bricolage.woff2')};font-weight:200 800;font-stretch:75% 100%}@font-face{font-family:M;src:${font('spacemono-700.woff2')};font-weight:700}
  *{box-sizing:border-box}body{margin:0;width:2400px;height:1500px;overflow:hidden;font-family:B;display:grid;grid-template-rows:1fr auto;padding:110px 120px 80px}
  .cap{display:flex;align-items:baseline;justify-content:space-between;margin-top:56px}
  h1{margin:0;font-weight:800;font-stretch:80%;font-size:64px;letter-spacing:-.02em;line-height:1}
  p{margin:0;font:700 22px M;letter-spacing:.14em;text-transform:uppercase}
  .win{border:4px solid #121012;border-radius:28px;overflow:hidden;box-shadow:16px 16px 0 #121012;background:#121012;align-self:center;justify-self:center}
  .bar{height:44px;background:#121012;display:flex;gap:10px;align-items:center;padding:0 20px}.bar i{width:14px;height:14px;border-radius:50%;background:#3a363a}
  .win img{display:block;width:1780px}
  .phones{display:flex;gap:90px;justify-content:center;align-items:center}
  .ph{width:430px;border:12px solid #121012;border-radius:64px;overflow:hidden;box-shadow:16px 16px 0 #121012;background:#121012}.ph img{display:block;width:100%}
  .ph:nth-child(2){transform:translateY(-40px)}`;
  const board = (bg, ink, num, title, body) => `<style>${css}</style><body style="background:${bg};color:${ink}">${body}<div class="cap"><h1>${title}</h1><p>${num} · Los Perritos de Santa</p></div></body>`;
  const win = (f) => `<div class="win"><div class="bar"><i></i><i></i><i></i></div><img src="${img(f)}"></div>`;
  const boards = [
    ['01-inicio', board('#121012', '#FFF4E2', '01', 'La plancha prendida: el antojo desde el primer segundo', win('d-hero.png'))],
    ['02-la-carta', board('#E8251C', '#FFF4E2', '02', 'La carta que funciona como carrito', win('d-carta.png'))],
    ['03-domicilios', board('#FFF4E2', '#121012', '03', 'De noche, por la Vía El Placer', win('d-noche.png'))],
    ['04-celular', board('#FFE01A', '#121012', '04', 'En el celular: del antojo al pedido por WhatsApp', `<div class="phones"><div class="ph"><img src="${img('m-hero.png')}"></div><div class="ph"><img src="${img('m-carta.png')}"></div><div class="ph"><img src="${img('m-comanda.png')}"></div></div>`)],
  ];
  const bp = await b.newPage({ viewport: { width: 2400, height: 1500 } });
  for (const [name, html] of boards) {
    await bp.setContent(html); await bp.evaluate(() => document.fonts.ready); await bp.waitForTimeout(300);
    await bp.screenshot({ path: path.join(OUT, `frame-${name}.png`) });
  }
  await b.close();
  console.log('✔', fs.readdirSync(OUT).filter((f) => f.endsWith('.png')).join(', '));
})();
