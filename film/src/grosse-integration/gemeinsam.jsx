import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Heft as HeftOffen, Schuessel, Wort as Comicwort } from './requisiten.jsx';
import { useFormat } from '../format.js';
import { Muff } from '../Muff.jsx';
import {
  Blick,
  Breit as BreiterMuff,
  Klein as KleinerMuff,
  N as Person,
  ding,
  useEng,
} from '../bandcasting/gemeinsam.jsx';

/* Kurzformen der Geschichte „Die große Integration“: Saal am Abend, draußen Nacht oder Tag */

export {
  Blick,
  ding,
  seite,
  useEng,
  REDET,
  RUHIG,
  SORGE,
  STOLZ,
  LACHT,
  ZWEIFEL,
} from '../bandcasting/gemeinsam.jsx';
/** Alles darin rückt im Hochformat mit den Figuren zusammen; x ist seine Mitte */
export const Eng = ({ x, children }) => (
  <div
    style={{ position: 'absolute', left: 0, top: 0, transform: `translateX(${useEng(x) - x}px)` }}
  >
    {children}
  </div>
);
/** Geräusch; hoch: eigener Ort [x, y] im Hochformat */
export const Wort = ({ hoch, x, y, ...mehr }) => {
  const eng = useEng(x);
  const [wx, wy] = useFormat() === 'hoch' && hoch ? hoch : [eng, y];
  return <Comicwort x={wx} y={wy} {...mehr} />;
};
export const Heft = ({ mass, ...mehr }) => (
  <HeftOffen mass={useFormat() === 'hoch' ? mass * 0.84 : mass} {...mehr} />
);
/** Muffs; hm: Verkleinerung im Hochformat */
export const Klein = ({ mass = 0.5, hm = 1, ...ort }) => (
  <KleinerMuff mass={useFormat() === 'hoch' ? mass * hm : mass} {...ort} />
);
export const Breit = ({ mass = 0.62, hm = 1, ...ort }) => (
  <BreiterMuff mass={useFormat() === 'hoch' ? mass * hm : mass} {...ort} />
);
export const N = Person;
/** Draußen nachts, draußen am Tag */
export const A = (props) => <Person licht="steiningen_nacht" basis={560} {...props} />;
export const D = (props) => <Person licht="steiningen_tag" basis={560} {...props} />;
/** Familie aus Allscheid: wie eine alte Fotografie */
export const Foto = (props) => <Person fotografie {...props} />;
/** Muff ohne Verschiebung durch das Hochformat */
export const MuffFrei = (props) => <Muff {...props} />;
/** Figur nach der Höhe ihres Kopfes gesetzt: k ist die Kopfmitte im Bild. Für Nahaufnahmen und halbnahe Bilder. */
const KOPF = { buergermeister: 0.58, 'crew-1': 0.62, 'crew-3': 0.565, 'crew-5': 0.54 };
const amKopf =
  (licht) =>
  ({ k = 540, basis = 1000, ...props }) => (
    <Person
      basis={basis}
      y={k + (KOPF[props.n] ?? 0.68) * hoeheVon(props.n, basis)}
      {...(licht && { licht })}
      {...props}
    />
  );
export const P = amKopf();
export const PA = amKopf('steiningen_nacht');
export const PD = amKopf('steiningen_tag');
/** Arm hebt etwas seitlich hoch; vorhalten: vor den Bauch */
export const hebt = (seite) => ({
  [`oberarm_${seite}`]: 26,
  [`unterarm_${seite}`]: 104,
  [`hand_form_${seite}`]: 'faust',
});
export const HAELT_VOR = {
  oberarm_links: 14,
  oberarm_rechts: 14,
  unterarm_links: -66,
  unterarm_rechts: -66,
  hand_form: 'faust',
};
/** Reihe von Gästen, die in der Geschichte nicht mitspielen */
const GAESTE = [
  ...['baeuerin', 'buerger-1', 'baecker', 'foersterin', 'buerger-5', 'direktorin', 'bauer'],
  ...['buerger-3', 'handwerkerin', 'buerger-6', 'sparkassenleitung', 'buerger-2'],
  ...['steinbrucharbeiter', 'buerger-4', 'tierforscherin', 'sanitaeterin'],
];
export const Gaeste = ({
  von,
  bis,
  y,
  zahl,
  ab = 0,
  blick = 'hinten',
  pose,
  basis = 420,
  ...mehr
}) =>
  Array.from({ length: zahl }, (_, i) => (
    <Person
      key={i}
      n={GAESTE[(ab + i) % GAESTE.length]}
      x={von + ((bis - von) * i) / Math.max(1, zahl - 1)}
      y={y + (i % 2) * 14}
      basis={basis}
      blick={blick}
      pose={typeof pose === 'function' ? pose(i) : pose}
      {...mehr}
    />
  ));
/** Halbnah mit einer Schüssel Nudelsalat vor dem Bauch; art: P, PA oder PD */
export const MitSchuessel = ({
  art: Wer = P,
  k = 540,
  basis = 1000,
  farbe,
  mayo,
  pose,
  ...props
}) => (
  <>
    <Wer k={k} basis={basis} pose={{ ...HAELT_VOR, ...pose }} {...props} />
    <Schuessel
      frei
      x={useEng(props.x)}
      y={k + 0.35 * hoeheVon(props.n, basis)}
      mass={(basis / 1000) * 0.92 * Math.min(1, hoeheVon(props.n, 1.15))}
      name={props.n}
      farbe={farbe}
      mayo={mayo}
    />
  </>
);
