import React from "react";
import { AbsoluteFill } from "remotion";
import { T } from "../lib/anim";
import { Tonearm } from "../components/Graphics";
import { Accent, display, mono } from "../components/Type";
import { Disc, Glow, Grain } from "../components/Fx";
import { content } from "../content";
import { ARM, HERO } from "./SideA";

const C = T.color;

/* Cover 1080×1920 — key content inside the centre 1080×1440 (y 240–1680). */
export const CoverV2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.brand }}>
    <Glow />
    <Disc {...HERO} cy={HERO.cy - 40} rotation={24} />
    <Tonearm {...ARM} py={ARM.py - 40} ty={ARM.ty - 40} angle={0} />
    <div style={{ ...mono, position: "absolute", left: 72, top: 330, color: T.surface.brand.muted }}>{content.hook.label}</div>
    <div style={{ ...display, position: "absolute", left: 72, top: 390, fontSize: 214, color: C.light }}>
      {content.name[0]}
      <br />
      {content.name[1]}
    </div>
    <div style={{ ...display, position: "absolute", left: 72, top: 790, fontSize: 290, color: C.light }}>
      <Accent color={C.accent}>Hi-Fi</Accent>
    </div>
    <div style={{ ...mono, textTransform: "none", position: "absolute", left: 72, top: 1560, color: C.light }}>{content.handle}</div>
    <Grain />
  </AbsoluteFill>
);
