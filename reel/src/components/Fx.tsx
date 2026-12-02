import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { ease, lin, prog, rand, T } from "../lib/anim";
import { mono } from "./Type";

const C = T.color;

/* ------------------------------------------------------------------ */
/* Atmosphere — static print grain (DESIGN.md §4: one fixed layer,      */
/* overlay on wine, multiply on cream) + the listening-room lamp glow. */
/* ------------------------------------------------------------------ */
export const Grain: React.FC<{ light?: boolean; opacity?: number }> = ({ light, opacity }) => (
  <AbsoluteFill style={{ mixBlendMode: light ? "multiply" : "overlay", opacity: opacity ?? (light ? 0.05 : 0.09), pointerEvents: "none" }}>
    <Img src={staticFile("grain.png")} style={{ width: 1080, height: 1920 }} />
  </AbsoluteFill>
);

/** Warm lamp from the top-left + a soft floor shadow: depth without effects. */
export const Glow: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <AbsoluteFill
    style={{
      opacity,
      background: `radial-gradient(1100px 900px at 12% 4%, rgba(212,166,89,0.11), rgba(212,166,89,0) 70%), radial-gradient(1400px 900px at 50% 118%, rgba(28,10,13,0.45), rgba(28,10,13,0) 70%)`,
    }}
  />
);

/** Morning light for Side B. */
export const Daylight: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <AbsoluteFill
    style={{
      opacity,
      background: `radial-gradient(1000px 900px at 70% 22%, rgba(255,255,255,0.35), rgba(255,255,255,0) 70%), radial-gradient(1400px 700px at 50% 112%, rgba(92,26,36,0.08), rgba(92,26,36,0) 70%)`,
    }}
  />
);

/* ------------------------------------------------------------------ */
/* signal-scramble — the signature. Text resolves from static glyphs   */
/* to the real text, left to right (revealDelay .25).                  */
/* Plex Mono has no ░▒▓, so the static uses glyphs the font does have. */
/* ------------------------------------------------------------------ */
const GLYPHS = "/\\|—·:.×+";
export const scramble = (text: string, frame: number, at: number, dur = 27) => {
  const p = lin(frame, [at, at + dur], [0, 1]);
  if (p >= 1) return text;
  const tick = Math.floor(frame / 2);
  const shown = Math.max(0, (p - 0.25) / 0.75) * text.length;
  return text
    .split("")
    .map((ch, i) => {
      if (ch === " ") return " ";
      if (i < shown) return ch;
      if (p <= 0) return " ";
      return GLYPHS[Math.floor(rand(i * 7.7 + tick * 3.3) * GLYPHS.length)];
    })
    .join("");
};

export const ScrambleLabel: React.FC<{ text: string; at: number; dur?: number; style?: React.CSSProperties }> = ({ text, at, dur = 27, style }) => {
  const frame = useCurrentFrame();
  return (
    <div aria-label={text} style={{ ...mono, whiteSpace: "pre", ...style, opacity: lin(frame, [at, at + 2], [0, 1]) * ((style?.opacity as number) ?? 1) }}>
      {scramble(text.toUpperCase(), frame, at, dur)}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Disc — the record, v2: track bands (Side A has five tracks), a      */
/* sheen that never spins, optional 3D flip (rotateY) for A → B.       */
/* ------------------------------------------------------------------ */
export const Disc: React.FC<{
  cx: number;
  cy: number;
  r: number;
  rotation: number;
  opacity?: number;
  label?: React.ReactNode;
  labelColor?: string;
  labelInk?: string;
  flipY?: number; // degrees, 0–180
  tracks?: number;
}> = ({ cx, cy, r, rotation, opacity = 1, label = "CC", labelColor = C.brand, labelInk = C.light, flipY = 0, tracks = 5 }) => {
  const labelR = r * 0.33;
  const inner = labelR * 1.14;
  const outer = r * 0.955;
  // groove rings, with narrow, lighter gaps between tracks
  const gaps = Array.from({ length: tracks - 1 }, (_, i) => inner + ((outer - inner) * (i + 1)) / tracks + (rand(i + 4) - 0.5) * r * 0.03);
  const rings: React.ReactNode[] = [];
  const n = Math.round(r / 9);
  for (let i = 0; i < n; i++) {
    const rr = inner + ((outer - inner) * i) / (n - 1);
    if (gaps.some((g) => Math.abs(g - rr) < r * 0.012)) continue;
    rings.push(<circle key={i} r={rr} fill="none" stroke={C.brandDeep} strokeOpacity={0.35 + rand(i * 3.1) * 0.35} strokeWidth={1.1} />);
  }
  const showBack = flipY > 90;
  const labelNode = (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: T.font.display,
        fontStyle: "italic",
        fontWeight: 400,
        fontVariationSettings: "'SOFT' 100, 'opsz' 144",
        fontSize: labelR * 0.62,
        letterSpacing: "-0.04em",
        color: labelInk,
        transform: showBack ? "scaleX(-1)" : undefined,
      }}
    >
      {label}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, opacity, perspective: 1200 }}>
      <div style={{ position: "absolute", inset: 0, transform: `rotateY(${flipY}deg)` }}>
        <div style={{ position: "absolute", inset: 0, transform: `rotate(${rotation}deg)` }}>
          <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <radialGradient id={`dg${Math.round(r)}`}>
                <stop offset="0.3" stopColor={C.dark2} />
                <stop offset="1" stopColor={C.dark} />
              </radialGradient>
            </defs>
            <circle r={r} fill={`url(#dg${Math.round(r)})`} />
            <circle r={r - 1.5} fill="none" stroke="rgba(242,230,208,0.10)" strokeWidth={1.5} />
            {gaps.map((g, i) => (
              <circle key={`g${i}`} r={g} fill="none" stroke={C.dark2} strokeWidth={r * 0.018} />
            ))}
            {rings}
            <circle r={labelR * 1.07} fill="none" stroke={C.dark2} strokeWidth={labelR * 0.1} />
            <circle r={labelR} fill={labelColor} />
            <circle r={labelR * 0.86} fill="none" stroke={C.light} strokeOpacity={0.32} strokeWidth={1.5} strokeDasharray={`${labelR * 4.6} ${labelR * 0.8}`} />
            <circle r={labelR * 0.7} fill="none" stroke={C.accent} strokeOpacity={0.5} strokeWidth={1} />
            <circle cx={0} cy={-labelR * 0.78} r={labelR * 0.035} fill={C.accent} />
          </svg>
        </div>
        {labelNode}
      </div>
      {/* sheen: static, white ≤ 10 %; it does NOT spin with the record */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          transform: `scaleX(${Math.abs(Math.cos((flipY * Math.PI) / 180))})`,
          background: `conic-gradient(from 25deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.10) 28deg, rgba(255,255,255,0) 62deg, rgba(255,255,255,0) 185deg, rgba(255,255,255,0.08) 212deg, rgba(255,255,255,0) 246deg)`,
          WebkitMaskImage: `radial-gradient(circle, transparent ${labelR * 1.12}px, black ${labelR * 1.16}px)`,
          maskImage: `radial-gradient(circle, transparent ${labelR * 1.12}px, black ${labelR * 1.16}px)`,
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Sleeve — a '70s cover, printed on cream paper or deep wine.         */
/* ------------------------------------------------------------------ */
export const Sleeve: React.FC<{
  x: number;
  y: number;
  size: number;
  tone?: "cream" | "wine" | "deep";
  rotateX?: number;
  scale?: number;
  shadow?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ x, y, size, tone = "cream", rotateX = 0, scale = 1, shadow = 1, children, style }) => {
  const bg = tone === "cream" ? C.light2 : tone === "wine" ? C.brand : C.brandDeep;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, perspective: 1400, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: T.radius.card,
          background: bg,
          transformOrigin: "50% 100%",
          transform: `rotateX(${rotateX}deg) scale(${scale})`,
          boxShadow: `inset 0 0 0 1px ${tone === "cream" ? "rgba(255,255,255,0.35)" : "rgba(242,230,208,0.09)"}, 0 2px 4px rgba(28,10,13,${0.12 * shadow}), 0 40px 80px -24px rgba(28,10,13,${0.7 * shadow})`,
          overflow: "hidden",
        }}
      >
        <Grain light={tone === "cream"} opacity={tone === "cream" ? 0.12 : 0.1} />
        {children}
      </div>
    </div>
  );
};

/* Brass screws in panel corners (DESIGN.md §4 "brass detail"). */
export const Screws: React.FC<{ w: number; h: number; inset?: number }> = ({ w, h, inset = 22 }) => (
  <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
    {[
      [inset, inset],
      [w - inset, inset],
      [inset, h - inset],
      [w - inset, h - inset],
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}>
        <circle r={7} fill={C.accent} opacity={0.9} />
        <line x1={-5} x2={5} stroke={C.brandDeep} strokeWidth={1.6} />
      </g>
    ))}
  </svg>
);

/* ------------------------------------------------------------------ */
/* VU meter — cream face, wine red zone, needle with damped overshoot. */
/* ------------------------------------------------------------------ */
export const VUMeter: React.FC<{ x: number; y: number; w: number; value: number; peak: number; caption: string }> = ({ x, y, w, value, peak, caption }) => {
  const h = w * 0.62;
  const cx = w / 2;
  const cy = h * 0.98;
  const R = w * 0.43;
  const a0 = -48;
  const a1 = 48;
  const ang = a0 + (a1 - a0) * value;
  const marks = [
    ["−20", 0],
    ["−10", 0.28],
    ["−5", 0.5],
    ["−3", 0.6],
    ["0", 0.76],
    ["+3", 1],
  ] as const;
  const pt = (t: number, rr: number) => {
    const a = ((a0 + (a1 - a0) * t - 90) * Math.PI) / 180;
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
  };
  const arc = (t0: number, t1: number, rr: number) => {
    const [x0, y0] = pt(t0, rr);
    const [x1, y1] = pt(t1, rr);
    return `M${x0},${y0} A${rr},${rr} 0 0 1 ${x1},${y1}`;
  };
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h + 110 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: T.radius.panel, background: C.brandDeep, boxShadow: `inset 0 0 0 1px rgba(212,166,89,0.35), 0 30px 60px -24px rgba(0,0,0,0.6)` }} />
      <Screws w={w} h={h + 110} />
      <div style={{ position: "absolute", left: 40, top: 40, width: w - 80, height: h - 40, borderRadius: 10, overflow: "hidden", background: `radial-gradient(120% 90% at 50% 100%, ${C.light} 0%, ${C.light2} 100%)` }}>
        <svg width={w - 80} height={h - 40} viewBox={`40 40 ${w - 80} ${h - 40}`} style={{ position: "absolute", inset: 0 }}>
          <path d={arc(0, 1, R)} fill="none" stroke={C.dark} strokeWidth={2} />
          <path d={arc(0.76, 1, R - 6)} fill="none" stroke={C.brand} strokeWidth={12} />
          {Array.from({ length: 21 }, (_, i) => {
            const t = i / 20;
            const [x0, y0] = pt(t, R);
            const [x1, y1] = pt(t, R + (i % 5 === 0 ? 20 : 11));
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={t > 0.76 ? C.brand : C.dark} strokeWidth={i % 5 === 0 ? 2.4 : 1.4} />;
          })}
          {marks.map(([m, t]) => {
            const [tx, ty] = pt(t, R + 52);
            return (
              <text key={m} x={tx} y={ty + 10} textAnchor="middle" fontFamily={T.font.accent} fontWeight={500} fontSize={28} fill={t > 0.76 ? C.brand : C.dark}>
                {m}
              </text>
            );
          })}
          <text x={cx} y={cy - R * 0.36} textAnchor="middle" fontFamily={T.font.display} fontStyle="italic" fontSize={64} fill={C.brand} style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}>
            VU
          </text>
          <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
            <line x1={0} y1={0} x2={0} y2={-R - 14} stroke={C.dark} strokeWidth={3} strokeLinecap="round" />
          </g>
          <circle cx={cx} cy={cy} r={22} fill={C.dark} />
        </svg>
      </div>
      {/* peak lamp — the one ámbar element on this screen */}
      <div style={{ position: "absolute", right: 64, top: h + 30, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ ...mono, fontSize: 28, color: T.surface.brand.muted }}>Peak</div>
        <div style={{ width: 20, height: 20, borderRadius: 10, background: C.accent2, opacity: 0.18 + 0.82 * peak, boxShadow: `0 0 ${18 * peak}px rgba(232,100,58,${0.8 * peak})` }} />
      </div>
      <div style={{ ...mono, position: "absolute", left: 64, top: h + 30, fontSize: 28, color: C.light }}>{caption}</div>
    </div>
  );
};

/** Procedural level 0–1 that kicks on every beat (18 f at 100 BPM) and decays. */
export const level = (frame: number, seed = 1) => {
  const beat = 18;
  const ph = frame % beat;
  const kick = Math.exp(-ph / 5) * (0.75 + rand(Math.floor(frame / beat) * 3.1 + seed) * 0.35);
  const body = 0.45 + 0.12 * Math.sin(frame * 0.21 + seed) + 0.08 * Math.sin(frame * 0.53);
  return Math.max(0, Math.min(1, body * 0.6 + kick * 0.45));
};

/* ------------------------------------------------------------------ */
/* Marquee band — DESIGN.md §6: two tracks, record separators.         */
/* ------------------------------------------------------------------ */
export const MiniDisc: React.FC<{ size: number; rotation: number }> = ({ size, rotation }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ display: "inline-block", verticalAlign: "middle", transform: `rotate(${rotation}deg)` }}>
    <circle r={50} fill={C.dark} />
    {[44, 38, 32, 26].map((r) => (
      <circle key={r} r={r} fill="none" stroke={C.brandDeep} strokeWidth={1.5} />
    ))}
    <circle r={17} fill={C.accent} />
    <circle cy={-11} r={2.5} fill={C.dark} />
  </svg>
);

export const MarqueeTrack: React.FC<{
  items: React.ReactNode[];
  y: number;
  speed: number;
  style: React.CSSProperties;
  sep: number;
  rotation: number;
  offset?: number;
}> = ({ items, y, speed, style, sep, rotation, offset = 0 }) => {
  const frame = useCurrentFrame();
  const unit = (
    <>
      {items.map((it, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: sep * 0.55, marginRight: sep * 0.55 }}>
          {it}
          <MiniDisc size={sep} rotation={frame * 6 + i * 40} />
        </span>
      ))}
    </>
  );
  const x = offset + frame * speed;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, overflow: "visible", whiteSpace: "nowrap", transform: `rotate(${rotation}deg)` }}>
      <div style={{ ...style, display: "inline-block", transform: `translateX(${x}px)` }}>
        {unit}
        {unit}
        {unit}
      </div>
    </div>
  );
};

/* Small helpers re-exported for scenes. */
export { ease, prog, lin };
