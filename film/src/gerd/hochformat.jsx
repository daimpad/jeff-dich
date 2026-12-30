import { createContext, useContext } from 'react';
import { Autoproll as Auto } from '../Autoproll.jsx';
import { Element as Ding } from '../Element.jsx';
import { Fundstueck as Fund } from '../fundstuecke.jsx';
import { useFormat } from '../format.js';
import { Blick as Ausschnitt, F } from '../musikwettbewerb/bilder.jsx';
import { Laut as Wort } from '../musikwettbewerb/requisiten.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { Aufspringen, Fussel, gelaufen, lebendig, sprung } from './leben.jsx';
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
/* Im Film fährt die Kamera auch in der Totale ein wenig, dafür braucht sie einen Blick */
const Totale = ({ Bild }) => {
  const [hoch, { film }] = [useHoch(), useLage()];
  return hoch || film ? (
    <Blick>
      <Bild />
    </Blick>
  ) : (
    <Bild />
  );
};

/**
 * fahrt: Weg der Kamera im Film, Wegpunkte [Sekunde, dx, dy, Faktor der Höhe] gegenüber dem Ausschnitt.
 * Ohne Angabe rückt sie bis zum Schnitt langsam etwas näher.
 */
export const Blick = ({ x = 960, y = 540, hoehe = 1080, fahrt, children }) => {
  const [hx, hy, hh] = useHoch()?.blick ?? [x, y, hoehe];
  const { film, dauer } = useLage();
  const punkte = fahrt ?? [
    [0, 0, 0, 1],
    [dauer, 0, 0, 0.94],
  ];
  const weg = film
    ? punkte.map(([sek, dx, dy, f]) => ({
        sek,
        x: hx + dx,
        y: hy + dy,
        hoehe: hh * f,
        gleichmaessig: !fahrt,
      }))
    : undefined;
  return (
    <Ausschnitt x={hx} y={hy} hoehe={hh} fahrt={weg}>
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
/* weg: Versatz [x, y] im Film, etwa im Fahren oder Fallen */
const stellbar = (Teil, name) => {
  const Stellbar = ({ weg: [dx, dy] = [0, 0], ...props }) => (
    <An name={typeof name === 'function' ? name(props) : name} x={props.x} y={props.y}>
      <Teil {...props} x={props.x + dx} y={props.y + dy} />
    </An>
  );
  return Stellbar;
};

/**
 * Figur; neigung: Sie lehnt sich um so viele Grad um ihren Fußpunkt. Im Film lebt sie (leben.jsx);
 * weg: Versatz [x, y], kommt: { von, dauer } läuft aus dieser Entfernung herbei.
 */
export const Person = ({ neigung, weg = [0, 0], kommt, ...angaben }) => {
  const lage = useLage();
  const lauf = gelaufen(lage, kommt, angaben.pose);
  const [hx, hy] = sprung(lage, angaben.n);
  const props = {
    ...angaben,
    x: angaben.x + weg[0] + lauf.x + hx,
    y: angaben.y + weg[1] + hy,
    pose: lauf.x ? lauf.pose : lebendig(lage, angaben.n, angaben.blick, angaben.pose),
  };
  return (
    <An name={props.n} x={angaben.x} y={angaben.y}>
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
};
export const Element = stellbar(Ding, ({ name }) => name);
export const Fundstueck = stellbar(Fund, ({ name }) => name);
/* Fahrer und Beifahrerin bewegen beim Sprechen die Lippen */
export const Autoproll = stellbar(
  (props) => {
    const { film, laut } = useLage();
    const reden = film ? { fahrer: laut('fahrer'), mitfahrer: laut('beifahrer') } : undefined;
    return <Auto reden={reden} {...props} />;
  },
  ({ name }) => name,
);
/* name: nur nötig, wenn dasselbe Geräusch zweimal im Bild steht */
export const Laut = stellbar(
  ({ name, ...props }) => (
    <Aufspringen name={name ?? props.text} x={props.x} y={props.y}>
      <Wort {...props} />
    </Aufspringen>
  ),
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
    <R.BauplanHoch x={960} y={622} mass={0.94} dreh={-2} />
  ) : (
    <R.Bauplan {...ort} />
  );
