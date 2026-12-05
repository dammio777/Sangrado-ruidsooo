// Tokens §10.5 de DESIGN.md + piezas de marca para el video.
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, continueRender, delayRender } from 'remotion';
import { symbols } from './icons.mjs';

export const T = {
  fps: 30, size: [1080, 1920],
  color: { brand: '#E8251C', brandDeep: '#B5140E', brandSoft: '#F08A78', light: '#FFF4E2', light2: '#F3C26A', dark: '#121012', dark2: '#1E1B1F', accent: '#FFE01A', accent2: '#7B3FCF' },
  font: { display: 'Bricolage Grotesque', accent: 'Space Mono', body: 'Figtree' },
  ease: { out: [0.16, 1, 0.3, 1], outSoft: [0.22, 1, 0.36, 1], inOut: [0.65, 0, 0.35, 1], drip: [0.3, 0, 0.2, 1], slapOvershoot: 1.6 },
  frames: { revealUp: 27, maskLines: 30, stagger: 3, scramble: 21, drawLine: 27, circleReveal: 27, stickerSlap: 14, fadeThrough: 10, moodChange: 45, wordRotator: 48 },
  spinDegPerFrame: 1.2, safe: { x: [72, 940], y: [220, 1500] }, minTextPx: 28,
};
const C = T.color;
export const E = {
  out: Easing.bezier(...T.ease.out), outSoft: Easing.bezier(...T.ease.outSoft), inOut: Easing.bezier(...T.ease.inOut),
  drip: Easing.bezier(...T.ease.drip), slap: Easing.out(Easing.back(T.ease.slapOvershoot)),
};
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
export const p = (f, a, b, ease = E.out) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease });

// Fuentes self-hosted
const handle = typeof window !== 'undefined' ? delayRender('fuentes') : null;
if (typeof window !== 'undefined') {
  const faces = [
    new FontFace('Bricolage Grotesque', `url(${staticFile('bricolage.woff2')})`, { weight: '200 800', stretch: '75% 100%' }),
    new FontFace('Space Mono', `url(${staticFile('spacemono-700.woff2')})`, { weight: '700' }),
    new FontFace('Figtree', `url(${staticFile('figtree.woff2')})`, { weight: '300 900' }),
  ];
  Promise.all(faces.map((f) => f.load().then((l) => document.fonts.add(l)))).then(() => continueRender(handle)).catch(() => continueRender(handle));
}

export const Symbols = () => <div style={{ position: 'absolute', width: 0, height: 0 }} dangerouslySetInnerHTML={{ __html: symbols }} />;
export const Icon = ({ id, style }) => <svg style={style}><use href={`#i-${id}`} /></svg>;

export const display = (size, extra = {}) => ({ fontFamily: T.font.display, fontWeight: 800, fontStretch: '75%', fontSize: size, lineHeight: 0.88, letterSpacing: '-0.03em', ...extra });
export const mono = (size, extra = {}) => ({ fontFamily: T.font.accent, fontWeight: 700, fontSize: size, letterSpacing: '0.12em', textTransform: 'uppercase', ...extra });
export const outline = (w = 4) => ({ WebkitTextStroke: `${w}px ${C.dark}`, paintOrder: 'stroke fill', textShadow: `6px 6px 0 ${C.dark}` });

// sticker-slap: scale 1.18→1, rot ±8→±2, opacity 0→1, 14 C; sombra 2 C después
export const slap = (f, start, finalDeg = -2) => {
  const k = p(f, start, start + T.frames.stickerSlap, E.slap);
  const o = interpolate(f, [start, start + 4], [0, 1], clamp);
  const sh = interpolate(f, [start + 2, start + 6], [0, 1], clamp);
  return { transform: `scale(${1.18 - 0.18 * k}) rotate(${finalDeg * 4 - finalDeg * 3 * k}deg)`, opacity: o, '--sh': sh };
};

// mask-lines: cada línea sube desde abajo de su máscara
export const MaskLines = ({ lines, start = 0, style, lineStyle }) => {
  const f = useCurrentFrame();
  return (
    <div style={style}>
      {lines.map((l, i) => {
        const k = p(f, start + i * T.frames.stagger, start + i * T.frames.stagger + T.frames.maskLines);
        return <div key={i} style={{ overflow: 'hidden', paddingBottom: '0.08em', marginBottom: '-0.08em' }}><div style={{ transform: `translateY(${(1 - k) * 110}%)`, ...lineStyle?.(i) }}>{l}</div></div>;
      })}
    </div>
  );
};
export const RevealUp = ({ start = 0, children, style }) => {
  const f = useCurrentFrame(); const k = p(f, start, start + T.frames.revealUp);
  return <div style={{ ...style, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}>{children}</div>;
};
// sizzle-scramble
const GL = '*·°~+';
export const Scramble = ({ text, start = 0, dur = T.frames.scramble, style }) => {
  const f = useCurrentFrame(); const k = p(f, start, start + dur, (x) => x);
  const n = Math.floor(text.length * k);
  const s = text.slice(0, n) + [...text.slice(n)].map((c, i) => (c === ' ' ? ' ' : GL[(i * 7 + f) % 5])).join('');
  return <div style={style}>{f < start ? '' : s}</div>;
};

// Zigzag de mostaza (sauce-draw)
export const zigPath = (w, h, amp, step) => { let d = `M0 ${h / 2}`; for (let x = 0, up = true; x < w; x += step / 2, up = !up) d += ` Q${x + step / 4} ${up ? h / 2 - amp * 2 : h / 2 + amp * 2} ${x + step / 2} ${h / 2}`; return d; };
export const Zigzag = ({ draw = 1, y, color = C.accent, w = 1080, amp = 16, step = 120, stroke = 12, style }) => (
  <svg width={w} height={amp * 4 + stroke} viewBox={`0 0 ${w} ${amp * 4 + stroke}`} style={{ position: 'absolute', left: 0, top: y, overflow: 'visible', ...style }}>
    <path d={zigPath(w, amp * 4 + stroke, amp, step)} pathLength={1} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - draw} />
  </svg>
);

// Sticker circular: el anillo gira a 1,2 °/C; el círculo y su contenido no.
export const Sticker = ({ size, children, text = 'LOS PERRITOS DE SANTA · VÍA EL PLACER · SANTA ELENA · ', style, shadow = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: '50%', background: C.dark, boxShadow: `${12 * shadow}px ${12 * shadow}px 0 ${C.dark}`, ...style }}>
      <svg viewBox="0 0 200 200" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', transform: `rotate(${f * T.spinDegPerFrame}deg)` }}>
        <defs><path id="ring" d="M100 100m-84 0a84 84 0 1 1 168 0a84 84 0 1 1-168 0" /></defs>
        <text style={{ font: `700 13.5px ${T.font.accent}`, letterSpacing: '0.08em' }} fill={C.accent}><textPath href="#ring" textLength="520" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
      <div style={{ position: 'absolute', inset: '13%', borderRadius: '50%', background: C.brand, border: `6px solid ${C.dark}`, overflow: 'hidden', display: 'grid', placeItems: 'center' }}>{children}</div>
    </div>
  );
};

export const Logo = ({ width = 600, style }) => <Img src={staticFile('logo-arte.webp')} style={{ width, ...style }} />;
export const Mascot = ({ width = 360, style }) => <Img src={staticFile('mascota.webp')} style={{ width, ...style }} />;

// Trama de impresión estática (4 %)
export const Trama = () => <AbsoluteFill style={{ opacity: 0.045, background: `radial-gradient(circle, ${C.dark} 1.6px, transparent 2px) 0 0/10px 10px`, pointerEvents: 'none' }} />;
