# Revisión — «Esto es Hi-Fi» v2

Medido sobre los archivos exportados (ffprobe, EBU R128, conteo de píxeles por color a 3 cuadros por segundo). La v1 y su revisión quedan en `v1/`.

## Qué cambió frente a la v1

| | v1 | v2 |
|---|---|---|
| Duración | 40 s + 15 s | **60 s** + 15 s; cada escena dura más |
| Ritmo | Libre | Rejilla de **100 BPM**: 1 pulso = 18 cuadros, 1 compás = 72. Al poner un tema de 95–110 BPM, los cortes caen en el pulso |
| Piezas de la página | Disco, onda, sol | Se suman la etiqueta que se sintoniza (`signal-scramble`), la funda de la que sale el vinilo (`sleeve-pull`), la marquesina con discos que giran, el VU-metro con lámpara de pico, el cajón de discos, el giro 3D del disco (A → B), el disco con surcos por tema y el brazo que baja al inicio y se levanta al final |
| Textura | Plana | Grano de impresión fijo (nunca animado), luz cálida de lámpara en el Lado A, luz de mañana en el Lado B, montañas en dos planos |

## Lista de revisión

| # | Punto | Resultado |
|---|---|---|
| 1 | Duración | **Cumple.** 60,000 s (1800 c) y 15,000 s (450 c). Intro 36 c = 1,2 s. Gancho resuelto en el c 58 (1,93 s). |
| 2 | Zonas seguras | **Cumple, con dos excepciones.** El texto en reposo queda en x 72–940 · y 220–1500, y ningún texto mide menos de 28 px. Excepciones: la marquesina (escena 4) cruza el borde por definición, y las fundas del cajón cruzan el borde solo mientras suben o bajan. |
| 3 | Tipografía | **No cumple, igual que en la v1.** Uso Fraunces / IBM Plex Mono / DM Sans del `DESIGN.md` adjunto, no Inter Tight / Inter / Instrument Serif del brief. La serif cursiva aparece solo en «*Hi-Fi*» y «*buen vivir*» (además del monograma «CC» y la letra del disco). |
| 4 | Color | **Cumple.** El Lado A se lee vino; el Lado B, crema con letras vino. El latón llega como máximo al 1,48 % de un cuadro (límite 5 %). El ámbar aparece solo en la lámpara de pico del VU-metro, como pide el `DESIGN.md`, y no llega a medirse (0 %). |
| 5 | Movimiento | **Cumple, salvo el grano.** Solo se usan efectos del catálogo de `DESIGN.md` §5.4 y curvas `out`, `out suave` e `in-out`. Hay como máximo 2 momentos a la vez y el disco gira a 0,5° por cuadro (con arranque y frenado de plato). No hay rebotes, glitch, ecualizadores ni partículas. El grano de impresión es nuevo: es fijo y muy suave, como en la página. Si se quiere el «sin grano» del brief, se quita `<Grain />` de las escenas. |
| 6 | Cambio de lado | **Cumple.** El disco gira en 3D y la etiqueta pasa de «A» a «B» a los 90°. El fondo cruza vino → crema con dos capas por opacidad, sin barrido. |
| 7 | Audio | **No cumple todavía.** Falta la música con licencia. El MP4 trae solo efectos sintéticos: aguja (c 9), caída del brazo, giro del disco, brazo que se levanta y crujido de fondo. Mide −24,5 LUFS integrado y −1,5 dBFS de pico. La mezcla final con música debe quedar en ≈ −14 LUFS y ≤ −1 dBTP. |
| 8 | Texto | **Cumple.** Ortografía revisada. «Monte Hi-Fi» no aparece en ningún archivo. |
| 9 | Datos | **Cumple.** Fechas sin año. Lugares ocultos (`venueConfirmed: false`). No hay cifras, clientes ni testimonios, ni material generado o de stock. Los textos nuevos («Música sabrosa», «En su punto», «33 1/3 RPM», «Lado A») vienen del `DESIGN.md`. |
| 10 | Pendientes | Ver abajo. |

## Notas técnicas

- Video: H.264 High, 1080 × 1920, 30 fps, **12 Mbps CBR**. Bajé de 14 a 12 Mbps (sigue dentro de los 12–16 del brief) porque a 14 el de 60 s pesaba 102 MB y GitHub no acepta archivos de más de 100 MB.
- Audio: AAC 48 kHz pedido a 320 kbps; el codificador entrega ≈ 278 kbps porque el stem es casi silencio.
- Plex Mono no trae «⅓», así que el texto dice «33 1/3 RPM». La estática del texto usa `/ \ | — · : . × +` porque la fuente no tiene «░▒▓».
- **Si se graba la voz:** en la escena 5 el VU-metro ocupa la franja de subtítulos (y 1280–1460). Habría que subir los subtítulos o mover el VU-metro. El borrador `.srt` ya está retimado al corte de 60 s.

## Lo que falta que entregue Cristian

1. **Retrato o plano medio.** Con él, la escena 2 lo pone en círculo detrás del nombre.
2. Los 3 afiches. Entran en las fundas del cajón con `poster` en `reel/src/content.ts`.
3. El permiso para nombrar los lugares, y la confirmación de los servicios A1–A5.
4. Las tomas reales (aguja, cabina, café, bici, monte) y la música con licencia (95–110 BPM; la animación está hecha a 100).
5. Opcional: la voz en off.
