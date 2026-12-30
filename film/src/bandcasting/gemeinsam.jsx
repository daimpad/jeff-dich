import { createContext, useContext } from 'react';
import { Muff } from '../Muff.jsx';
import { useFormat } from '../format.js';
import { Kamera } from '../Kamera.jsx';
import { F } from '../musikwettbewerb/bilder.jsx';
import { Laut as Wort } from '../lost-in-translation/requisiten.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { Nummer, fahrt, lebe, mitWeg, muffLebt, useRegie } from './leben.jsx';

/* Kurzformen für alle Szenen der Geschichte „Bandcasting“ */

const Enge = createContext([1, 0]);
/** Im Hochformat rücken alle zusammen: eng = [Faktor, Mitte] */
export const Blick = ({ eng, quer, hoch: hochBild, children }) => {
  const hoch = useFormat() === 'hoch';
  const { film, dauer } = useLage();
  const nummer = useContext(Nummer);
  const { quer: q, hoch: h } = useRegie('kamera');
  const steht = ([x, y, hoehe]) => [{ sek: 0, x, y, hoehe }];
  return (
    <Kamera
      quer={film ? fahrt(quer, q, dauer, nummer) : steht(quer)}
      hoch={film ? fahrt(hochBild, h, dauer, nummer) : steht(hochBild)}
    >
      <Enge.Provider value={hoch && eng ? eng : [1, 0]}>{children}</Enge.Provider>
    </Kamera>
  );
};
export const useEng = (x) => {
  const [faktor, mitte] = useContext(Enge);
  return mitte + (x - mitte) * faktor;
};
export const TAG = 'dorfgemeinschaftshaus_tag';
/** Figur, die im Film lebt; Teil: Bauteil, das sie zeichnet, wie F oder der Postbote */
export const Lebt = ({
  Teil: Bild = F,
  n,
  pose,
  blick = 'vorn',
  x,
  y,
  wer,
  regie = n,
  ...mehr
}) => {
  const r = useRegie(regie);
  const haltung = lebe(useLage(), n, blick, pose, r, wer);
  if (r.fort) return null;
  const wen = Bild === F ? { n } : {};
  const { kleide, haelt } = r;
  return (
    <Bild
      {...wen}
      pose={haltung}
      blick={blick}
      x={x + (r.x ?? 0)}
      y={y + (r.y ?? 0)}
      {...mehr}
      {...(kleide !== undefined && { kleide })}
      {...(haelt !== undefined && { haelt })}
    />
  );
};
export const N = ({ x, ...props }) => <Lebt basis={420} x={useEng(x)} {...props} />;
export const T = (props) => <N licht={TAG} basis={620} {...props} />;
/** Muff mit den Bewegungen der Einstellung */
export const useMuff = (figur, bild, ort) => {
  const r = useRegie(figur);
  const m = muffLebt(useLage(), figur, bild, r);
  const o = mitWeg(ort, r);
  return {
    ...o,
    fort: r.fort,
    bild: m.bild,
    dreh: o.dreh + m.dreh,
    quetsch: (ort.quetsch ?? 1) * m.quetsch,
  };
};
const Wolle = ({ figur, tag, ...ort }) => {
  const { fort, bild, ...m } = useMuff(figur, ort.bild, { ...ort, x: useEng(ort.x) });
  return fort ? null : <Muff figur={figur} bild={tag ? `tag/${bild}` : bild} {...m} />;
};
/** Muffs im Saal (Nacht); im Freien am Tag mit tag */
export const Klein = (ort) => <Wolle figur="muff" bild="meckert_vorn" mass={0.5} {...ort} />;
export const Breit = (ort) => (
  <Wolle figur="breider-muff" bild="gelangweilt_vorn" mass={0.62} {...ort} />
);
/** Lautschrift, springt im Film ins Bild; regie: Name in regie.js */
export const Laut = ({ regie = 'laut', ...ort }) => {
  const r = useRegie(regie);
  if (r.fort) return null;
  return <Wort {...ort} {...mitWeg(ort, r)} text={r.text ?? ort.text} />;
};
/** Verschiebt, dreht und vergrößert den Inhalt um den Punkt um, wie es regie.js vorgibt */
export const Bewegt = ({ regie, um = [960, 540], children }) => {
  const r = useRegie(regie);
  if (r.fort) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        transformOrigin: `${um[0]}px ${um[1]}px`,
        transform: `translate(${r.x ?? 0}px, ${r.y ?? 0}px) rotate(${r.dreh ?? 0}deg) scale(${r.mx ?? r.mass ?? 1}, ${r.my ?? r.mass ?? 1})`,
      }}
    >
      {children}
    </div>
  );
};
/** Requisit in der Hand, gezeichnet in den Einheiten der Figur; basis wie bei der Figur */
export const ding = (seite, zeichnung, basis, mehr = 1) => ({
  hand: `hand_${seite}`,
  inhalt: <Teil mass={(basis / 1160) * mehr}>{zeichnung}</Teil>,
});
export const REDET = { braue: 0.4, winkel: 0.5, auf: 0.55, zaehne: 0.6 };
export const RUHIG = { braue: 0.1, winkel: 0.25 };
export const SORGE = { braue: 0.7, lid: -0.05, winkel: -0.6 };
export const STOLZ = { braue: 0.7, lid: 0.4, winkel: 0.9 };
export const LACHT = { braue: 0.6, lid: 0.6, winkel: 1, auf: 0.9, zaehne: 1 };
export const ZWEIFEL = { braue: -0.1, lid: 0.35, winkel: -0.5 };
/** Haltung von der Seite: Gelenke und Miene */
export const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
