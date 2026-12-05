import React from 'react';
import { AbsoluteFill, Audio, Composition, Series, Still, registerRoot, staticFile } from 'remotion';
import { T, Symbols, Logo, Zigzag, display, outline } from './brand.jsx';
import { Push, S0Plancha, S1Gancho, S2Comiendo, S3Carta, S4Local, S5Noche, S6Domicilio, S7NoDejes, S8Cierre } from './scenes.jsx';

// Datos confirmados / pendientes (brief §6). Nada inventado.
const DATA = {
  quesoSrc: null, // 'queso-papas.mp4' [PONER] — reel original del queso (imprescindible)
  viaSrc: null, // 'via-noche.mp4' [PONER]
  media: {}, // { perrito: 'perrito.mp4', ..., caja: 'caja.mp4' }
  prices: null, // solo si están confirmados
  delivery: true, // destacada "Domicilios" en Instagram [CONFIRMAR]; false → "Pide y recoge."
  customersConsent: false, // sin permiso → escena 7 omitida, su tiempo pasa a 2 y 8
  openingDate: null, // sin fecha confirmada → el cierre no dice "gran apertura"
};

const Frame = ({ children }) => <AbsoluteFill style={{ background: T.color.dark }}><Symbols />{children}</AbsoluteFill>;

// Todos los cortes caen en el pulso (112,5 BPM = 16 C). 30 s: pulsos en 4 + 16k.
// Escena 7 (clientes) omitida por falta de permiso; en su lugar va la pieza propia
// "No dejes para mañana lo que puedes comerte hoy." (7b, 96 C = 6 pulsos).
const Q = (d, el) => <Series.Sequence durationInFrames={d}><Push>{el}</Push></Series.Sequence>;
const Master30 = () => (
  <Frame>
    <Audio src={staticFile('mix30.wav')} />
    <Series>
      {Q(20, <S0Plancha />)}
      {Q(64, <S1Gancho quesoSrc={DATA.quesoSrc} />)}
      {Q(192, <S2Comiendo per={48} media={DATA.media} />)}
      {Q(112, <S3Carta prices={DATA.prices} />)}
      {Q(80, <S4Local media={DATA.media} />)}
      {Q(48, <S5Noche />)}
      {Q(128, <S6Domicilio delivery={DATA.delivery} viaSrc={DATA.viaSrc} />)}
      {Q(96, <S7NoDejes />)}
      {Q(160, <S8Cierre openingDate={DATA.openingDate} />)}
    </Series>
  </Frame>
);

// 12 s = 360 C (pulsos en 8 + 16k): 0 (24) → 1 (64) → 2 corta, 3 palabras de 3 pulsos (144) → 8 (128)
const Master12 = () => (
  <Frame>
    <Audio src={staticFile('mix12.wav')} />
    <Series>
      {Q(24, <S0Plancha />)}
      {Q(64, <S1Gancho quesoSrc={DATA.quesoSrc} />)}
      {Q(144, <S2Comiendo per={48} words={3} media={DATA.media} />)}
      {Q(128, <S8Cierre openingDate={DATA.openingDate} />)}
    </Series>
  </Frame>
);

// Portada 1080×1920; lo importante en el centro 1080×1440
const Portada = () => (
  <AbsoluteFill style={{ background: T.color.brand }}>
    <Symbols />
    <AbsoluteFill style={{ alignItems: 'center', top: 420 }}><div style={{ filter: 'drop-shadow(10px 10px 0 #121012)' }}><Logo width={640} /></div></AbsoluteFill>
    <div style={{ position: 'absolute', left: 72, right: 72, top: 1060, textAlign: 'center', ...display(210), color: T.color.light, ...outline(6) }}>La vida<br />es mejor</div>
    <Zigzag y={1490} draw={1} />
  </AbsoluteFill>
);

const scene = (id, C, d, props = {}) => <Composition key={id} id={id} component={() => <Frame><C {...props} /></Frame>} durationInFrames={d} fps={30} width={1080} height={1920} />;

const Root = () => (
  <>
    <Composition id="Presentacion30" component={Master30} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Composition id="Presentacion12" component={Master12} durationInFrames={360} fps={30} width={1080} height={1920} />
    <Still id="Portada" component={Portada} width={1080} height={1920} />
    {scene('E0-Plancha', S0Plancha, 20)}
    {scene('E1-Gancho', S1Gancho, 64, { quesoSrc: DATA.quesoSrc })}
    {scene('E2-Comiendo', S2Comiendo, 192, { per: 48 })}
    {scene('E3-Carta', S3Carta, 112)}
    {scene('E4-Local', S4Local, 80)}
    {scene('E5-Noche', S5Noche, 48)}
    {scene('E6-Domicilio', S6Domicilio, 128, { delivery: DATA.delivery })}
    {scene('E7b-NoDejes', S7NoDejes, 96)}
    {scene('E8-Cierre', S8Cierre, 160)}
  </>
);
registerRoot(Root);
