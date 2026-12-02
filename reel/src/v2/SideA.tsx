import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, exitOpacity, lin, prog, rand, T } from "../lib/anim";
import { Tonearm, Wave, wavePoints } from "../components/Graphics";
import { Accent, body, display, HighlightWords, MaskLines, RevealUp } from "../components/Type";
import { Disc, Glow, Grain, level, MarqueeTrack, ScrambleLabel, Sleeve, VUMeter } from "../components/Fx";
import { content, extra } from "../content";
import { Bg, SceneProps, onRecord, spinUp } from "./common";

const C = T.color;
const S = T.surface;

/* Hero record: bleeds off the right edge, like the page's hero. */
export const HERO = { cx: 860, cy: 1430, r: 600 };
const tip = onRecord(HERO.cx, HERO.cy, HERO.r, -128);
export const ARM = { px: 1000, py: 720, tx: tip.x, ty: tip.y };
const heroAngle = (f: number) => spinUp(f, 30);

/* ------------------------------------------------------------------ */
/* 0 · Intro — the loader record spins up, the label tunes in, the     */
/* noisy hairline resolves to a clean sine, the name rises.            */
/* ------------------------------------------------------------------ */
export const V0Intro: React.FC<SceneProps> = ({ dur }) => {
  const frame = useCurrentFrame();
  const noise = 1 - prog(frame, 0, 24, ease.outSoft);
  const pts = wavePoints({ y: 1060, amp: 22, wavelength: 270, phase: frame * 0.14, noise, tick: frame });
  const out = exitOpacity(frame, dur, 6);
  return (
    <AbsoluteFill>
      <Bg to={C.dark} />
      <Glow />
      <AbsoluteFill style={{ opacity: out }}>
        <Disc cx={540} cy={640} r={86} rotation={spinUp(frame, 18) * 4} opacity={prog(frame, 0, 10)} label="CC" />
        <Wave pts={pts} color={C.light} width={2.5} opacity={0.85} />
        <ScrambleLabel text={extra.introLabel} at={2} dur={24} style={{ position: "absolute", top: 790, width: 1080, textAlign: "center", color: S.dark.muted }} />
        <MaskLines at={8} dur={24} lines={["Cristian Calle"]} style={{ ...display, position: "absolute", top: 860, width: 1080, textAlign: "center", fontSize: 116, color: C.light }} />
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 1 · Gancho — "Esto es Hi-Fi." resolved before 2 s; the record rolls */
/* in with platter inertia and the tonearm drops on the downbeat.      */
/* ------------------------------------------------------------------ */
export const V1Hook: React.FC<SceneProps> = ({ dur, enterFrom }) => {
  const frame = useCurrentFrame();
  const roll = prog(frame, 0, 30, ease.outSoft);
  // the needle waits just outside the edge (+8°), then drops onto the lead-in groove
  const arm = 8 - 8 * prog(frame, 36, 24, ease.outSoft);
  const out = exitOpacity(frame, dur, 6);
  return (
    <AbsoluteFill>
      <Bg to={S.brand.bg} from={enterFrom} len={8} />
      <Glow />
      <Disc {...HERO} cx={HERO.cx + (1 - roll) * 560} rotation={heroAngle(frame) + (1 - roll) * 90} />
      <div style={{ opacity: roll }}>
        <Tonearm {...ARM} angle={arm} />
      </div>
      <AbsoluteFill style={{ opacity: out }}>
        <ScrambleLabel text={content.hook.label} at={0} dur={22} style={{ position: "absolute", left: 72, top: 300, color: S.brand.muted }} />
        <MaskLines at={2} dur={26} lines={[content.hook.pre]} style={{ ...display, position: "absolute", left: 72, top: 350, fontSize: 210, color: C.light }} />
        <MaskLines
          at={7}
          dur={26}
          lines={[<Accent color={C.accent}>{content.hook.accent}</Accent>]}
          style={{ ...display, position: "absolute", left: 72, top: 545, fontSize: 290, color: C.light }}
        />
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 2 · Quién es — sleeve-pull: the cream sleeve rises, the vinyl slides */
/* out to the right and starts spinning. (Short cut: hero record.)     */
/* ------------------------------------------------------------------ */
const SleeveCover: React.FC<{ size: number }> = ({ size }) => (
  <>
    <div style={{ position: "absolute", left: 40, top: 34, fontFamily: T.font.accent, fontWeight: 500, fontSize: 28, letterSpacing: "0.12em", color: C.brand }}>
      {extra.sleeveCover.cat}
    </div>
    <svg width={size} height={size} style={{ position: "absolute", inset: 0 }}>
      <circle cx={size * 0.66} cy={size * 0.52} r={size * 0.36} fill="none" stroke={C.brand} strokeOpacity={0.5} strokeWidth={1.5} />
      <circle cx={size * 0.66} cy={size * 0.52} r={size * 0.12} fill={C.brand} fillOpacity={0.9} />
      <line x1={40} x2={size - 40} y1={size - 96} y2={size - 96} stroke={C.brand} strokeOpacity={0.4} />
    </svg>
    <div style={{ ...display, position: "absolute", left: 34, top: size * 0.2, fontSize: size * 0.27, color: C.brand }}>
      <Accent color={C.brand}>Hi-Fi</Accent>
    </div>
    <div style={{ position: "absolute", left: 40, bottom: 34, fontFamily: T.font.accent, fontWeight: 500, fontSize: 28, letterSpacing: "0.12em", textTransform: "uppercase", color: C.brand }}>
      {extra.sleeveCover.side}
    </div>
  </>
);

export const V2Who: React.FC<SceneProps> = ({ dur, spin0 = 0, short }) => {
  const frame = useCurrentFrame();
  const out = exitOpacity(frame, dur, 6);
  const t = short ? [2, 14, 24] : [6, 30, 44];
  const size = 600;
  const sx = 96;
  const sy = 960;
  const enter = prog(frame, 18, 30, ease.outSoft);
  const pull = prog(frame, 60, 48, ease.inOut);
  const discCx = sx + size / 2 + pull * size * 0.55;
  return (
    <AbsoluteFill>
      <Bg to={S.brand.bg} />
      <Glow />
      <AbsoluteFill style={{ opacity: out }}>
        {short ? (
          <>
            <Disc {...HERO} rotation={heroAngle(frame + spin0)} />
            <Tonearm {...ARM} angle={lin(frame, [0, dur], [0, -1])} />
          </>
        ) : (
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - enter) * 820}px)` }}>
            <Disc cx={discCx} cy={sy + size / 2 - pull * size * 0.12} r={size * 0.48} rotation={spinUp(frame, 36, 60)} />
            <Sleeve x={sx} y={sy - pull * size * 0.12} size={size} tone="cream">
              <SleeveCover size={size} />
            </Sleeve>
          </div>
        )}
        <MaskLines at={t[0]} lines={content.name} style={{ ...display, position: "absolute", left: 72, top: 280, fontSize: 214, color: C.light }} />
        <RevealUp at={t[1]} style={{ ...body, position: "absolute", left: 72, top: 700, fontSize: 48, lineHeight: 1.3, color: C.light }}>
          {content.role[0]}
          <br />
          {content.role[1]}
        </RevealUp>
        <ScrambleLabel text={content.place} at={t[2]} style={{ position: "absolute", left: 72, top: 846, color: S.brand.muted }} />
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 3 · Manifiesto — words light up; ghost "Hi-Fi" in outline; the      */
/* oscilloscope line tunes from noise to a clean signal.               */
/* ------------------------------------------------------------------ */
export const V3Manifesto: React.FC<SceneProps> = ({ dur, enterFrom }) => {
  const frame = useCurrentFrame();
  const [p1, p2] = content.manifesto;
  const noise = 1 - lin(frame, [0, 180], [0, 1]);
  const pts = wavePoints({ y: 1650, amp: 30, wavelength: 300, phase: frame * 0.1, noise, tick: frame });
  const out = exitOpacity(frame, dur, 6);
  return (
    <AbsoluteFill>
      <Bg to={C.dark} from={enterFrom} />
      <Glow />
      <AbsoluteFill style={{ opacity: out }}>
        <div
          style={{
            ...display,
            position: "absolute",
            left: 72 + lin(frame, [0, dur], [0, -24]),
            top: 1170,
            fontSize: 300,
            fontStyle: "italic",
            color: "transparent",
            WebkitTextStroke: `1.5px rgba(212,166,89,${0.3 * prog(frame, 8, 40, ease.outSoft)})`,
          }}
        >
          Hi-Fi
        </div>
        <Wave pts={pts} color={C.accent} width={2.5} opacity={0.75 * lin(frame, [0, 10], [0, 1])} />
        <ScrambleLabel text={extra.manifestoLabel} at={4} style={{ position: "absolute", left: 72, top: 290, color: S.dark.muted }} />
        <HighlightWords
          text={p1}
          from={16}
          to={120}
          style={{ ...display, fontWeight: 350, lineHeight: 1.04, letterSpacing: "-0.02em", position: "absolute", left: 72, top: 360, width: 868, fontSize: 86, color: C.light, textWrap: "pretty" }}
        />
        <HighlightWords
          text={p2}
          from={124}
          to={196}
          style={{ ...body, position: "absolute", left: 72, top: 950, width: 820, fontSize: 46, lineHeight: 1.35, color: S.dark.muted, textWrap: "pretty" }}
        />
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 4 · Marquesina — the page's marquee as a one-bar interlude.         */
/* ------------------------------------------------------------------ */
export const V4Marquee: React.FC<SceneProps> = ({ dur, enterFrom }) => {
  const frame = useCurrentFrame();
  const inO = prog(frame, 0, 8, ease.out);
  const out = exitOpacity(frame, dur, 6);
  const big: React.CSSProperties = { ...display, fontWeight: 350, fontSize: 150, letterSpacing: "-0.03em", color: C.light, lineHeight: 1 };
  const items = extra.marqueeA.map((w) => (w === "Hi-Fi" ? <Accent color={C.accent}>{w}</Accent> : <span>{w}</span>));
  return (
    <AbsoluteFill>
      <Bg to={S.brand.bg} from={enterFrom} len={8} />
      <Glow />
      <AbsoluteFill style={{ opacity: Math.min(inO, out) }}>
        <MarqueeTrack items={items} y={720} speed={-11} offset={-200} style={big} sep={84} rotation={-4} />
        <MarqueeTrack
          items={extra.marqueeB.map((w) => <span>{w}</span>)}
          y={930}
          speed={7}
          offset={-1400}
          style={{ fontFamily: T.font.accent, fontWeight: 500, fontSize: 40, letterSpacing: "0.14em", textTransform: "uppercase", color: C.accent }}
          sep={34}
          rotation={-4}
        />
        <MarqueeTrack
          items={[...items].reverse()}
          y={1040}
          speed={-8}
          offset={-900}
          style={{ ...big, color: "transparent", WebkitTextStroke: `1.5px ${C.light}` }}
          sep={84}
          rotation={-4}
        />
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 5 · Lo que hace — tracklist A1–A5 + a VU meter that follows the     */
/* track playing (needle with damped overshoot, ámbar peak lamp).      */
/* ------------------------------------------------------------------ */
const MiniWave: React.FC<{ seed: number; played: number; active: number }> = ({ seed, played, active }) => {
  const w = 132;
  const h = 44;
  const d = Array.from({ length: 44 }, (_, i) => {
    const x = (i / 43) * w;
    const env = Math.sin((i / 43) * Math.PI) * 0.7 + 0.3;
    const y = h / 2 + (rand(seed * 10 + i) - 0.5) * h * 0.9 * env * (i % 2 ? 1 : -1);
    return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <clipPath id={`mw${seed}`}>
          <rect x={0} y={-4} width={w * played} height={h + 8} />
        </clipPath>
      </defs>
      <path d={d} fill="none" stroke={C.light} strokeOpacity={0.35} strokeWidth={1.8} />
      <path d={d} fill="none" stroke={C.accent} strokeWidth={1.8} clipPath={`url(#mw${seed})`} opacity={active} />
      <line x1={w * played} x2={w * played} y1={-4} y2={h + 4} stroke={C.accent} strokeWidth={2} opacity={active} />
    </svg>
  );
};

export const V5Services: React.FC<SceneProps> = ({ dur, enterFrom }) => {
  const frame = useCurrentFrame();
  const items = content.services.items;
  const top = 350;
  const rowH = 118;
  const start = 54;
  const each = (dur - start) / items.length;
  const k = Math.max(0, Math.min(items.length - 1, Math.floor((frame - start) / each)));
  const activeOn = lin(frame, [start - 4, start + 4], [0, 1]);
  const local = frame - start - k * each;
  const out = exitOpacity(frame, dur, 6);
  // needle: smoothed level with a damped overshoot on the way up
  const raw = activeOn * level(frame, k + 1);
  const prev = activeOn * level(frame - 2, k + 1);
  const value = Math.max(0, Math.min(1.04, raw + (raw - prev) * 0.35));
  const peak = lin(raw, [0.86, 0.96], [0, 1]);
  const vu = prog(frame, 24, 30, ease.outSoft);
  return (
    <AbsoluteFill>
      <Bg to={S.brand.bg} from={enterFrom} />
      <Glow />
      <AbsoluteFill style={{ opacity: out }}>
        <ScrambleLabel text={content.services.label} at={4} style={{ position: "absolute", left: 72, top: 282, color: S.brand.muted }} />
        {items.map((it, i) => {
          const isActive = i === k ? activeOn : 0;
          const played = i === k ? Math.min(1, Math.max(0, local / each)) : 0;
          return (
            <RevealUp key={it.n} at={10 + i * 4} style={{ position: "absolute", left: 0, top: top + i * rowH, width: 1080, height: rowH }}>
              <div style={{ position: "absolute", inset: 0, background: S.brand.raised, opacity: isActive * 0.9 }} />
              <div style={{ position: "absolute", left: 72, right: 140, top: 0, height: 1, background: S.brand.line }} />
              {i === items.length - 1 ? <div style={{ position: "absolute", left: 72, right: 140, bottom: 0, height: 1, background: S.brand.line }} /> : null}
              <div style={{ fontFamily: T.font.accent, fontWeight: 500, fontSize: 30, letterSpacing: "0.12em", position: "absolute", left: 72, top: 42, color: C.accent }}>{it.n}</div>
              <div style={{ ...display, fontWeight: 400, letterSpacing: "-0.015em", position: "absolute", left: 170 + 10 * isActive, top: 32, fontSize: 54, lineHeight: 1.05, color: C.light }}>
                {it.t}
              </div>
              <div style={{ position: "absolute", left: 808, top: 38 }}>
                <MiniWave seed={i + 1} played={played} active={isActive} />
              </div>
            </RevealUp>
          );
        })}
        <div style={{ opacity: vu, transform: `translateY(${(1 - vu) * 40}px)` }}>
          <VUMeter x={190} y={968} w={700} value={value} peak={peak} caption={`${items[k].n} · ${extra.playing}`} />
        </div>
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 6 · Sesiones — a crate of sleeves; each one is pulled up in turn.   */
/* ------------------------------------------------------------------ */
export const V6Sessions: React.FC<SceneProps> = ({ dur, enterFrom }) => {
  const frame = useCurrentFrame();
  const s = content.sessions;
  const out = exitOpacity(frame, dur, 6);
  const size = 620;
  const x = (1080 - size) / 2;
  const slot = 60;
  const starts = s.items.map((_, i) => 30 + i * slot);
  const tones = ["deep", "wine", "deep"] as const;
  const restTop = [1150, 1005, 860];
  return (
    <AbsoluteFill>
      <Bg to={C.dark} from={enterFrom} />
      <Glow />
      <AbsoluteFill style={{ opacity: out }}>
        <MaskLines at={4} lines={s.heading} style={{ ...display, fontWeight: 350, letterSpacing: "-0.025em", lineHeight: 0.98, position: "absolute", left: 72, top: 280, fontSize: 92, color: C.light }} />
        {/* back → front: Selektor, Música en la sala, The B Side */}
        {[2, 1, 0].map((i) => {
          const it = s.items[i];
          const st = starts[i];
          const last = i === s.items.length - 1;
          const up = prog(frame, st, 18, ease.inOut) - (last ? 0 : prog(frame, st + slot - 14, 16, ease.inOut));
          const enter = prog(frame, 6 + (2 - i) * 5, 26, ease.outSoft);
          const top = restTop[i] + (1 - enter) * 700 + up * (600 - restTop[i]);
          return (
            <Sleeve
              key={it.name}
              x={x}
              y={top}
              size={size}
              tone={tones[i]}
              rotateX={-14 * (1 - up)}
              scale={0.94 + 0.06 * up + i * -0.0}
              shadow={0.6 + 0.4 * up}
              style={{ zIndex: up > 0.01 ? 10 : 3 - i }}
            >
              {it.poster ? <img src={it.poster} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
              {!it.poster ? (
                <>
                  <Disc cx={size / 2} cy={size / 2 + 20} r={210} rotation={frame * 0.5 + i * 50} opacity={0.3} label="" />
                  <div style={{ ...display, fontWeight: 400, letterSpacing: "-0.02em", position: "absolute", left: 44, top: 40, fontSize: 64, lineHeight: 1, color: C.light }}>{it.name}</div>
                  <div style={{ ...body, position: "absolute", left: 44, top: 126, fontSize: 32, color: S.brand.muted }}>Afiche próximamente</div>
                </>
              ) : null}
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: "rgba(28,10,13,0.82)", borderTop: `1px solid ${S.dark.line}` }}>
                <div style={{ fontFamily: T.font.accent, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", position: "absolute", left: 44, top: 20, fontSize: 28, color: C.accent }}>
                  Sonó · {it.short}
                </div>
              </div>
            </Sleeve>
          );
        })}
        {/* crate front */}
        <div style={{ position: "absolute", left: 80, top: 1430, width: 920, height: 520, zIndex: 20, borderRadius: T.radius.card, background: `linear-gradient(180deg, ${C.brandDeep}, ${C.dark2})`, boxShadow: `inset 0 1px 0 rgba(212,166,89,0.55), 0 -20px 40px -10px rgba(0,0,0,0.5)` }}>
          <div style={{ position: "absolute", left: 40, top: 30, fontFamily: T.font.accent, fontWeight: 500, fontSize: 28, letterSpacing: "0.12em", textTransform: "uppercase", color: S.dark.muted }}>
            {extra.sessionsLabel}
          </div>
        </div>
        {s.items.map((it, i) => {
          const st = starts[i];
          const last = i === s.items.length - 1;
          const o = Math.min(lin(frame, [st + 8, st + 16], [0, 1]), last ? 1 : lin(frame, [st + slot - 14, st + slot - 8], [1, 0]));
          const caption = s.venueConfirmed ? `${it.name} · ${it.venue}` : it.name;
          return (
            <div key={it.name} style={{ ...body, position: "absolute", left: 72, top: 500, fontSize: 40, color: C.light, opacity: o, zIndex: 30 }}>
              {caption}
              <span style={{ color: S.dark.muted }}> · Sonó el {it.day}</span>
            </div>
          );
        })}
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};
