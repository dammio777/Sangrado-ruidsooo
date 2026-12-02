import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, exitOpacity, lin, prog, T } from "../lib/anim";
import { Icon, Layers, Tonearm, Wave, wavePoints } from "../components/Graphics";
import { Accent, body, display, MaskLines, RevealUp } from "../components/Type";
import { Daylight, Disc, Glow, Grain, ScrambleLabel } from "../components/Fx";
import { content, extra } from "../content";
import { SceneProps, onRecord, spinDown } from "./common";

const C = T.color;
const S = T.surface;

export const SUN = { cx: 560, cy: 640, r: 330 };
const MOUNT_Y = 1880;

const mixHex = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
};

/* The sun: the record circle reborn as morning — its rings breathe outwards. */
const Sun: React.FC<{ cx: number; cy: number; r: number; opacity?: number; scale?: number; t: number }> = ({ cx, cy, r, opacity = 1, scale = 1, t }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity }}>
    <defs>
      <radialGradient id="sunfill">
        <stop offset="0" stopColor="#F6EBD6" />
        <stop offset="1" stopColor={C.light2} />
      </radialGradient>
      <clipPath id="sunclip">
        <circle r={r} />
      </clipPath>
    </defs>
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle r={r} fill="url(#sunfill)" />
      <g clipPath="url(#sunclip)">
        {Array.from({ length: 9 }, (_, i) => {
          const f = (((i + t * 0.006) % 9) + 9) % 9;
          const rr = r * (0.22 + f * 0.095);
          return <circle key={i} r={rr} fill="none" stroke={C.brand} strokeOpacity={0.16 * Math.min(1, f, 9 - f)} strokeWidth={1.5} />;
        })}
      </g>
      <circle r={r} fill="none" stroke={C.brand} strokeOpacity={0.3} strokeWidth={2} />
    </g>
  </svg>
);

/** Two ridges: a far one (mirrored, paler) and the near one. */
const Mountains: React.FC<{ m?: number; stroke?: string; fillOpacity?: number }> = ({ m = 1, stroke = C.brand, fillOpacity = 1 }) => {
  const near = wavePoints({ y: MOUNT_Y, amp: 0, wavelength: 300, phase: 0, noise: 0, mountain: m, tick: 0 });
  const far = near.map(([x], i) => [x, near[near.length - 1 - i][1] - 90 * m] as const);
  return (
    <>
      <Wave pts={far} color={stroke} width={1.5} opacity={0.35 * m} fill={C.light2} fillOpacity={0.55 * fillOpacity} />
      <Wave pts={near} color={stroke} width={2.5} fill={C.light2} fillOpacity={fillOpacity} />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* 7 · Cambio de lado — record-flip (rotateY, label A → B at 90°),     */
/* then wine → cream by opacity, the sun rises, the wave becomes the   */
/* mountain.                                                           */
/* ------------------------------------------------------------------ */
export const V7Flip: React.FC<SceneProps> = ({ enterFrom }) => {
  const frame = useCurrentFrame();
  const enter = enterFrom ? prog(frame, 0, 8, ease.inOut) : 1;
  const flip = 180 * prog(frame, 10, 34, ease.inOut);
  const cream = prog(frame, 42, 20, ease.inOut);
  const discO = 1 - prog(frame, 44, 12, ease.inOut);
  const sunP = prog(frame, 44, 26, ease.outSoft);
  const m = prog(frame, 40, 30, ease.inOut);
  const wave = wavePoints({ y: MOUNT_Y, amp: 16, wavelength: 300, phase: frame * 0.1, noise: 0, mountain: m, tick: frame });
  const textO = Math.min(prog(frame, 0, 8, ease.out), 1 - lin(frame, [32, 40], [0, 1]));
  const isB = flip > 90;
  return (
    <AbsoluteFill>
      <Layers layers={[{ color: enterFrom ?? S.brand.bg, opacity: 1 }, { color: S.brand.bg, opacity: enter }]} />
      <Glow opacity={1 - cream} />
      <Layers layers={[{ color: S.light.bg, opacity: cream }]} />
      <Daylight opacity={cream} />
      <Sun {...SUN} opacity={cream} scale={0.8 + 0.2 * sunP} t={frame} />
      <Disc
        {...SUN}
        rotation={frame * T.motion.recordDegPerFrame * 2}
        flipY={flip}
        opacity={discO}
        label={isB ? "B" : "A"}
        labelColor={isB ? C.light2 : C.brand}
        labelInk={isB ? C.brand : C.light}
      />
      <Wave pts={wave} color={mixHex(C.light, C.brand, cream)} width={2.5} fill={C.light2} fillOpacity={m * cream} />
      <RevealUp at={0} dur={20} style={{ position: "absolute", left: 0, top: 0 }}>
        <div style={{ ...display, fontWeight: 350, letterSpacing: "-0.025em", position: "absolute", left: 72, top: 1110, width: 900, fontSize: 110, lineHeight: 0.98, color: C.light, opacity: textO }}>
          {content.flip[0]}
          <br />
          {content.flip[1]}
        </div>
      </RevealUp>
      <Grain light={cream > 0.5} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 8 · El buen vivir.  short = title + phrase only.                    */
/* ------------------------------------------------------------------ */
export const V8SideB: React.FC<SceneProps> = ({ dur, short }) => {
  const frame = useCurrentFrame();
  const drift = lin(frame, [0, dur], [0, -0.04 * SUN.cy]); // parallax ≤ 4 %
  const out = exitOpacity(frame, dur, 6);
  const b = content.sideB;
  const t = short ? [0, 4, 22] : [4, 10, 40];
  return (
    <AbsoluteFill>
      <Layers layers={[{ color: S.light.bg, opacity: 1 }]} />
      <Daylight />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${drift}px)` }}>
        <Sun {...SUN} t={frame + 72} />
      </div>
      <Mountains />
      <AbsoluteFill style={{ opacity: out }}>
        <ScrambleLabel text={b.label} at={t[0]} style={{ position: "absolute", left: 72, top: 300, color: C.brand }} />
        <MaskLines at={t[1]} lines={[b.pre, <Accent color={C.brand}>{b.accent}</Accent>]} style={{ ...display, position: "absolute", left: 72, top: 370, fontSize: 184, color: C.brand }} />
        <RevealUp at={t[2]} style={{ ...body, position: "absolute", left: 72, top: 790, width: 800, fontSize: 48, lineHeight: 1.3, color: S.light.text, textWrap: "balance" }}>
          {b.phrase}
        </RevealUp>
        {short
          ? null
          : b.pillars.map((pl, i) => {
              const at = 90 + i * 14;
              const draw = prog(frame, at, 36, ease.inOut);
              return (
                <div key={pl.t} style={{ position: "absolute", left: 72, top: 1000 + i * 150, width: 868, height: 150 }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1, background: S.light.line, transformOrigin: "left", transform: `scaleX(${draw})` }} />
                  <div style={{ position: "absolute", left: 0, top: 36 }}>
                    <Icon name={pl.icon} size={80} color={C.brand} draw={draw} />
                  </div>
                  <div
                    style={{
                      ...display,
                      fontWeight: 400,
                      letterSpacing: "-0.015em",
                      position: "absolute",
                      left: 116,
                      top: 46,
                      fontSize: 60,
                      lineHeight: 1,
                      color: C.brand,
                      opacity: lin(frame, [at + 6, at + 20], [0, 1]),
                      transform: `translateY(${(1 - prog(frame, at + 6, 27)) * 16}px)`,
                    }}
                  >
                    {pl.t}
                  </div>
                </div>
              );
            })}
      </AbsoluteFill>
      <Grain light />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 9 · Cierre — back to wine; the line flattens into the runout, the   */
/* tonearm lifts and the platter spins down.                           */
/* ------------------------------------------------------------------ */
const END = { cx: 540, cy: 1450, r: 300 };
const endTip = onRecord(END.cx, END.cy, END.r, -42);
const END_ARM = { px: 930, py: 1150, tx: endTip.x, ty: endTip.y };

export const V9Close: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const wine = prog(frame, 0, 12, ease.inOut);
  const sideBOut = 1 - lin(frame, [0, 10], [0, 1]);
  const runStart = Math.min(144, dur - 66);
  const flat = prog(frame, runStart, 30, ease.inOut);
  const line = wavePoints({ y: 1040, amp: 22, wavelength: 260, phase: frame * 0.12, noise: 0, flat, tick: frame });
  const rec = prog(frame, 18, 22, ease.outSoft);
  const liftAt = dur - 50;
  // rest is off the record (+30°), drops on, then lifts back at the end of the side
  const arm = 30 * (1 - prog(frame, 20, 22, ease.outSoft)) + 30 * prog(frame, liftAt, 24, ease.outSoft);
  const c = content.close;
  const short = dur < 150;
  const t = short ? [6, 16, 28, 36] : [12, 28, 44, 54];
  return (
    <AbsoluteFill>
      <Layers layers={[{ color: S.light.bg, opacity: 1 }, { color: S.brand.bg, opacity: wine }]} />
      <Glow opacity={wine} />
      <div style={{ opacity: sideBOut }}>
        <Sun {...SUN} t={frame} />
        <Mountains />
      </div>
      <MaskLines at={t[0]} lines={c.line} style={{ ...display, fontWeight: 350, letterSpacing: "-0.025em", lineHeight: 0.98, position: "absolute", left: 72, top: 330, fontSize: 104, color: C.light }} />
      <MaskLines at={t[1]} lines={[content.handle]} style={{ ...display, position: "absolute", left: 72, top: 580, fontSize: 142, color: C.light }} />
      <RevealUp at={t[2]} style={{ ...body, position: "absolute", left: 72, top: 790, fontSize: 46, color: C.light }}>
        {c.follow}
      </RevealUp>
      <ScrambleLabel text={c.dm} at={t[3]} style={{ position: "absolute", left: 72, top: 884, color: C.accent }} />
      <Wave pts={line} color={C.light} width={2.5} opacity={0.7 * lin(frame, [14, 26], [0, 1])} />
      <ScrambleLabel text={extra.closeLabel} at={runStart + 20} style={{ position: "absolute", left: 72, top: 1100, color: S.brand.muted, opacity: 0.9 }} />
      <Disc {...END} rotation={spinDown(frame, liftAt + 8, 44)} opacity={rec} />
      <div style={{ opacity: rec }}>
        <Tonearm {...END_ARM} angle={arm} />
      </div>
      <Grain light={wine < 0.5} />
    </AbsoluteFill>
  );
};
