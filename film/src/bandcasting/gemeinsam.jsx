import { createContext, useContext } from 'react';
import { Muff } from '../Muff.jsx';
import { useFormat } from '../format.js';
import { Blick as Rahmen } from '../lost-in-translation/kulissen.jsx';
import { F } from '../musikwettbewerb/bilder.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';

/* Kurzformen für alle Szenen der Geschichte „Bandcasting“ */

const Enge = createContext([1, 0]);
/** Im Hochformat rücken alle zusammen: eng = [Faktor, Mitte] */
export const Blick = ({ eng, children, ...mehr }) => {
  const hoch = useFormat() === 'hoch';
  return (
    <Rahmen {...mehr}>
      <Enge.Provider value={hoch && eng ? eng : [1, 0]}>{children}</Enge.Provider>
    </Rahmen>
  );
};
export const useEng = (x) => {
  const [faktor, mitte] = useContext(Enge);
  return mitte + (x - mitte) * faktor;
};
export const TAG = 'dorfgemeinschaftshaus_tag';
export const N = ({ x, ...props }) => <F basis={420} x={useEng(x)} {...props} />;
export const T = (props) => <N licht={TAG} basis={620} {...props} />;
/** Muffs im Saal (Nacht); im Freien am Tag mit tag */
export const Klein = ({ bild = 'meckert_vorn', mass = 0.5, tag, x, ...ort }) => (
  <Muff bild={tag ? `tag/${bild}` : bild} mass={mass} x={useEng(x)} {...ort} />
);
export const Breit = ({ bild = 'gelangweilt_vorn', mass = 0.62, tag, x, ...ort }) => (
  <Muff figur="breider-muff" bild={tag ? `tag/${bild}` : bild} mass={mass} x={useEng(x)} {...ort} />
);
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
