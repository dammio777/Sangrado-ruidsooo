// Una composición por escena (brief §2). Sin material real → gráfica de marca.
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { T, E, C as _C, clamp, p, slap, MaskLines, RevealUp, Scramble, Zigzag, Sticker, Logo, Mascot, Icon, display, mono, outline, zigPath, Trama } from './brand.jsx';

const C = T.color;

// Gotas de mostaza (partículas balísticas, semilla fija): salen con el sticker-slap
export const Drops = ({ start, x0 = 540, y0 = 900, n = 8, seed = 3 }) => {
  const f = useCurrentFrame(); const t = f - start; if (t < 0 || t > 40) return null;
  let s0 = seed * 9301 + 49297; const rnd = () => ((s0 = (s0 * 16807) % 2147483647) / 2147483647);
  return <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>{Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 2.4, v = 26 + rnd() * 18, r = 10 + rnd() * 12;
    const x = x0 + Math.cos(a) * v * t, y = y0 + Math.sin(a) * v * t + 1.6 * t * t;
    const o = interpolate(t, [0, 2, 30, 40], [0, 1, 1, 0], clamp);
    return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.25} fill={C.accent} stroke={C.dark} strokeWidth="5" opacity={o} />;
  })}</svg>;
};
// Cámara: empuje lento de toda la escena (1 → 1,035)
export const Push = ({ children, amount = 0.035 }) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const k = interpolate(f, [0, durationInFrames], [1, 1 + amount], { ...clamp, easing: E.inOut });
  return <AbsoluteFill style={{ transform: `scale(${k})` }}>{children}</AbsoluteFill>;
};
const SX = T.safe.x[0];
const W = T.safe.x[1] - T.safe.x[0];

/* 0 · Plancha (T1) — 24 C: círculo rojo se abre, logo sticker-slap en C 10, zigzag sauce-draw */
export const S0Plancha = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, 18], [0, 1250], { ...clamp, easing: E.out });
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <AbsoluteFill style={{ background: C.brand, clipPath: `circle(${r}px at 50% 46%)` }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', top: -120 }}>
        <div style={{ ...slap(f, 10, -2), filter: 'drop-shadow(8px 8px 0 #121012)' }}><Logo width={700} /></div>
      </AbsoluteFill>
      <Zigzag y={1290} draw={p(f, 6, 24, E.drip)} />
      <Drops start={10} y0={760} n={7} />
      <Trama />
    </AbsoluteFill>
  );
};

/* 1 · Gancho (T3) — 66 C: queso a pantalla completa + "La vida es mejor…" resuelto antes de C 30 local (1,8 s abs) */
export const S1Gancho = ({ quesoSrc }) => {
  const f = useCurrentFrame();
  const stretch = interpolate(f, [0, 64], [0.5, 1.06], { ...clamp, easing: E.drip });
  const sway = Math.sin(f / 9) * 6;
  return (
    <AbsoluteFill style={{ background: quesoSrc ? C.dark : C.brand }}>
      {quesoSrc ? <OffthreadVideo src={staticFile(quesoSrc)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (
        // Sin la toma: queso que se estira desde arriba (gráfica de marca), dos capas con paralaje
        <>
          <svg viewBox="0 0 1080 1100" preserveAspectRatio="none" style={{ position: 'absolute', left: -40, top: 0, width: 1160, height: 1100, transformOrigin: 'top', transform: `scaleY(${stretch * 0.86}) translateX(${-sway}px)`, opacity: 0.55 }}>
            <path d="M0 0h1080v300c-50 0-40 260-110 260s-40-380-120-380-50 300-120 300-60-200-130-200-40 420-120 420-60-560-130-560-40 260-110 260-60-150-120-150V0z" fill={C.light2} />
          </svg>
          <svg viewBox="0 0 1080 1100" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1100, transformOrigin: 'top', transform: `scaleY(${stretch}) translateX(${sway}px)` }}>
            <path d="M0 0h1080v240c-40 0-50 120-95 120s-35-200-90-200-55 520-120 520-50-460-110-460-45 260-100 260-50-330-110-330-60 640-130 640-55-520-120-520-45 190-95 190-45-260-110-260V0z" fill={C.light2} stroke={C.dark} strokeWidth="8" />
          </svg>
        </>
      )}
      <AbsoluteFill style={{ background: `linear-gradient(transparent 48%, ${C.dark}e6 72%)` }} />
      <MaskLines start={0} lines={['La vida', 'es mejor…']} style={{ position: 'absolute', left: SX, top: 1180, width: W }} lineStyle={() => ({ ...display(200), color: C.light })} />
      <Trama />
    </AbsoluteFill>
  );
};

/* 2 · Comiendo… (T2) — palabra al pulso; en cada cambio, el producto dentro del sticker */
const WORDS = [['perrito', 'perrito'], ['hamburguesa', 'hamburguesa'], ['chuzo', 'chuzo'], ['maicitos', 'mazorca']];
export const S2Comiendo = ({ per = 48, words = 4, media = {} }) => {
  const f = useCurrentFrame();
  const i = Math.min(words - 1, Math.floor(f / per)); const lf = f - i * per;
  const [word, ic] = WORDS[i];
  const inK = p(lf, 0, 8, E.out);
  const outK = i < words - 1 ? p(lf, per - 5, per, E.inOut) : 0;
  return (
    <AbsoluteFill style={{ background: C.brand }}>
      <AbsoluteFill style={{ alignItems: 'center', top: 250 }}>
        <Sticker size={760}>
          {media[word] ? <OffthreadVideo src={staticFile(media[word])} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <div style={{ ...slap(lf, 0, [-3, 2, -2, 3][i]), opacity: 1, width: 470, height: 340 }}><Icon id={ic} style={{ width: '100%', height: '100%', filter: 'drop-shadow(8px 8px 0 #121012)' }} /></div>}
        </Sticker>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: SX, top: 1150, width: W }}>
        <div style={{ ...display(120), color: C.light }}>comiendo</div>
        <div style={{ overflow: 'hidden', height: 190, marginTop: 10 }}>
          <div style={{ ...display(word.length > 8 ? 170 : 200), color: C.accent, ...outline(6), transform: `translateY(${(1 - inK) * 140 - outK * 140}%)`, opacity: 1 - outK, whiteSpace: 'nowrap' }}>{word}</div>
        </div>
      </div>
      <Trama />
    </AbsoluteFill>
  );
};

/* 3 · La carta (T5) — 4 stickers con slap escalonado 6 C; sin precios (no confirmados) */
const CATS = [['Perritos', 'perrito'], ['Hamburguesas', 'hamburguesa'], ['Chuzos', 'chuzo'], ['Maicitos', 'mazorca']];
export const S3Carta = ({ prices = null }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.light }}>
      <MaskLines start={0} lines={['La carta']} style={{ position: 'absolute', left: SX, top: 300, width: W }} lineStyle={() => ({ ...display(190), color: C.dark })} />
      <div style={{ position: 'absolute', left: SX, top: 640, width: W, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
        {CATS.map(([name, ic], k) => (
          <div key={name} style={{ ...slap(f, 16 + k * 6, [-3, 2, 2, -2][k]), background: C.light2, border: `5px solid ${C.dark}`, borderRadius: 30, boxShadow: `10px 10px 0 ${C.dark}`, padding: '28px 20px 24px', display: 'grid', gap: 14, justifyItems: 'center', position: 'relative' }}>
            <Icon id={ic} style={{ width: 300, height: 220 }} />
            <div style={{ ...display(name.length > 9 ? 58 : 68, { fontStretch: '80%' }), color: C.dark }}>{name}</div>
            {prices?.[k] ? <div style={{ position: 'absolute', top: -24, right: -16, width: 130, height: 130, borderRadius: '50%', background: C.brandDeep, color: C.light, border: `4px solid ${C.dark}`, display: 'grid', placeItems: 'center', transform: 'rotate(8deg)', ...mono(30, { letterSpacing: 0 }) }}>{prices[k]}</div> : null}
          </div>
        ))}
      </div>
      <Zigzag y={1500} color={C.brandDeep} draw={p(f, 30, 57, E.drip)} />
      <Trama />
    </AbsoluteFill>
  );
};

/* 4 · El local (T2) — sin tomas: mural amarillo y negro ↔ pin en la vía, 2 cortes al pulso */
export const S4Local = ({ media = {} }) => {
  const f = useCurrentFrame();
  const cut = f < 48 ? 0 : f < 80 ? 1 : 2;
  const panel = { position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, overflow: 'hidden' };
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {media.caja && cut === 0 ? <OffthreadVideo src={staticFile(media.caja)} muted style={{ ...panel, objectFit: 'cover' }} /> : cut !== 1 ? (
        <div style={{ ...panel, background: `repeating-linear-gradient(-45deg, ${C.accent} 0 70px, ${C.dark} 70px 140px)` }}>
          <div style={{ position: 'absolute', left: 300, top: 180, width: 480, height: 480, borderRadius: '50%', background: C.brand, border: `8px solid ${C.dark}`, boxShadow: `14px 14px 0 ${C.dark}`, display: 'grid', placeItems: 'end center', overflow: 'hidden' }}><Mascot width={330} style={{ marginBottom: -40 }} /></div>
        </div>
      ) : (
        <div style={{ ...panel, background: C.dark2 }}>
          <svg viewBox="0 0 1080 1080" style={{ position: 'absolute', inset: 0 }}>
            <path d="M-40 980C200 980 260 700 520 700S820 820 1120 420" fill="none" stroke="#3a363a" strokeWidth="90" strokeLinecap="round" />
            <path d="M-40 980C200 980 260 700 520 700S820 820 1120 420" fill="none" stroke={C.light} strokeOpacity=".4" strokeWidth="6" strokeDasharray="30 34" />
          </svg>
          <div style={{ position: 'absolute', left: 430, top: 400, ...slap(f, 48, 0) }}><Icon id="pin" style={{ width: 220, height: 286 }} /></div>
        </div>
      )}
      <AbsoluteFill style={{ background: `linear-gradient(transparent 38%, ${C.dark} 58%)` }} />
      <Scramble text="SANTA ELENA · VÍA EL PLACER" start={2} style={{ position: 'absolute', left: SX, top: 1150, ...mono(36), color: C.accent }} />
      <RevealUp start={8} style={{ position: 'absolute', left: SX, top: 1220, width: W }}>
        <div style={{ ...display(176), color: C.light }}>Al frente<br />del D1</div>
      </RevealUp>
      <Trama />
    </AbsoluteFill>
  );
};

/* 5 · Cae la noche (T7) — cruce rojo → negro por opacidad (45 C); el zigzag se vuelve la línea de la vía */
export const S5Noche = () => {
  const f = useCurrentFrame();
  const night = interpolate(f, [0, T.frames.moodChange], [0, 1], { ...clamp, easing: E.inOut });
  const amp = interpolate(f, [8, 44], [18, 0], { ...clamp, easing: E.inOut });
  return (
    <AbsoluteFill style={{ background: C.brand }}>
      <AbsoluteFill style={{ background: C.dark, opacity: night }} />
      <svg viewBox="0 0 1080 200" style={{ position: 'absolute', left: 0, top: 860, width: 1080, height: 200 }}>
        <path d={zigPath(1080, 200, amp, 120)} fill="none" stroke={C.accent} strokeWidth="12" strokeLinecap="round" strokeDasharray={f > 30 ? '34 30' : 'none'} />
      </svg>
    </AbsoluteFill>
  );
};

/* 6 · Domicilios (T8) — vía de noche al 50 % bajo degradado + ruta de mostaza con moto */
const ROUTE = 'M140 1500C330 1500 360 1180 560 1180S780 1300 840 1010 980 760 960 560';
export const S6Domicilio = ({ delivery = true, viaSrc, viaImg }) => {
  const f = useCurrentFrame();
  const k = p(f, 10, 100, E.inOut);
  // posición de la moto aproximada sobre la curva (muestreo)
  const pt = React.useMemo(() => {
    if (typeof document === 'undefined') return [];
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path'); el.setAttribute('d', ROUTE);
    const L = el.getTotalLength(); return Array.from({ length: 101 }, (_, i) => el.getPointAtLength((L * i) / 100));
  }, []);
  const m = pt[Math.round(k * 100)] || { x: 140, y: 1500 };
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {viaSrc ? <OffthreadVideo src={staticFile(viaSrc)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} /> : viaImg ? (
        <Img src={staticFile(viaImg)} style={{ position: 'absolute', inset: 0, width: 1080, height: 1920, objectFit: 'cover', objectPosition: '62% 50%', opacity: 0.55, filter: 'blur(2px) saturate(1.1)', transform: `scale(${1.08 + 0.1 * p(f, 0, 128, E.inOut)})` }} />
      ) : (
        <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity: 0.9 }}>
          {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 131) % 700 + 40} r={i % 3 ? 2.5 : 4} fill={C.light} opacity=".5" />)}
          <path d="M0 900C200 760 400 860 560 760S880 700 1080 620V1920H0z" fill={C.dark2} />
          <path d="M0 1200C240 1080 420 1160 620 1060S900 1000 1080 960V1920H0z" fill="#262227" />
          <path d={ROUTE} fill="none" stroke="#3a363a" strokeWidth="56" strokeLinecap="round" />
          <path d={ROUTE} fill="none" stroke={C.light} strokeOpacity=".35" strokeWidth="5" strokeDasharray="22 26" />
        </svg>
      )}
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        {delivery ? <path d={ROUTE} pathLength={1} fill="none" stroke={C.accent} strokeWidth="14" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - k} /> : null}
        <use href="#i-pin" x="80" y="1380" width="120" height="156" />
        {delivery ? <use href="#i-casa" x="900" y="460" width="120" height="120" /> : null}
        {delivery ? <g transform={`translate(${m.x} ${m.y})`}><use href="#i-moto" x="-70" y="-90" width="140" height="98" /></g> : null}
      </svg>
      <AbsoluteFill style={{ background: `linear-gradient(${C.dark} 8%, ${C.dark}99 30%, transparent 48%)` }} />
      <MaskLines start={0} lines={['¿Pereza', 'de salir?']} style={{ position: 'absolute', left: SX, top: 230, width: W }} lineStyle={() => ({ ...display(140), color: C.light })} />
      <RevealUp start={24} style={{ position: 'absolute', left: SX, top: 520, width: W }}>
        <div style={{ ...display(140), color: C.accent }}>{delivery ? 'Te lo llevamos.' : 'Pide y recoge.'}</div>
      </RevealUp>
      <Trama />
    </AbsoluteFill>
  );
};

/* 7b · "No dejes para mañana lo que puedes comerte hoy." — pieza real de la marca.
   Cada renglón sube por su máscara al pulso (8 C), la mascota asoma con un rebote y levanta el pulgar. */
const PIECE = { w: 675, h: 901, k: 1.4, lines: [[21, 119], [127, 215], [226, 300], [316, 396]], mascot: [440, 901] };
export const S7NoDejes = () => {
  const f = useCurrentFrame();
  const { k } = PIECE; const W0 = PIECE.w * k, left = (1080 - W0) / 2, top = 400;
  const win = ([y0, y1], dy, key, rot = 0, at = top + y0 * k) => (
    <div key={key} style={{ position: 'absolute', left, top: at, width: W0, height: (y1 - y0) * k, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: `translateY(${dy}px) rotate(${rot}deg)`, transformOrigin: '50% 100%' }}>
        <Img src={staticFile('no-dejes.png')} style={{ position: 'absolute', left: 0, top: -y0 * k, width: W0, height: PIECE.h * k }} />
      </div>
    </div>
  );
  const peek = interpolate(f, [40, 56], [1, 0], { ...clamp, easing: E.slap });
  const thumb = interpolate(f, [56, 64], [0, -3], { ...clamp, easing: E.out });
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {PIECE.lines.map((r, i) => win(r, (1 - p(f, i * 8, i * 8 + 22)) * (r[1] - r[0]) * k * 1.1, i))}
      {win(PIECE.mascot, peek * (PIECE.mascot[1] - PIECE.mascot[0]) * k * 0.85, 'm', thumb, 1920 - (PIECE.mascot[1] - PIECE.mascot[0]) * k)}
      <Trama />
    </AbsoluteFill>
  );
};

/* 8 · Cierre (T11) — logo slap, textos, la mascota asoma y levanta el pulgar; anillo a 1,2 °/C */
export const S8Cierre = ({ openingDate = null }) => {
  const f = useCurrentFrame();
  const peek = interpolate(f, [34, 52], [100, 18], { ...clamp, easing: E.slap });
  const thumb = interpolate(f, [52, 60], [0, -4], { ...clamp, easing: E.out });
  return (
    <AbsoluteFill style={{ background: C.brand }}>
      <AbsoluteFill style={{ alignItems: 'center', top: 230 }}>
        <div style={slap(f, 0, -2)}><Sticker size={620}><Logo width={430} /></Sticker></div>
      </AbsoluteFill>
      <Drops start={2} y0={540} n={9} seed={11} />
      <MaskLines start={10} lines={['Pide por', 'WhatsApp']} style={{ position: 'absolute', left: SX, top: 930, width: W }} lineStyle={(i) => ({ ...display(150), color: i ? C.accent : C.light, ...(i ? outline(5) : {}) })} />
      <RevealUp start={22} style={{ position: 'absolute', left: SX, top: 1240, width: W }}>
        <div style={{ display: 'inline-block', background: C.dark, color: C.accent, borderRadius: 999, padding: '18px 34px', ...mono(64, { letterSpacing: '0.02em' }) }}>300 902 7818</div>
        <div style={{ marginTop: 26, fontFamily: T.font.body, fontWeight: 800, fontSize: 52, color: C.light }}>@losperritosdesanta</div>
        {openingDate ? <div style={{ marginTop: 18, ...display(64), color: C.light }}>¡Gran apertura! {openingDate}</div> : null}
      </RevealUp>
      <div style={{ position: 'absolute', right: 60, bottom: 0, height: 420, width: 360, overflow: 'hidden' }}>
        <div style={{ transform: `translateY(${peek}%) rotate(${thumb}deg)`, transformOrigin: '50% 100%' }}><Mascot width={360} /></div>
      </div>
      <Trama />
    </AbsoluteFill>
  );
};
