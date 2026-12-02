import React from "react";
import { AbsoluteFill, Composition, Series, Still, delayRender, continueRender } from "remotion";
import { fontsReady } from "./lib/fonts";
import { T } from "./lib/anim";
import { SceneProps } from "./v2/common";
import { V0Intro, V1Hook, V2Who, V3Manifesto, V4Marquee, V5Services, V6Sessions } from "./v2/SideA";
import { V7Flip, V8SideB, V9Close } from "./v2/SideB";
import { CoverV2 } from "./v2/Cover";

const h = delayRender("fonts");
fontsReady.then(() => continueRender(h));

const C = T.color;
type Step = { id: string; C: React.FC<SceneProps>; dur: number; enterFrom?: string; spin0?: number; short?: boolean };

/*
 * v2 — 60 s master on a 100 BPM grid (1 beat = 18 f, 1 bar = 72 f).
 * v1 (40 s) lives in git history: commit 6567dcc.
 */
export const CUT60: Step[] = [
  { id: "V0-Intro", C: V0Intro, dur: 36 },
  { id: "V1-Gancho", C: V1Hook, dur: 144, enterFrom: C.dark },
  { id: "V2-QuienEs", C: V2Who, dur: 216 },
  { id: "V3-Manifiesto", C: V3Manifesto, dur: 216, enterFrom: C.brand },
  { id: "V4-Marquesina", C: V4Marquee, dur: 72, enterFrom: C.dark },
  { id: "V5-LoQueHace", C: V5Services, dur: 288 },
  { id: "V6-Sesiones", C: V6Sessions, dur: 216, enterFrom: C.brand },
  { id: "V7-CambioDeLado", C: V7Flip, dur: 72, enterFrom: C.dark },
  { id: "V8-BuenVivir", C: V8SideB, dur: 288 },
  { id: "V9-Cierre", C: V9Close, dur: 252 },
];

/* 15 s cut: 0 → 1 → 2 (short) → 7 → 8 (title + phrase) → 9. */
export const CUT15: Step[] = [
  { id: "V0-Intro", C: V0Intro, dur: 36 },
  { id: "V1-Gancho", C: V1Hook, dur: 96, enterFrom: C.dark },
  { id: "V2-QuienEs", C: V2Who, dur: 78, spin0: 96, short: true },
  { id: "V7-CambioDeLado", C: V7Flip, dur: 72, enterFrom: C.brand },
  { id: "V8-BuenVivir", C: V8SideB, dur: 66, short: true },
  { id: "V9-Cierre", C: V9Close, dur: 102 },
];

const total = (s: Step[]) => s.reduce((a, b) => a + b.dur, 0);
const CUTS = { "60": CUT60, "15": CUT15 };

// Props must be JSON-serialisable, so the cut is passed by name.
// Audio (public/audio/sfx-*.wav) is muxed with ffmpeg in scripts/render.sh.
const Master: React.FC<{ cut: "60" | "15" }> = ({ cut }) => (
  <AbsoluteFill style={{ backgroundColor: C.dark }}>
    <Series>
      {CUTS[cut].map((s) => (
        <Series.Sequence key={s.id} durationInFrames={s.dur} name={s.id}>
          <s.C dur={s.dur} enterFrom={s.enterFrom} spin0={s.spin0} short={s.short} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

export const Root: React.FC = () => {
  const { width, height, fps } = T.video;
  return (
    <>
      <Composition id="Reel60" component={Master} durationInFrames={total(CUT60)} fps={fps} width={width} height={height} defaultProps={{ cut: "60" as const }} />
      <Composition id="Reel15" component={Master} durationInFrames={total(CUT15)} fps={fps} width={width} height={height} defaultProps={{ cut: "15" as const }} />
      {CUT60.map((s) => (
        <Composition key={s.id} id={s.id} component={s.C} durationInFrames={s.dur} fps={fps} width={width} height={height} defaultProps={{ dur: s.dur, enterFrom: s.enterFrom, spin0: s.spin0 }} />
      ))}
      <Still id="Portada" component={CoverV2} width={width} height={height} />
    </>
  );
};
