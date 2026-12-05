# Los Perritos de Santa

| Carpeta | Qué es |
|---|---|
| `web/` | Sitio (HTML prerenderizado desde `src/site.config.mjs` + CSS + JS vanilla). `npm run build` → `dist/`. Control: `npm run check` (contraste y marcas prohibidas). Pendientes: abrir con `?pending` o `#pendientes`. |
| `video/` | Remotion: una composición por escena + `Presentacion30`, `Presentacion12` y `Portada`. Audio guía original en `scripts/audio.py`. Entregables en `video/out/`. |
| `presentacion/` | 4 frames de la web para mostrar a los dueños. |
| `brand/` | Logo y mascota **provisionales** recortados de la captura de Instagram. Reemplazar por el vector original. |

## Web
- Funciona sin JS: carta, ubicación y WhatsApp están en el HTML; "Pedir"/"Agregar" son enlaces directos a WhatsApp.
- Con JS: comanda con `ticket-print`, `fly-to-cart`, pedido guardado 12 h, mensaje de WhatsApp ya escrito, estado abierto/cerrado en `America/Bogota` (`?now=2026-12-05T03:00` para simular).
- Peso: HTML 9 KB · CSS 8,4 KB · JS 10,6 KB (gzip). Fuentes self-hosted.
- Stack: se usó el fallback que permite el brief (sin React/GSAP) para cumplir de sobra JS < 150 KB y LCP < 2 s; el contenido sale de una sola config.

## Video
- 30 s y 12 s exactos, 1080×1920, 30 fps, H.264 High ~14 Mbps, AAC 320 kbps 48 kHz, ≈ −14 LUFS.
- Todos los cortes caen en el pulso (112,5 BPM = 16 cuadros).
- El audio es una pista guía original (sin licencias de terceros). Si se usa música de la biblioteca de Instagram, se cambia allí.

## index.html para GitHub

`index.html` (en la raíz) es la web completa en un solo archivo: fuentes, imágenes, CSS y JS van dentro.
Se regenera con `cd web && node scripts/build.mjs && node scripts/single.mjs`.
`assets/og.png` va al lado solo para la vista previa al compartir el enlace (las redes no leen imágenes en línea).
