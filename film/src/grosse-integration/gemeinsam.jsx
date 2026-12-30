import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { gehen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { Heft as HeftOffen, Schuessel, Wort as Comicwort } from './requisiten.jsx';
import { useFormat } from '../format.js';
import { Muff } from '../Muff.jsx';
import {
  Blick as Rahmen,
  Breit as BreiterMuff,
  Klein as KleinerMuff,
  N as Stehend,
  ding,
  useEng,
} from '../bandcasting/gemeinsam.jsx';
import { SCHNITTE } from './schnitte.js';
import { belebe, muffspiel, useSpiel, zug } from './spiel.jsx';

/* Kurzformen der Geschichte „Die große Integration“: Saal am Abend, draußen Nacht oder Tag */

export {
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
/**
 * Ausschnitt; im Film fährt die Kamera langsam heran und schneidet auf die Gesichter (schnitte.js).
 * ruhig: ohne Fahrt.
 */
export const Blick = ({ quer, hoch, ruhig, ...mehr }) => {
  const s = useSpiel();
  if (!s.film) return <Rahmen quer={quer} hoch={hoch} {...mehr} />;
  const teile = SCHNITTE[s.nummer] ?? [[0]];
  const i = Math.max(
    0,
    teile.findLastIndex(([ab]) => s.t >= ab),
  );
  const [ab, nahQuer, nahHoch] = teile[i];
  const bis = teile[i + 1]?.[0] ?? s.dauer;
  const u = ruhig ? 0 : (s.t - ab) / (bis - ab);
  // Je länger die Einstellung steht, desto weiter fährt die Kamera, höchstens um ein Zwölftel
  const weg = Math.min(0.08, 0.018 * (bis - ab));
  const heran = ([x, y, h]) => [x, y, h * (1 - weg * u)];
  return <Rahmen quer={heran(nahQuer ?? quer)} hoch={heran(nahHoch ?? hoch)} {...mehr} />;
};
/**
 * Figur; im Film atmet sie, blinzelt und spricht ihre Sätze. ruhig: ohne eigene Bewegung.
 * wie(t, s) gibt nur im Film dx, dy und Teile der Pose dazu: { dx, dy, pose: { …, gesicht: { … } } }.
 */
const Person = ({ ruhig, pose, wie, x, y, ...props }) => {
  const s = useSpiel();
  const { dx = 0, dy = 0, pose: dazu } = (s.film && wie?.(s.t, s)) || {};
  const ganz =
    dazu && typeof pose !== 'string'
      ? { ...pose, ...dazu, gesicht: { ...pose?.gesicht, ...dazu.gesicht } }
      : pose;
  return (
    <div data-wer={props.n} style={{ display: 'contents' }}>
      <Stehend
        x={x + dx}
        y={y + dy}
        pose={ruhig ? ganz : belebe(props.n, ganz, props.blick, s)}
        {...props}
      />
    </div>
  );
};
/** Zeitpunkt: Sekunde oder aus den Sätzen gerechnet, (s) => s.bis(0) */
const wann = (wert, s) => (typeof wert === 'function' ? wert(s) : wert);
/** Bewegt seinen Inhalt im Film: wie(t, s) gibt x, y, dreh, mass, sx, sy oder weg; um ist der Drehpunkt [x, y] */
export const Regung = ({ wie, um: [ux, uy] = [0, 0], children }) => {
  const s = useSpiel();
  if (!s.film || !wie) return children;
  const { x = 0, y = 0, dreh = 0, mass = 1, sx = 1, sy = 1, weg } = wie(s.t, s);
  if (weg) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        transformOrigin: `${ux}px ${uy}px`,
        transform: `translate(${x}px, ${y}px) rotate(${dreh}deg) scale(${mass * sx}, ${mass * sy})`,
      }}
    >
      {children}
    </div>
  );
};
/** Im Film erst ab der Sekunde ab zu sehen, bis zur Sekunde bis */
export const Erst = ({ ab = 0, bis = Infinity, children }) => {
  const s = useSpiel();
  return !s.film || (s.t >= wann(ab, s) && s.t < wann(bis, s)) ? children : null;
};
/** Alles darin rückt im Hochformat mit den Figuren zusammen; x ist seine Mitte */
export const Eng = ({ x, children }) => (
  <div
    style={{ position: 'absolute', left: 0, top: 0, transform: `translateX(${useEng(x) - x}px)` }}
  >
    {children}
  </div>
);
/** Geräusch; hoch: eigener Ort [x, y] im Hochformat. Im Film springt es zur Sekunde ab auf und zittert, bis es verschwindet */
export const Wort = ({ hoch, x, y, ab = 0, bis = Infinity, ...mehr }) => {
  const s = useSpiel();
  const eng = useEng(x);
  const [wx, wy] = useFormat() === 'hoch' && hoch ? hoch : [eng, y];
  const wort = <Comicwort x={wx} y={wy} {...mehr} />;
  if (!s.film) return wort;
  const alter = s.t - wann(ab, s);
  if (alter < 0 || s.t >= wann(bis, s)) return null;
  const auf = zug(alter, 0, 0.12, 0.4, 1.18) - zug(alter, 0.12, 0.24, 0, 0.18);
  const zittert = 2.4 * Math.exp(-alter) + 0.5;
  return (
    <Regung um={[wx, wy]} wie={(t) => ({ mass: auf, dreh: zittert * Math.sin(t * 29) })}>
      {wort}
    </Regung>
  );
};
export const Heft = ({ mass, ...mehr }) => (
  <HeftOffen mass={useFormat() === 'hoch' ? mass * 0.84 : mass} {...mehr} />
);
/** Muffs; hm: Verkleinerung im Hochformat; wie(t, s): dx, dy, quetsch, dreh oder bild im Film */
const muffAls = (Roh, figur, grund, normal) =>
  function Wollmaus({ mass = normal, hm = 1, bild = grund, wie, x, y, ...ort }) {
    const s = useSpiel();
    const { dx = 0, dy = 0, ...regung } = (s.film && wie?.(s.t, s)) || {};
    return (
      <div data-wer={figur} style={{ display: 'contents' }}>
        <Roh
          mass={useFormat() === 'hoch' ? mass * hm : mass}
          x={x + dx}
          y={y + dy}
          {...muffspiel(figur, regung.bild ?? bild, s)}
          {...ort}
          {...(regung.quetsch && { quetsch: regung.quetsch })}
          {...(regung.dreh && { dreh: regung.dreh })}
        />
      </div>
    );
  };
export const Klein = muffAls(KleinerMuff, 'muff', 'meckert_vorn', 0.5);
export const Breit = muffAls(BreiterMuff, 'breider-muff', 'gelangweilt_vorn', 0.62);
export const N = Person;
/** Draußen nachts, draußen am Tag */
export const A = (props) => <Person licht="steiningen_nacht" basis={560} {...props} />;
export const D = (props) => <Person licht="steiningen_tag" basis={560} {...props} />;
/** Familie aus Allscheid: wie eine alte Fotografie */
export const Foto = (props) => <Person fotografie {...props} />;
/** Muff ohne Verschiebung durch das Hochformat */
export const MuffFrei = (props) => <Muff {...props} />;
export { fall, useSpiel, useWert, zug } from './spiel.jsx';
/** Beine und Weg beim Gehen: von dx nach null in dauer Sekunden, danach steht die Figur. Für wie einer Figur von der Seite */
export const geht = (t, dx, dauer = Infinity, tempo = Math.abs(dx) / dauer, basis = 560) => {
  if (t >= dauer) return {};
  const weg = tempo * t * -Math.sign(dx);
  const { y, kopf: _k, oberkoerper: _o, ...gang } = gehen((Math.abs(weg) / (0.72 * basis)) % 1);
  const beine = Object.fromEntries(Object.entries(gang).filter(([k]) => /schenkel|fuss/.test(k)));
  return { dx: dx + weg, dy: 0, pose: { ...beine, y } };
};
/** Schlag auf die Schenkel zum Wort: Hände hoch, im Moment ab wieder unten */
export const schenkelschlag = (t, ab) => {
  const hoch = zug(t, ab - 0.4, ab - 0.12) * (1 - zug(t, ab - 0.12, ab));
  return {
    pose: {
      oberarm_links: 9 + 14 * hoch,
      oberarm_rechts: 9 + 14 * hoch,
      unterarm_links: -24 + 74 * hoch,
      unterarm_rechts: -24 + 74 * hoch,
    },
  };
};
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
