import { createContext, useContext } from 'react';
import { Autoproll as Auto } from '../Autoproll.jsx';
import { Element as Ding } from '../Element.jsx';
import { Fundstueck as Fund } from '../fundstuecke.jsx';
import { Muff as Fussel } from '../Muff.jsx';
import { useFormat } from '../format.js';
import { Blick as Ausschnitt, F } from '../musikwettbewerb/bilder.jsx';
import { Laut as Wort } from '../musikwettbewerb/requisiten.jsx';
import * as R from './requisiten.jsx';

/* Hochformat der Geschichte „Gerd“: Jede Einstellung kann einen eigenen Ausschnitt haben, und
   Figuren und Dinge können enger stehen. Ohne Angabe gilt alles wie im Querformat. */

const Hoch = createContext(null);
const useHoch = () => {
  const angabe = useContext(Hoch);
  return useFormat() === 'hoch' ? angabe : null;
};

/**
 * Einstellung mit ihrer Angabe fürs Hochformat:
 * blick: [x, y, hoehe], orte: { name: [x, y, mass] } (mass verkleinert gegenüber dem Querformat, null lässt weg),
 * kabel: Verlauf, ganz: Die Szene hat keinen eigenen Blick.
 */
export const imHochformat = (Bild, angabe) => {
  const Einstellung = () => (
    <Hoch.Provider value={angabe}>{angabe?.ganz ? <Totale Bild={Bild} /> : <Bild />}</Hoch.Provider>
  );
  return Einstellung;
};
const Totale = ({ Bild }) =>
  useHoch() ? (
    <Blick>
      <Bild />
    </Blick>
  ) : (
    <Bild />
  );

export const Blick = ({ x, y, hoehe, children }) => {
  const [hx, hy, hh] = useHoch()?.blick ?? [x, y, hoehe];
  return (
    <Ausschnitt x={hx} y={hy} hoehe={hh}>
      {children}
    </Ausschnitt>
  );
};

/** Rückt alles darin vom Ort im Querformat an den Ort im Hochformat; x, y ist der Fußpunkt */
const An = ({ name, x, y, children }) => {
  const orte = useHoch()?.orte;
  if (!orte || !(name in orte)) return children;
  if (!orte[name]) return null;
  const [hx, hy, mass = 1] = orte[name];
  return (
    <div
      style={{
        position: 'absolute',
        width: 1920,
        height: 1080,
        transformOrigin: `${x}px ${y}px`,
        transform: `translate(${hx - x}px, ${hy - y}px) scale(${mass})`,
      }}
    >
      {children}
    </div>
  );
};
const stellbar = (Teil, name) => {
  const Stellbar = (props) => (
    <An name={typeof name === 'function' ? name(props) : name} x={props.x} y={props.y}>
      <Teil {...props} />
    </An>
  );
  return Stellbar;
};

/** Figur; neigung: Sie lehnt sich um so viele Grad um ihren Fußpunkt */
export const Person = ({ neigung, ...props }) => (
  <An name={props.n} x={props.x} y={props.y}>
    {neigung ? (
      <div
        style={{
          position: 'absolute',
          transformOrigin: `${props.x}px ${props.y}px`,
          rotate: `${neigung}deg`,
        }}
      >
        <F {...props} />
      </div>
    ) : (
      <F {...props} />
    )}
  </An>
);
export const Element = stellbar(Ding, ({ name }) => name);
export const Fundstueck = stellbar(Fund, ({ name }) => name);
export const Autoproll = stellbar(Auto, ({ name }) => name);
/* name: nur nötig, wenn dasselbe Geräusch zweimal im Bild steht */
export const Laut = stellbar(
  ({ name, ...props }) => <Wort {...props} />,
  ({ name, text }) => name ?? text,
);
export const Muff = stellbar(Fussel, ({ figur = 'muff' }) => figur);
export const Gerd = stellbar(R.Gerd, 'gerd');
export const Kind = stellbar(R.Kind, ({ art }) => art);
export const Beute = stellbar(R.Beute, 'sickelzahn');
export const Schlauchhaufen = stellbar(R.Schlauchhaufen, 'schlauch');
export const Fischstaebchen = stellbar(R.Fischstaebchen, 'fisch');
export const Kabel = ({ d }) => <R.Kabel d={useHoch()?.kabel ?? d} />;
export const Bauplan = (ort) =>
  useFormat() === 'hoch' ? (
    <R.BauplanHoch x={960} y={540} mass={1.12} dreh={-2} />
  ) : (
    <R.Bauplan {...ort} />
  );
