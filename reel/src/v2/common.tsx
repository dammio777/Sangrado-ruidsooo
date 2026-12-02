import React from "react";
import { useCurrentFrame } from "remotion";
import { ease, prog, T } from "../lib/anim";
import { Layers } from "../components/Graphics";

export type SceneProps = { dur: number; enterFrom?: string; spin0?: number; short?: boolean };

/** 100 BPM grid: one beat = 18 frames at 30 fps; one bar = 72 frames. */
export const BEAT = 18;
export const BAR = 72;

/** Two-layer opacity cross-fade from the previous surface (DESIGN.md §1.7). */
export const Bg: React.FC<{ to: string; from?: string; len?: number }> = ({ to, from, len = T.motion.fadeThrough }) => {
  const frame = useCurrentFrame();
  if (!from || from === to) return <Layers layers={[{ color: to, opacity: 1 }]} />;
  return <Layers layers={[{ color: from, opacity: 1 }, { color: to, opacity: prog(frame, 0, len, ease.inOut) }]} />;
};

/** Platter spin-up: speed ramps 0 → 0.5°/f over `ramp` frames, then constant. */
export const spinUp = (f: number, ramp = 30, start = 0) => {
  const v = T.motion.recordDegPerFrame;
  const t = f - start;
  if (t <= 0) return 0;
  if (t < ramp) return (v * t * t) / (2 * ramp);
  return v * (t - ramp / 2);
};

/** Spin-down after `at`: speed decays to 0 over `len` frames. */
export const spinDown = (f: number, at: number, len = 40) => {
  const v = T.motion.recordDegPerFrame;
  if (f <= at) return v * f;
  const t = Math.min(f - at, len);
  return v * at + v * (t - (t * t) / (2 * len));
};

/** Needle point on a record at a given angle and radius fraction. */
export const onRecord = (cx: number, cy: number, r: number, deg: number, frac = 0.82) => {
  const a = (deg * Math.PI) / 180;
  return { x: cx + Math.cos(a) * r * frac, y: cy + Math.sin(a) * r * frac };
};
