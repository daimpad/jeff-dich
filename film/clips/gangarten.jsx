import { AbsoluteFill, Sequence } from 'remotion';
import { hoeheVon } from '../../shared/brand/figuren/rigs/groessen.js';
import { poseFuer } from '../../shared/brand/figuren/rigs/steuerung.js';
import { Geher, gangVon, gangort, gangplan } from '../src/Geher.jsx';
import { Kamera } from '../src/Kamera.jsx';
import { Umgebung } from '../src/Umgebung.jsx';
import { Untertitel } from '../src/Untertitel.jsx';
import { Weg } from '../src/Weg.jsx';
import { useSekunde } from '../src/format.js';

// Der Alltagsgang der vier Figuren, einzeln und zusammen. Kein Clip zum Veröffentlichen.
const Y = 1022;
const TEILE = [
  {
    titel: 'Sängerin',
    name: 'saengerin',
    danach: poseFuer('saengerin', 'singen'),
    gang: { von: 1420, bis: 640, bpm: 106 },
  },
  {
    titel: 'Schlagzeuger',
    name: 'schlagzeuger',
    danach: poseFuer('schlagzeuger', 'faust'),
    gang: { von: 1390, bis: 700, bpm: 100 },
  },
  {
    titel: 'Gitarrist',
    name: 'gitarrist',
    danach: poseFuer('gitarrist', 'faust'),
    gang: { von: 1420, bis: 600, bpm: 100 },
  },
  {
    titel: 'Bassistin',
    name: 'bassistin',
    danach: poseFuer('bassistin', 'faust'),
    gang: { von: 1410, bis: 720, bpm: 104 },
  },
].map((teil) => ({ ...teil, gang: gangVon({ name: teil.name, ...teil.gang }) }));

// Alle im selben Takt mit acht Schritten: Wer weiter ausschreitet, startet weiter hinten und holt auf
const BAND = [
  { name: 'schlagzeuger', y: 1000, von: 1429, bis: 760, danach: 'faust' },
  { name: 'gitarrist', y: 1010, von: 1728, bis: 910, danach: 'faust' },
  { name: 'saengerin', y: 1026, von: 1275, bis: 615, danach: 'singen' },
  { name: 'bassistin', y: 1036, von: 1029, bis: 470, danach: 'stehen' },
].map(({ name, y, danach, ...weg }) => ({
  name,
  y,
  danach: poseFuer(name, danach),
  gang: gangVon({ name, ...weg, bpm: 104, hoehe: hoeheVon(name, 480) }),
}));
const BAND_DAUER = Math.max(...BAND.map((f) => gangplan(f.gang).ende)) + 1.6;
const NACHKLANG = 0.7;
const laenge = (teil) => gangplan(teil.gang).ende + NACHKLANG;

export const dauer = TEILE.reduce((summe, teil) => summe + laenge(teil), BAND_DAUER);

/** Kurzer Ruck der Kamera bei jedem schweren Tritt. */
const ruck = (tritte, t) => {
  const alter = Math.min(...tritte.map((a) => (t >= a.sek ? t - a.sek : 9)));
  return 9 * Math.exp(-alter * 16) * Math.cos(alter * 70);
};

function Teil({ titel, gang, ...figur }) {
  const t = useSekunde();
  const x = gangort(gang, t);
  const y = 720 + (gang.art === 'stampfen' ? ruck(gangplan(gang).tritte, t) : 0);
  return (
    <AbsoluteFill>
      <Kamera
        hoch={[{ sek: 0, x: x - 30, y, hoehe: 700 }]}
        quer={[{ sek: 0, x: x - 90, y, hoehe: 700 }]}
      >
        <Umgebung name="vulkaneifel_nacht" />
        <Weg />
        <Geher {...figur} y={Y} gang={gang} licht="vulkaneifel_nacht" />
      </Kamera>
      <Untertitel oben zeilen={[{ von: 0, bis: 99, text: titel }]} />
    </AbsoluteFill>
  );
}

function Zusammen() {
  const t = useSekunde();
  const wackeln = ruck(gangplan(BAND[0].gang).tritte, t);
  const fahrt = (start, hoehe, amEnde) => [
    { sek: 0, x: start, y: 700 + wackeln, hoehe },
    { sek: 4.9, x: 690, y: 640 + wackeln, hoehe: amEnde },
  ];
  return (
    <AbsoluteFill>
      <Kamera hoch={fahrt(1130, 820, 1080)} quer={fahrt(1180, 740, 900)}>
        <Umgebung name="vulkaneifel_nacht" />
        <Weg />
        {BAND.map((figur) => (
          <Geher key={figur.name} {...figur} licht="vulkaneifel_nacht" />
        ))}
      </Kamera>
    </AbsoluteFill>
  );
}

export function Clip() {
  const abschnitte = [
    ...TEILE.map((teil) => ({ name: teil.titel, lang: laenge(teil), inhalt: <Teil {...teil} /> })),
    { name: 'Alle zusammen', lang: BAND_DAUER, inhalt: <Zusammen /> },
  ];
  let ab = 0;
  return abschnitte.map(({ name, lang, inhalt }) => {
    const [a, b] = [Math.round(ab * 30), Math.round((ab + lang) * 30)];
    ab += lang;
    return (
      <Sequence key={name} name={name} from={a} durationInFrames={b - a}>
        {inhalt}
      </Sequence>
    );
  });
}
