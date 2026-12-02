import { continueRender, delayRender, staticFile } from "remotion";

// DESIGN.md §2: Fraunces (display), IBM Plex Mono (labels), DM Sans (body).
// Self-hosted woff2, latin subset (copied from @fontsource packages).
// Plain @font-face + document.fonts.load: @remotion/fonts occasionally left a
// delayRender hanging in one render tab, so this loader also has a safety
// timeout (the files are local; by then they are in the cache anyway).
const faces = [
  { family: "Fraunces", file: "fraunces-latin-full-normal.woff2", weight: "100 900", style: "normal", probe: "300 100px Fraunces" },
  { family: "Fraunces", file: "fraunces-latin-full-italic.woff2", weight: "100 900", style: "italic", probe: "italic 350 100px Fraunces" },
  { family: "DM Sans", file: "dm-sans-latin-opsz-normal.woff2", weight: "100 1000", style: "normal", probe: "400 40px 'DM Sans'" },
  { family: "IBM Plex Mono", file: "ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal", probe: "400 30px 'IBM Plex Mono'" },
  { family: "IBM Plex Mono", file: "ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal", probe: "500 30px 'IBM Plex Mono'" },
];

const css = faces
  .map((f) => `@font-face{font-family:'${f.family}';src:url('${staticFile(`fonts/${f.file}`)}') format('woff2');font-weight:${f.weight};font-style:${f.style};font-display:block;}`)
  .join("\n");

if (typeof document !== "undefined" && !document.getElementById("cc-fonts")) {
  const el = document.createElement("style");
  el.id = "cc-fonts";
  el.textContent = css;
  document.head.appendChild(el);
}

export const fontsReady: Promise<unknown> =
  typeof document === "undefined"
    ? Promise.resolve()
    : Promise.race([
        Promise.all(faces.map((f) => document.fonts.load(f.probe, "Hi-Fi áé"))),
        new Promise((r) => setTimeout(r, 15000)),
      ]);

/** Call once at module level: holds the render until the fonts are in. */
export const holdForFonts = () => {
  const h = delayRender("fonts", { timeoutInMilliseconds: 60000 });
  fontsReady.then(() => continueRender(h));
};
