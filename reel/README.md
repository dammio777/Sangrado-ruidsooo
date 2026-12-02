# «Esto es Hi-Fi» — reel de presentación (Remotion)

Proyecto en código del reel de Cristian Calle (@kristohd13). 1080 × 1920, 30 fps.

## Renderizar

```bash
npm install
./scripts/render.sh          # deja los entregables (v2) en ../entregables
npx remotion studio          # para revisar escena por escena
```

`remotion.config.ts` apunta a un Chromium local (`/opt/pw-browsers/...`). En otra máquina,
borra esa línea y Remotion descarga el suyo.

## Estructura (v2)

| Archivo | Qué hay |
|---|---|
| `src/tokens.json` | Tokens de `DESIGN.md` (§1 color, §2 tipo, §4 forma, §5 movimiento) pasados a cuadros |
| `src/content.ts` | **Todo el texto en pantalla.** Afiches (`poster`) y `venueConfirmed` se cambian aquí |
| `src/components/Fx.tsx` | Piezas de la página: `signal-scramble`, disco con surcos por tema y brillo fijo, funda, VU-metro, marquesina, grano de impresión, luz de lámpara |
| `src/components/Graphics.tsx` | Brazo, onda (ruido → señal → montaña), íconos |
| `src/components/Type.tsx` | `mask-lines`, `reveal-up`, `highlight-words` |
| `src/v2/SideA.tsx` | Escenas 0–6 (noche, vino) |
| `src/v2/SideB.tsx` | Escenas 7–9 (giro del disco, buen vivir, cierre) |
| `src/Root.tsx` | Una composición por escena + `Reel60`, `Reel15` y la imagen fija `Portada` |
| `scripts/make_sfx.py` | Aguja, caída y subida del brazo, giro del disco y crujido (sintéticos, sin música) |
| `scripts/render.sh` | Render → codificación a la especificación del brief + mezcla del audio |

La v1 (40 s) está en el historial de git (commit `6567dcc`).

## Línea de tiempo v2 (100 BPM: 1 pulso = 18 c, 1 compás = 72 c)

| # | Escena | 60 s (cuadros) | 15 s (cuadros) |
|---|---|---|---|
| 0 | Intro: disco-loader, etiqueta que se sintoniza, nombre | 0–36 | 0–36 |
| 1 | Gancho «Esto es *Hi-Fi*.»; el disco entra con inercia y cae la aguja | 36–180 | 36–132 |
| 2 | Quién es: la funda sube y el vinilo sale (`sleeve-pull`) | 180–396 | 132–210 (disco héroe) |
| 3 | Manifiesto: palabras que se encienden + «Hi-Fi» en contorno + osciloscopio | 396–612 | — |
| 4 | Marquesina: «Música sabrosa · En su punto · *Hi-Fi*» | 612–684 | — |
| 5 | Lo que hace: A1–A5 + VU-metro | 684–972 | — |
| 6 | Sesiones: cajón de discos, se saca una funda por sesión | 972–1188 | — |
| 7 | Cambio de lado: el disco gira en 3D (A → B), amanece | 1188–1260 | 210–282 |
| 8 | El buen vivir: sol que respira, montañas en dos planos, pilares | 1260–1548 | 282–348 (título + frase) |
| 9 | Cierre: runout, el brazo se levanta, el disco se detiene | 1548–1800 | 348–450 |

## Cuando llegue el material real

- **Afiches:** copia el archivo en `public/` y pon `poster: staticFile("…")` en `content.ts`.
- **Lugares confirmados:** `venueConfirmed: true` en `content.ts`.
- **Retrato y tomas:** van como `<OffthreadVideo>` / `<Img>` dentro de la escena que corresponda, con degradado vino ≥ 60 % bajo el texto y el retrato en círculo.
- **Música:** agrégala en Instagram o en el editor sobre el stem de efectos (`public/audio/sfx-*.wav`), con la mezcla final a −14 LUFS y picos ≤ −1 dBTP.
