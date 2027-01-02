import { Img, staticFile, useVideoConfig } from 'remotion';
import { gehen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { gehenFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { huschen, kriechen } from '../muffgang.js';
import { Terminbild as Schlussbild } from '../Terminbild.jsx';
import { Rohr } from '../abspann/Rohr.jsx';
import { Comicschrift } from '../abspann/Comicschrift.jsx';
import { FARBE } from '../schrift.js';
import { Flaeche, Ort, feder, klemme, mische, stufe } from '../danke-fuers-holz/helfer.jsx';
import {
  BETRETEN,
  F,
  FREUDE,
  GESTE,
  Leute as Reihe,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Laut, Sabberspur, Teil } from '../musikwettbewerb/requisiten.jsx';
import {
  FUNDE,
  Buehne,
  BuehneFern,
  Grasrand,
  KX,
  KY,
  Kabine,
  Kloplatz,
  Leitung,
  Unterwelt,
  Wiesenblick,
} from './kulissen.jsx';
import { BM, Breit, KM, Klein } from './muffs.jsx';
import { Ruck, TauschAnfang, TauschEnde, Wirbel } from './rohrtausch.jsx';
import { Globus, ImRohr } from './weltkugel.jsx';
import { Cockpit, Zittern } from './cockpit.jsx';
import { AusPapier, Menge } from './papier.jsx';
import * as R from './requisiten.jsx';
import { Rutsche } from './rutsche.jsx';
import { GAST, Fahrt, fall, huepf, lebt, tuer, tuerZu, useHoch, useSpiel } from './spiel.jsx';

export const TAG = 'steiningen_tag';
/** Wer in den Sätzen welche Figur ist */
const ROLLE = {
  oma: 'Oma',
  zahnputzer: 'Mann',
  braut: 'Braut',
  pilotin: 'Pilotin',
  [GAST]: 'Gast',
  sparkassenleitung: 'Sparkassenleitung',
  baecker: 'Bäcker',
  lehrer: 'Lehrer',
  baerenfigur: 'Bär',
};

// Das Maß der Figuren hat oben Luft, daher der Zuschlag: So reichen Erwachsene bis über den Riegel der Tür
export const P = ({ basis = 345, pose, ...props }) => {
  const { t, mund, spricht, papier } = useSpiel();
  const wer = ROLLE[props.n];
  if (papier) return <AusPapier {...props} {...{ papier, pose, wer }} basis={basis * 1.22} />;
  return (
    <F
      licht={TAG}
      {...props}
      pose={lebt(props.n, pose, t, mund(wer), spricht(wer))}
      basis={basis * 1.22}
    />
  );
};
/** Mehrere Personen, die weiter vorn vor denen dahinter; Angaben wie bei Leute im „Musikwettbewerb“ */
export const Leute = (props) => {
  const { papier } = useSpiel();
  if (!papier) return <Reihe {...props} />;
  const { liste, basis, bezug } = props;
  return [...liste]
    .sort((a, b) => a[2] - b[2])
    .map(([n, x, y, pose, blick = 'hinten']) => (
      <P
        key={`${n}-${x}`}
        {...{ n, x, y, pose, blick }}
        basis={(basis * (1 + (y / bezug - 1) * 1.4)) / 1.22}
      />
    ));
};
/** Staubwolke eines Muffs; aus Papier sind die Flocken kleiner und ohne Umriss */
const Staub = (props) => {
  const { papier } = useSpiel();
  const wolke = <Zerstieben {...props} />;
  return papier ? <div data-wolke="">{wolke}</div> : wolke;
};
const Terminbild = () => <Schlussbild Menge={Menge} />;
export const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
/** Lautschrift, die aufspringt und wieder verschwindet */
const Knall = ({ ab, bis = ab + 1.1, mass = 1, ...laut }) => {
  const { t } = useSpiel();
  if (t < ab || t > bis) return null;
  return <Laut {...laut} mass={mass * feder(t - ab)} />;
};

const KANNE = (
  <>
    <Element name="kaffeekanne" zeit="tag" x={-70} y={-96} mass={0.62} />
    <Element name="tasse" zeit="tag" x={-8} y={-96} mass={0.55} />
  </>
);
/** Oma an ihrem Tisch vor den Kabinen */
const Tisch = ({ x, y, mass = 1, mit = KANNE }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${mass})` }}>
    <Element name="biergarnitur" zeit="tag" x={0} y={0} mass={0.86} />
    {mit}
  </div>
);
export const BRETT = (mass = 0.62, hand = 'hand_links') => ({
  hand,
  inhalt: <R.Klemmbrett mass={mass} y={26 * mass} dreh={hand === 'hand_links' ? 8 : -8} />,
});
const TASSE = (mass = 0.6) => ({
  hand: 'hand_rechts',
  inhalt: <Element name="tasse" zeit="tag" x={-6} y={18} mass={mass} />,
});
export const HAELT_BRETT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };
const BRETT_RECHTS = { oberarm_rechts: 24, unterarm_rechts: -72, hand_form_rechts: 'faust' };
/** Tasse in der Hand; schluck 0 bis 1 führt sie zum Mund */
const trinkt = (schluck = 0) => ({
  oberarm_rechts: mische(24, 30, schluck),
  unterarm_rechts: mische(96, 142, schluck),
  hand_form_rechts: 'faust',
});
export const TRAEGT_VOR = {
  oberarm_links: 16,
  unterarm_links: -84,
  oberarm_rechts: 16,
  unterarm_rechts: -84,
  hand_form: 'faust',
};

/* ---------- 1. Die Nacht davor ---------- */

const NachtTotale = () => {
  const { t } = useSpiel();
  const klein = huschen(t, 0.28, { ruck: 0.24, rucke: 4, pause: 1.1 });
  const breit = kriechen(t, 0.34, { dauer: 1.7 });
  const sieht = klein.haelt && klein.ruhe > 0.25 && klein.ruhe < 0.85;
  return (
    <Fahrt
      quer={[
        [0, 960, 540, 1080],
        [1.2, 960, 540, 1080],
        [4.6, 700, 760, 600],
      ]}
      hoch={[
        [0, 420, 540, 1080],
        [4.6, 590, 640, 900],
      ]}
    >
      <Kloplatz funde={FUNDE.nacht} zeit="nacht" rot={[5]}>
        <Klein
          tag={false}
          bild={sieht ? 'ertappt_halb_links' : 'ertappt_seite_rechts'}
          x={470 + klein.x}
          y={900}
          mass={0.28}
          quetsch={klein.quetsch}
        />
        <Sabberspur x1={60} x2={330 + breit.x} y={926} />
        <Breit
          tag={false}
          bild="gelangweilt_seite_rechts"
          x={350 + breit.x}
          y={930}
          mass={0.34}
          quetsch={breit.quetsch}
        />
        <Grasrand zeit="nacht" />
      </Kloplatz>
    </Fahrt>
  );
};
/** Die beiden vor den Klos: Schwärmen und Sabotage */
const Schwaermen = () => (
  <Fahrt
    quer={[
      [0, 700, 800, 560],
      [10, 700, 810, 500],
    ]}
    hoch={[
      [0, 760, 760, 640],
      [10, 700, 780, 640],
    ]}
  >
    <Kloplatz zeit="nacht" rot={[5]}>
      <Breit tag={false} bild="gelangweilt_halb_rechts" x={410} y={985} mass={0.6} />
      <Klein tag={false} bild="selbstzufrieden_halb_links" x={860} y={975} mass={0.6} />
      <Grasrand zeit="nacht" y={1078} />
    </Kloplatz>
  </Fahrt>
);
/** Figur in der Schüssel, Maße der Kabine: Was unter der Brille liegt, ist nicht zu sehen */
const InSchuessel = ({ figur, bild, b, h, fuss, mass, tief, dreh = 0 }) => (
  <g>
    <clipPath id={`schuessel-${figur}`}>
      <path d="M-90 -400H90V-148H33A33 8.5 0 0 1 -33 -148H-90Z" />
    </clipPath>
    <g clipPath={`url(#schuessel-${figur})`}>
      <image
        href={staticFile(`figuren/${figur}/tag/${bild}.svg`)}
        x={(-b / 2) * mass}
        y={-148 + tief - fuss * mass}
        width={b * mass}
        height={h * mass}
        transform={`rotate(${dreh} 0 -148)`}
      />
    </g>
  </g>
);
/** Durch die Drei in die Höhle: Der kleine springt, der breite bleibt in der Schüssel stecken */
const InsKlo = () => {
  const { t } = useSpiel();
  const sprung = klemme((t - 1) / 0.5);
  const klemmt = t > 2.1;
  const druck = Math.abs(Math.sin(t * 6));
  return (
    <Fahrt
      quer={[
        [0, KX(3) - 40, 700, 560],
        [1.9, KX(3), 640, 420],
        [2.1, KX(3), 600, 270, true],
        [4.6, KX(3), 600, 250],
      ]}
      hoch={[
        [0, KX(3), 680, 700],
        [2.1, KX(3), 590, 400, true],
        [4.6, KX(3), 590, 370],
      ]}
    >
      <Kloplatz
        zeit="nacht"
        rot={[5]}
        offen={{
          3: [
            'leer',
            tuer(t, 0, 0.35),
            klemmt ? (
              <InSchuessel
                figur="breider-muff"
                bild={t < 3.7 ? 'ratlos_vorn' : 'ertappt_vorn'}
                b={900}
                h={440}
                fuss={400}
                mass={0.185}
                tief={mische(20 + 4 * druck, 90, stufe(t, 3.7, 3.95))}
              />
            ) : (
              sprung >= 1 && (
                <InSchuessel
                  figur="muff"
                  bild="hinten"
                  b={520}
                  h={330}
                  fuss={300}
                  mass={0.2}
                  tief={mische(10, 80, stufe(t, 1.5, 1.95))}
                  dreh={-8}
                />
              )
            ),
          ],
        }}
      >
        {sprung < 1 && (
          <Klein
            tag={false}
            bild="meckert_halb_links"
            x={mische(KX(3) + 170, KX(3), sprung)}
            y={mische(862, 640, sprung) - 70 * Math.sin(sprung * Math.PI)}
            mass={mische(0.42, 0.22, sprung)}
          />
        )}
        {!klemmt && (
          <Breit
            tag={false}
            bild="gelangweilt_halb_rechts"
            x={KX(3) - 235 + 10 * t}
            y={905}
            mass={0.46}
          />
        )}
        <Knall ab={3.8} bis={4.6} text="Plopp" x={KX(3) - 66} y={458} dreh={-8} groesse={38} />
      </Kloplatz>
    </Fahrt>
  );
};
/** Unten: Der kleine ist da, der breite kommt nicht aus dem Rohr */
const Ankunft = () => {
  const { t, satz } = useSpiel();
  const x = KX(3) * 0.8 + 190;
  const frei = satz(1) + 1.1;
  const f = fall(t - frei, 1, 0.3);
  return (
    <Fahrt
      quer={[
        [0, x - 40, 800, 460],
        [5, x - 40, 810, 420],
      ]}
      hoch={[
        [0, x - 60, 740, 620],
        [5, x - 60, 760, 560],
      ]}
    >
      <Unterwelt zeit="nacht" offenesRohr={3}>
        <Breit
          tag={false}
          bild={t < frei ? 'ratlos_vorn' : 'ertappt_vorn'}
          x={x + (t < frei ? 3 * Math.sin(t * 15) : 0)}
          y={920 - 72 * f.hoch}
          mass={0.42}
          quetsch={t < frei ? 1.45 : f.quetsch}
        />
        <Flaeche>
          <Leitung farbe="#8a5aa8" breite={84} d={`M${x} 640V702`} muffen={[[x, 700]]} />
        </Flaeche>
        <Klein tag={false} bild="meckert_halb_rechts" x={x - 215} y={925} mass={0.44} />
      </Unterwelt>
    </Fahrt>
  );
};
const RohreTotale = () => {
  const { satz } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 960, 250, 500],
        [0.9, 960, 540, 1080],
        [satz(2) - 0.2, 960, 560, 1040],
        [satz(2) - 0.15, 860, 800, 470, true],
      ]}
      hoch={[
        [0, 1100, 300, 600],
        [0.9, 1240, 610, 940],
        [satz(2) - 0.2, 1250, 640, 860],
        [satz(2) - 0.15, 800, 740, 640, true],
      ]}
    >
      <Unterwelt zeit="nacht" offenesRohr={3}>
        <Breit tag={false} bild="ratlos_halb_links" x={1260} y={915} mass={0.5} />
        <Klein tag={false} bild="gelangweilt_halb_rechts" x={760} y={905} mass={0.42} />
      </Unterwelt>
    </Fahrt>
  );
};
const Umstecken = () => {
  const { t } = useSpiel();
  // Er zerrt in Rucken, das Rohr gibt nach
  const ruck = Math.max(0, Math.sin(t * 5.2)) ** 3;
  return (
    <Fahrt
      quer={[
        [0, 985, 790, 540],
        [5, 960, 800, 450],
      ]}
      hoch={[
        [0, 850, 740, 660],
        [2.6, 850, 740, 640],
        [2.65, 1130, 760, 640, true],
        [3.6, 1130, 760, 620],
        [3.65, 790, 770, 540, true],
        [5, 790, 770, 520],
      ]}
    >
      <Unterwelt zeit="nacht" vertauscht>
        <Breit
          tag={false}
          bild={t > 2.4 ? 'gaehnt_halb_links' : 'gelangweilt_halb_links'}
          x={1235 - 6 * ruck}
          y={955}
          mass={0.62}
        />
        <Flaeche style={{ transform: `translate(${-14 * ruck}px, ${2 * ruck}px)` }}>
          <Leitung farbe="#c79a2c" breite={54} d="M826 896L1146 944" muffen={[[846, 899, 98]]} />
          <ellipse
            cx={1148}
            cy={944}
            rx={11}
            ry={27}
            transform="rotate(8 1148 944)"
            fill="#05090b"
            stroke="#0b1113"
            strokeWidth={4}
          />
        </Flaeche>
        <Klein
          tag={false}
          bild="meckert_halb_rechts"
          x={735 - 20 * ruck}
          y={950}
          mass={0.6}
          dreh={-5 * ruck}
        />
      </Unterwelt>
    </Fahrt>
  );
};

/* ---------- 2. Einer weniger ---------- */

const GEHT = {
  oberarm_links: 10,
  oberarm_rechts: -8,
  oberschenkel_links: 6,
  unterschenkel_links: 8,
};
/** Geht von uns weg in die Kabine n, von Sekunde ab bis zu; danach ist die Figur verschwunden */
const GehtHinein = ({ n, kabine, ab = 0, zu, von = 60, basis = 345, ...mehr }) => {
  const { t } = useSpiel();
  if (t > zu) return null;
  const u = klemme((t - ab) / (zu - ab));
  return (
    <P
      n={n}
      blick="hinten"
      x={KX(kabine) + mische(von, 4, u)}
      y={mische(880, 768, u)}
      basis={mische(basis * 1.13, basis * 0.92, u)}
      pose={gehenFrontal((t * 1.5) % 1)}
      {...mehr}
    />
  );
};
/** Der Gast muss dringend und meldet sich beim Nachbarn ab */
const Muss = () => {
  const { t } = useSpiel();
  const zappelt = Math.sin(t * 13);
  return (
    <Fahrt
      quer={[
        [0, KX(3) - 60, 640, 620],
        [7, KX(3) - 40, 630, 560],
      ]}
      hoch={[
        [0, KX(3) - 60, 640, 760],
        [7, KX(3) - 60, 630, 700],
      ]}
    >
      <Kloplatz rot={[5]}>
        <P
          n="buerger-6"
          x={KX(3) - 190}
          y={895}
          basis={430}
          blick="rechts"
          pose={seite({ oberarm_nah: 14, unterarm_nah: 62, kopf: 3 }, NEUGIER)}
        />
        <P
          n={GAST}
          x={KX(3) + 60 + 3 * zappelt}
          y={895 - 7 * Math.abs(zappelt)}
          basis={430}
          blick="links"
          pose={seite(
            {
              oberarm_nah: 20,
              unterarm_nah: 66,
              oberarm_fern: 26,
              unterarm_fern: 58,
              oberschenkel_nah: 26 + 8 * zappelt,
              unterschenkel_nah: 42 + 10 * zappelt,
              oberschenkel_fern: 12 - 5 * zappelt,
              unterschenkel_fern: 20 - 6 * zappelt,
              oberkoerper: 9,
            },
            { ...FREUDE, braue: 0.9, winkel: 0.5 },
          )}
        />
      </Kloplatz>
    </Fahrt>
  );
};
const HineinVier = () => {
  const { t } = useSpiel();
  const auf = t < 2 ? tuer(t, 0.15, 0.4) : tuerZu(t, 2.05);
  return (
    <Fahrt
      quer={[
        [0, KX(4) - 60, 620, 660],
        [2.2, KX(4) - 20, 600, 560],
        [2.7, KX(4) + 40, 575, 250, true],
        [5, KX(4) + 40, 575, 230],
      ]}
      hoch={[
        [0, KX(4), 610, 700],
        [2.2, KX(4), 600, 620],
        [2.7, KX(4) + 40, 540, 330, true],
        [5, KX(4) + 40, 540, 310],
      ]}
    >
      <Kloplatz
        funde={FUNDE.tag}
        offen={{ 4: ['leer', auf] }}
        rot={t > 2.9 && t < 3.9 ? [4, 5] : [5]}
      >
        <GehtHinein n={GAST} kabine={4} zu={2} />
      </Kloplatz>
    </Fahrt>
  );
};
const Plopp = () => {
  const { t, papier } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, KX(4), 570, 480],
        [2.7, KX(4), 570, 410],
      ]}
      hoch={[
        [0, KX(4) - 20, 560, 620],
        [2.7, KX(4) - 20, 560, 560],
      ]}
    >
      <Kloplatz offen={{ 4: ['leer', tuer(t, 0.55, 0.5)] }}>
        <Knall
          ab={papier ? 0.8 : 0.35}
          bis={papier ? 2 : 1.7}
          text="Plopp"
          x={KX(4) - 66}
          y={458}
          dreh={-8}
          groesse={38}
        />
      </Kloplatz>
    </Fahrt>
  );
};
const Triumph = () => {
  const { t, satz } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 830, 850, 460],
        [satz(1) - 0.15, 830, 850, 430],
        [satz(1) - 0.1, 1000, 850, 400, true],
        [satz(2) - 0.15, 1000, 850, 390],
        [satz(2) - 0.1, 740, 860, 390, true],
        [7, 740, 860, 370],
      ]}
      hoch={[
        [0, 760, 790, 580],
        [satz(1) - 0.15, 760, 790, 560],
        [satz(1) - 0.1, 1040, 790, 580, true],
        [satz(2) - 0.15, 1040, 790, 560],
        [satz(2) - 0.1, 730, 800, 560, true],
        [7, 730, 800, 540],
      ]}
    >
      <Kloplatz>
        <Breit
          bild={t < satz(1) ? 'gelangweilt_halb_links' : 'ratlos_halb_links'}
          x={1050}
          y={1000}
          mass={0.62}
        />
        <Klein
          bild={t < satz(2) - 0.2 ? 'selbstzufrieden_vorn' : 'meckert_halb_rechts'}
          x={700}
          y={1000}
          mass={0.62}
        />
        <R.Strichliste zahl={t > 0.55 ? 1 : 0} x={872} y={1016} mass={1.02} dreh={6} />
        <Grasrand y={1078} />
      </Kloplatz>
    </Fahrt>
  );
};

/* ---------- 3. Vier ist Lissabon ---------- */

export const Putzer = (props) => <P n="zahnputzer" traegt={<R.Zahnbuerste />} {...props} />;
/** Tritt aus der Kabine n heraus zur Seite: Ort und Größe zwischen Schwelle und Standpunkt */
const heraus = (t, ab, dauer, kabine, [x, y], basis) => {
  const u = stufe(t, ab, ab + dauer);
  return {
    x: mische(KX(kabine) + 6, x, u),
    y: mische(766, y, u),
    basis: mische(basis * 0.92, basis, u),
    da: t > ab,
    geht: u < 1,
  };
};
const BomDia = () => {
  const { t } = useSpiel();
  const { da, geht, ...ort } = heraus(t, 0.5, 0.7, 4, [KX(4) + 128, 806], 350);
  return (
    <Fahrt
      quer={[
        [0, KX(4) + 10, 590, 540],
        [3, KX(4) + 40, 580, 440],
      ]}
      hoch={[
        [0, KX(4) + 10, 590, 660],
        [3, KX(4) + 60, 580, 580],
      ]}
    >
      <Kloplatz offen={{ 4: ['lissabon', tuer(t, 0, 0.45)] }}>
        {da && (
          <Putzer
            {...ort}
            pose={tut(
              geht
                ? gehenFrontal((t * 1.5) % 1)
                : { oberarm_rechts: 30, unterarm_rechts: -60, ...GEHT },
              { ...STAUNEN, rund: 0, auf: 0 },
              t > 1.9 ? 0.9 : -0.9,
              6,
            )}
          />
        )}
      </Kloplatz>
    </Fahrt>
  );
};
const OmaMustert = () => {
  const { t, satz } = useSpiel();
  const schluck = stufe(t, 0.45, 0.8) - stufe(t, 1.15, 1.5);
  const los = satz(0);
  return (
    <Fahrt
      quer={[
        [0, 985, 606, 560],
        [los - 0.1, 985, 606, 530],
        [los, 850, 560, 380, true],
        [6, 850, 560, 350],
      ]}
      hoch={[
        [0, 930, 560, 1060],
        [los - 0.1, 910, 560, 1000],
        [los, 790, 540, 640, true],
        [6, 790, 540, 610],
      ]}
    >
      <Wiesenblick>
        <P
          n="oma"
          x={800}
          y={885}
          basis={520}
          pose={tut(
            { ...HAELT_BRETT, ...trinkt(schluck) },
            { braue: 0.7, winkel: 0.4, auf: 0.25, blick_y: t < 0.45 ? 0.8 : 0 },
            0.9,
            5 - 6 * schluck,
          )}
          haelt={[BRETT(0.85), TASSE(1.05)]}
        />
        <Putzer
          x={1260}
          y={950}
          basis={640}
          blick="hinten"
          pose={{ kopf: -5 }}
          traegt={undefined}
        />
      </Wiesenblick>
    </Fahrt>
  );
};
const OmaTisch = () => {
  const { t } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 960, 540, 1080],
        [2.6, 960, 600, 860],
        [2.65, 790, 640, 480, true],
        [6.2, 790, 640, 440],
      ]}
      hoch={[
        [0, 860, 580, 1000],
        [1.9, 860, 600, 900],
        [1.95, 1280, 640, 800, true],
        [3.3, 1290, 640, 760],
        [3.35, 790, 600, 680, true],
        [6.2, 790, 600, 640],
      ]}
    >
      <Kloplatz offen={{ 4: 'lissabon' }}>
        <P
          n="oma"
          x={760}
          y={900}
          basis={440}
          pose={tut(
            { ...BRETT_RECHTS, ...GESTE.zeigen('links') },
            { winkel: 0.3, auf: 0.5, blick_y: t > 3.6 ? 0.7 : 0 },
            t > 3.6 ? -0.2 : 0.8,
            4,
          )}
          haelt={BRETT(0.64, 'hand_rechts')}
        />
        <Tisch x={860} y={975} mass={1.25} />
        <P
          n="buerger-3"
          blick="links"
          x={1180}
          y={930}
          basis={440}
          pose={seite({ kopf: 4 }, STAUNEN)}
        />
        <P
          n="crew-2"
          blick="links"
          x={1340}
          y={915}
          basis={430}
          pose={seite({ oberarm_fern: 34, unterarm_fern: 100 }, NEUGIER)}
        />
        <P
          n="kind-1"
          blick="links"
          x={1460}
          y={940}
          basis={440}
          pose={seite({ kopf: 8, y: -huepf(t % 0.8, 0.35, 26) }, FREUDE)}
        />
        <Klein bild="ertappt_halb_rechts" x={150} y={1010} mass={0.36} />
        <Grasrand y={1080} bis={420} hoch={1.1} />
      </Kloplatz>
    </Fahrt>
  );
};
/** Wer vor Omas Klemmbrett dran ist, und welche Tür danach rot ist */
const ANLIEGEN = [
  ['sparkassenleitung', { oberarm_nah: 22, unterarm_nah: 74 }, { braue: 0.4, winkel: 0.2 }],
  ['baecker', { oberarm_fern: 38, unterarm_fern: 78, oberkoerper: 8 }, { ...STAUNEN, zorn: 0.2 }],
  ['lehrer', { oberarm_nah: 12, unterarm_nah: 40, kopf: 7 }, { ...BETRETEN, blick_y: 0.2 }],
];
/** Oma fragt jeden dasselbe, jeder umschreibt es aus seinem Beruf; mit jedem Satz rückt die Schlange auf */
const Klemmbrett = () => {
  const { t, satz } = useSpiel();
  const dran = t > satz(3) - 0.15 ? 2 : t > satz(2) - 0.15 ? 1 : 0;
  const zappelt = Math.sin(t * 12);
  return (
    <Fahrt
      quer={[
        [0, 960, 620, 640],
        [satz(1) - 0.05, 960, 620, 620],
        [satz(1), 1090, 560, 400, true],
        [satz(2) - 0.15, 1090, 560, 380],
        [satz(2) - 0.1, 1080, 560, 360, true],
        [satz(3) - 0.15, 1080, 560, 340],
        [satz(3) - 0.1, 1080, 560, 340, true],
        [14, 1080, 550, 300],
      ]}
      hoch={[
        [0, 940, 610, 800],
        [satz(1) - 0.05, 940, 610, 780],
        [satz(1), 1080, 590, 580, true],
        [satz(2) - 0.15, 1080, 590, 560],
        [satz(2) - 0.1, 1080, 590, 540, true],
        [satz(3) - 0.15, 1080, 590, 520],
        [satz(3) - 0.1, 1080, 580, 500, true],
        [14, 1080, 570, 460],
      ]}
    >
      <Kloplatz offen={{ 4: 'lissabon' }} rot={[5, 1, 2].slice(0, dran + 1)}>
        {ANLIEGEN.map(([n, pose, miene], i) => {
          const platz = i - dran;
          if (platz < 0) return null;
          const eilig = n === 'baecker' ? zappelt : 0;
          return (
            <P
              key={n}
              n={n}
              blick="links"
              x={1080 + 185 * platz + 3 * eilig}
              y={905 - 5 * Math.abs(eilig)}
              basis={435}
              pose={seite(
                { ...pose, ...(eilig ? { oberschenkel_nah: 14 + 6 * eilig } : {}) },
                platz ? NEUGIER : miene,
              )}
            />
          );
        }).reverse()}
        <P
          n="oma"
          blick="rechts"
          x={850}
          y={905}
          basis={435}
          pose={seite(
            { oberarm_nah: 30, unterarm_nah: 88, hand: 'faust', kopf: 4 },
            { auf: 0.3, blick_y: t > satz(1) ? 0.5 : 0 },
          )}
          haelt={{
            hand: 'hand_nah',
            inhalt: <R.Klemmbrett ruecken mass={0.62} y={16} dreh={-8} />,
          }}
        />
      </Kloplatz>
    </Fahrt>
  );
};
const Toertchen = () => {
  const { t } = useSpiel();
  const { da, geht, ...ort } = heraus(t, 0.15, 0.55, 4, [KX(4) + 118, 818], 345);
  const arm = { oberarm_rechts: 24, unterarm_rechts: 118, hand_form_rechts: 'offen' };
  return (
    <Fahrt
      quer={[
        [0, KX(4) + 20, 600, 500],
        [3.5, KX(4) + 40, 595, 440],
      ]}
      hoch={[
        [0, KX(4) + 20, 590, 640],
        [3.5, KX(4) + 50, 590, 580],
      ]}
    >
      <Kloplatz offen={{ 4: ['lissabon', 0.7 + 0.3 * tuer(t, 0, 0.2)] }}>
        {da && (
          <P
            n={GAST}
            {...ort}
            pose={tut(
              geht ? { ...gehenFrontal((t * 1.6) % 1), ...arm } : { ...arm, ...GESTE.frei },
              FREUDE,
              -0.3,
              -4,
            )}
            haelt={{ hand: 'hand_rechts', inhalt: <R.Toertchen y={-6} mass={0.55} /> }}
          />
        )}
      </Kloplatz>
    </Fahrt>
  );
};
const Katze = () => {
  const { t } = useSpiel();
  const rein = stufe(t, 0, 0.75);
  return (
    <Fahrt
      quer={[
        [0, KX(3), 640, 540],
        [1.2, KX(3), 640, 500],
      ]}
      hoch={[
        [0, KX(3) + 30, 640, 560],
        [1.2, KX(3) + 30, 640, 520],
      ]}
    >
      <Kloplatz
        offen={{
          // Kopfüber: Zuletzt schauen nur noch Hinterteil, Pfoten und Schwanz heraus
          3: ['leer', 1, rein < 1 && <R.Katzenpo tief={mische(-34, 90, rein)} t={t} />],
        }}
      />
    </Fahrt>
  );
};
const Besetzt = () => {
  const { t, satz } = useSpiel();
  const klopft = t < 0.62 ? Math.max(0, Math.sin((t * Math.PI) / 0.155)) : 0;
  const schreck = stufe(t, satz(1), satz(1) + 0.12);
  const rumpelt = satz(1) + 2.3;
  const sackt = stufe(t, rumpelt + 0.35, rumpelt + 0.5);
  const bebt = t > rumpelt && t < rumpelt + 0.5 ? 1.4 * Math.sin(t * 60) : 0;
  return (
    <Fahrt
      quer={[
        [0, KX(5) - 50, 590, 480],
        [rumpelt - 0.05, KX(5) - 50, 590, 450],
        [rumpelt, KX(5), 720, 330, true],
        [satz(2) - 0.15, KX(5), 720, 330],
        [satz(2) - 0.1, KX(5) - 170, 550, 240, true],
        [11, KX(5) - 170, 550, 230],
      ]}
      hoch={[
        [0, KX(5) - 60, 570, 620],
        [rumpelt - 0.05, KX(5) - 60, 570, 590],
        [rumpelt, KX(5), 690, 520, true],
        [satz(2) - 0.15, KX(5), 690, 520],
        [satz(2) - 0.1, KX(5) - 160, 550, 400, true],
        [11, KX(5) - 160, 550, 380],
      ]}
    >
      <Kloplatz sackt={sackt} wackelt={{ 5: bebt }}>
        <P
          n="lehrer"
          blick="rechts"
          x={KX(5) - 158 - 16 * schreck - 14 * sackt}
          y={815}
          pose={seite(
            {
              oberarm_fern: 78 - 40 * schreck,
              unterarm_fern: 40 + 16 * klopft + 40 * schreck,
              hand: 'faust',
              kopf: 3 - 8 * schreck,
              oberkoerper: 6 - 11 * schreck,
            },
            schreck > 0.5 ? STAUNEN : NEUGIER,
          )}
        />
        <Knall
          ab={satz(1)}
          bis={rumpelt - 0.1}
          text="Besetzt!"
          x={KX(5) - 74}
          y={512}
          dreh={-5}
          groesse={34}
        />
        <Knall
          ab={rumpelt + 0.1}
          bis={rumpelt + 1.2}
          text="Rumms"
          x={KX(5) - 66}
          y={842}
          dreh={-3}
          groesse={32}
        />
      </Kloplatz>
    </Fahrt>
  );
};

/* ---------- 4. In Daun umsteigen ---------- */

const Hochzeit = () => {
  const { t, satz } = useSpiel();
  const kind = stufe(t, 0, 1);
  // Für die Vier genügt ihr der Daumen über die Schulter
  const ueber = t > satz(4) - 0.2 && t < satz(5) - 0.1;
  return (
    <Fahrt
      quer={[
        [0, KX(2) + 80, 640, 620],
        [satz(0) - 0.1, KX(2) + 170, 655, 700],
        [satz(2) - 0.1, KX(2) + 170, 655, 690],
        [satz(2), KX(2) + 430, 620, 460, true],
        [20, KX(2) + 430, 620, 430],
      ]}
      hoch={[
        [0, KX(2) + 60, 620, 720],
        [satz(0) - 0.15, KX(2) + 90, 620, 720],
        [satz(0) - 0.1, KX(2) + 320, 620, 700, true],
        [satz(2) - 0.05, KX(2) + 330, 620, 690],
        [satz(2), KX(2) + 500, 610, 600, true],
        [20, KX(2) + 500, 610, 570],
      ]}
    >
      <Kloplatz sackt={1} funde={FUNDE.tag} offen={{ 2: 'fest' }}>
        <P
          n="kind-2"
          x={KX(2) - 10}
          y={mische(770, 800, kind)}
          basis={mische(300, 330, kind)}
          pose={tut(
            { ...(kind < 1 ? gehenFrontal((t * 1.6) % 1) : {}), ...TRAEGT_VOR },
            { ...STAUNEN, rund: 0.3 },
            0.6,
            5,
          )}
        />
        <Teil
          x={KX(2) - 8}
          y={mische(734, 760, kind)}
          mass={mische(0.47, 0.52, kind)}
          dreh={5 * Math.sin(t * 6) * (1 - kind * 0.8)}
        >
          <R.Torte />
        </Teil>
        <P
          n="buerger-4"
          x={KX(2) + 92}
          y={812}
          basis={350}
          pose={tut(GESTE.klatschen, FREUDE, 0.6, 6)}
        />
        <P
          n="braut-2"
          x={KX(2) + 170}
          y={870}
          basis={420}
          pose={tut(GESTE.huefte('links'), FREUDE, 0.8, -4)}
        />
        <P
          n="braut"
          blick="rechts"
          x={KX(2) + 320}
          y={890}
          basis={430}
          pose={seite({ oberarm_fern: 40, unterarm_fern: 70 }, { ...NEUGIER, auf: 0.5 })}
        />
        {ueber ? (
          <P
            n="oma"
            x={KX(2) + 560}
            y={900}
            basis={440}
            pose={tut(
              { oberarm_rechts: 128, unterarm_rechts: 48, hand_form_rechts: 'zeigen' },
              { auf: 0.4, braue: 0.5, winkel: 0.3 },
              -0.9,
              -4,
            )}
          />
        ) : (
          <P
            n="oma"
            blick="links"
            x={KX(2) + 560}
            y={900}
            basis={440}
            pose={seite(
              {
                oberarm_fern: 74 * stufe(t, satz(2) - 0.2, satz(2) + 0.1),
                unterarm_fern: 14,
                hand_form_fern: 'zeigen',
                kopf: 5,
              },
              { auf: 0.4 },
            )}
          />
        )}
      </Kloplatz>
    </Fahrt>
  );
};
const PilotinTuer = () => {
  const { t, satz } = useSpiel();
  const { da, geht, ...ort } = heraus(t, 0.2, 0.5, 3, [KX(3) + 124, 822], 362);
  return (
    <Fahrt
      quer={[
        [0, KX(3) + 60, 600, 560],
        [satz(2) - 0.1, KX(3) + 90, 600, 520],
        [satz(2), KX(3) + 250, 560, 360, true],
        [satz(3) - 0.15, KX(3) + 250, 560, 350],
        [satz(3) - 0.1, KX(3) + 90, 560, 380, true],
        [10, KX(3) + 80, 560, 340],
      ]}
      hoch={[
        [0, KX(3) + 60, 600, 700],
        [satz(2) - 0.1, KX(3) + 100, 600, 660],
        [satz(2), KX(3) + 260, 580, 580, true],
        [satz(3) - 0.15, KX(3) + 260, 580, 570],
        [satz(3) - 0.1, KX(3) + 80, 580, 560, true],
        [10, KX(3) + 80, 580, 530],
      ]}
    >
      <Kloplatz sackt={1} offen={{ 3: ['cockpit', tuer(t, 0, 0.3)] }}>
        {da && (
          <P
            n="pilotin"
            {...ort}
            pose={tut(
              geht ? gehenFrontal((t * 1.8) % 1) : GESTE.zeigen('rechts'),
              { ...STAUNEN, auf: 0.5, rund: 0.2 },
              0.9,
              4,
            )}
          />
        )}
        <P
          n="oma"
          blick="links"
          x={KX(3) + 320}
          y={850}
          basis={390}
          pose={seite({ oberarm_nah: 30, unterarm_nah: 88, kopf: 5 }, { ...NEUGIER, auf: 0.4 })}
        />
      </Kloplatz>
    </Fahrt>
  );
};

/* ---------- 5. Drei ist verstopft ---------- */

const Verstopfen = () => {
  const { t, satz } = useSpiel();
  // Drei Schübe, dann steckt er
  const schub = Math.abs(Math.sin(t * 3.1)) ** 0.6;
  const tief = mische(34, 0, klemme(t / 2.4));
  return (
    <Fahrt
      quer={[
        [0, KX(3) + 40, 650, 600],
        [satz(2) - 0.1, KX(3) + 40, 680, 520],
        [satz(2), KX(3), 660, 330, true],
        [satz(3) - 0.05, KX(3), 660, 310],
        [satz(3), KX(3) + 20, 760, 420, true],
        [satz(4) - 0.05, KX(3) + 20, 760, 400],
        [satz(4), KX(3), 660, 330, true],
        [satz(5) - 0.05, KX(3), 660, 310],
        [satz(5), KX(3) + 20, 760, 420, true],
        [15, KX(3) + 20, 760, 390],
      ]}
      hoch={[
        [0, KX(3), 640, 780],
        [satz(2) - 0.1, KX(3), 660, 700],
        [satz(2), KX(3), 660, 480, true],
        [satz(3) - 0.05, KX(3), 660, 460],
        [satz(3), KX(3), 740, 560, true],
        [satz(4) - 0.05, KX(3), 740, 540],
        [satz(4), KX(3), 660, 480, true],
        [satz(5) - 0.05, KX(3), 660, 460],
        [satz(5), KX(3), 740, 560, true],
        [15, KX(3), 740, 530],
      ]}
    >
      <Unterwelt zeit="tag" kante={330} vertauscht rot={[3, 5]}>
        <Breit
          bild="ertappt_vorn"
          x={KX(3) + 3 * Math.sin(t * 17)}
          y={762 + tief - 14 * schub}
          mass={0.44}
          quetsch={1.35 - 0.12 * schub}
        />
        <Flaeche style={{ transform: `translateX(${2.5 * schub * Math.sin(t * 23)}px)` }}>
          <Leitung farbe="#8a5aa8" breite={84} d={`M${KX(3)} 440V612`} muffen={[[KX(3), 610]]} />
        </Flaeche>
        <Klein
          bild="meckert_halb_rechts"
          x={KX(3) - 14}
          y={886}
          mass={0.52}
          quetsch={0.95 + 0.13 * schub}
          dreh={3 * Math.sin(t * 6.2)}
        />
      </Unterwelt>
    </Fahrt>
  );
};
const Ruettelt = () => {
  const { t, satz } = useSpiel();
  const wild = t < 2 || t > satz(1) - 0.5 ? 1 : 0.25;
  const r = wild * Math.sin(t * 24);
  const schluck = stufe(t, 0, 0.2) - stufe(t, 0.4, 0.9);
  return (
    <Fahrt
      quer={[
        [0, KX(3) + 130, 610, 560],
        [satz(0) + 1.4, KX(3) + 130, 610, 530],
        [satz(0) + 1.45, KX(3) + 320, 570, 380, true],
        [satz(1) - 0.35, KX(3) + 320, 570, 360],
        [satz(1) - 0.3, KX(3) + 130, 580, 380, true],
        [7, KX(3) + 130, 580, 350],
      ]}
      hoch={[
        [0, KX(3) + 180, 600, 740],
        [satz(0) + 0.9, KX(3) + 200, 600, 720],
        [satz(0) + 0.95, KX(3) + 360, 590, 600, true],
        [satz(1) - 0.35, KX(3) + 360, 590, 580],
        [satz(1) - 0.3, KX(3) + 110, 580, 580, true],
        [7, KX(3) + 110, 580, 550],
      ]}
    >
      <Kloplatz sackt={1} funde={FUNDE.tag} rot={[3, 5]} wackelt={{ 3: 0.9 * r }}>
        <P
          n="pilotin"
          blick="links"
          x={KX(3) + 142 + 3 * r}
          y={830}
          basis={375}
          pose={seite(
            {
              oberarm_fern: 66 + 6 * r,
              unterarm_fern: 30 - 8 * r,
              oberarm_nah: 58 - 6 * r,
              unterarm_nah: 38 + 8 * r,
              hand: 'faust',
              oberkoerper: 5 + 2 * r,
            },
            { ...STAUNEN, auf: 0.5 },
          )}
        />
        <P
          n="oma"
          x={KX(3) + 370}
          y={870}
          basis={420}
          pose={tut({ ...HAELT_BRETT, ...trinkt(schluck) }, { braue: 0.8, lid: -0.1 }, -0.9, -4)}
          haelt={[BRETT(0.62), TASSE(0.72)]}
        />
      </Kloplatz>
    </Fahrt>
  );
};
const KatzeFliegt = () => {
  const { t } = useSpiel();
  // Erst schiebt die Katze die Tasse Stück für Stück, dann kippt beides: Tasse und Flugzeug
  const schieben = [0.9, 1.4, 1.9].reduce((s, a) => s + stufe(t, a, a + 0.18), 0) / 3;
  const kippt = t > 2.15;
  const weg = Math.max(0, t - 2.9);
  const bebt = stufe(t, 2.3, 3);
  return (
    <Fahrt
      quer={[
        [0, 1060, 470, 560],
        [2, 1010, 500, 640],
        [3, 960, 540, 1080],
        [4, 960, 540, 1080],
      ]}
      hoch={[
        [0, 1080, 480, 720],
        [2, 960, 500, 860],
        [3, 960, 540, 1080],
        [4, 980, 540, 1080],
      ]}
    >
      <Cockpit schraeg={2 * Math.sin(t * 1.4) + 11 * stufe(t, 2.2, 3.6)} bebt={bebt} t={t}>
        <Flaeche>
          {/* Schatten auf der Ablage, nach hinten verkürzt */}
          <path
            d="M905 700Q930 660 1060 652Q1230 650 1290 684Q1270 712 1130 712Q960 716 905 700Z"
            fill="#1c4539"
          />
        </Flaeche>
        <Element name="lavalampe" x={250 - 40 * bebt} y={710} mass={0.8} dreh={-16 * bebt} />
        <R.Ente
          x={1660 + 26 * bebt}
          y={690 - 90 * bebt * Math.abs(Math.sin(t * 7))}
          mass={0.95}
          dreh={24 * bebt}
        />
        {bebt > 0.3 && (
          <>
            {/* Der Toast springt, alles klappert */}
            {[
              [215, 760, -24],
              [330, 700, 32],
            ].map(([x, y, w], i) => (
              <Teil key={x} x={x} y={y - 60 * Math.abs(Math.sin(t * 6 + i))} dreh={w}>
                <path
                  d="M-44 44V-18Q-52 -44 -28 -48Q0 -60 28 -48Q52 -44 44 -18V44Z"
                  fill="#a8672d"
                  stroke="#0b1113"
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                <path
                  d="M-32 34V-14Q-38 -34 -20 -37Q0 -46 20 -37Q38 -34 32 -14V34Z"
                  fill="#e2ad62"
                />
              </Teil>
            ))}
            <Zittern x={112} y={850} b={125} h={110} />
            <Zittern x={1340} y={822} b={104} h={90} />
            <Zittern x={1660} y={640} b={78} h={70} />
            <Zittern x={960} y={980} b={196} h={140} />
          </>
        )}
        {!kippt && (
          <>
            <Element name="tasse" zeit="tag" x={mische(905, 812, schieben)} y={704} mass={2.9} />
            <Flaeche>
              <path
                transform={`translate(${mische(905, 812, schieben)} 0)`}
                d="M-8 584Q-34 562 -14 540T-10 496Q30 516 24 544T44 584Q18 598 -8 584Z"
                fill="#f3ead2"
                stroke="#0b1113"
                strokeWidth={6}
                strokeLinejoin="round"
              />
            </Flaeche>
          </>
        )}
        <Element name="dorfkatze-sitzt" zeit="tag" x={1090 - 10 * schieben} y={708} mass={1.32} />
        <R.Katzengesicht x={949 - 10 * schieben} y={404} weit={0.6 * bebt} />
        <R.Kopfhoerer x={962 - 10 * schieben} y={314} mass={1.36} dreh={-3 + 5 * bebt} />
        {kippt && weg < 0.8 && (
          <R.Kippt x={790 - 40 * weg} y={662 + 1500 * weg * weg} mass={1.5} dreh={-70 * weg} />
        )}
      </Cockpit>
    </Fahrt>
  );
};
/** Punkt zwischen zwei Punkten, um hoch angehoben */
const mische2 = ([ax, ay], [cx, cy], u, hoch) => [mische(ax, cx, u), mische(ay, cy, u) - hoch];
const Klopfen = () => {
  const { t, satz, mund } = useSpiel();
  const schlag = [0.55, 0.95].reduce((s, a) => s + huepf(t - a + 0.12, 0.24, 1), 0);
  const knall = 1.35;
  const flug = klemme((t - knall) / 0.7);
  const { hoch, quetsch } = fall(t - knall - 0.7, 0, 0);
  const drin = 2.9;
  const bebt = t > 0.95 && t < knall ? 2 * Math.sin(t * 60) : 0;
  // Die Klopapierfahne: im Flug hinter ihm her, danach vom Klo über de biese Muff bis zu ihm
  const [bx, by] = [
    mische(KX(3), KX(3) - 300, flug),
    mische(700, 940, flug) - huepf(flug, 1, 190) - hoch,
  ];
  const kx = KX(3) - 80 + 26 * stufe(t, knall + 0.3, knall + 0.45);
  const aus = [KX(3) - 4, t < knall + 0.7 ? 660 : t < drin + 0.1 ? 736 : 753];
  const um = stufe(t, knall + 0.6, knall + 1);
  const bahnen =
    um > 0
      ? [
          [aus, [KX(3) + 6, 800], [KX(3) + 34, 880], [kx + 34, 945]],
          [
            [kx - 40, 958],
            [kx - 92, 974],
            [bx + 130, 962],
            [bx + 50, by - 30],
          ],
        ]
      : [[aus, mische2(aus, [bx, by - 60], 0.45, 190), [bx, by - 60]]];
  return (
    <Fahrt
      quer={[
        [0, KX(3) + 150, 610, 520],
        [knall - 0.05, KX(3) + 130, 610, 480],
        [knall, KX(3) - 40, 690, 640, true],
        [satz(0) - 0.05, KX(3) + 20, 690, 620],
        [satz(0), KX(3) + 200, 610, 430, true],
        [satz(1) - 0.25, KX(3) + 200, 610, 400],
        [satz(1) - 0.2, KX(3) - 200, 830, 430, true],
        [16, KX(3) - 200, 830, 400],
      ]}
      hoch={[
        [0, KX(3) + 150, 610, 700],
        [knall - 0.05, KX(3) + 130, 610, 680],
        [knall, KX(3) - 110, 660, 800, true],
        [knall + 0.8, KX(3) - 150, 660, 800],
        [knall + 0.85, KX(3) + 60, 640, 740, true],
        [satz(0) - 0.05, KX(3) + 60, 640, 720],
        [satz(0), KX(3) + 220, 550, 660, true],
        [satz(1) - 0.25, KX(3) + 220, 550, 620],
        [satz(1) - 0.2, KX(3) - 250, 780, 600, true],
        [16, KX(3) - 250, 780, 570],
      ]}
    >
      <Kloplatz
        sackt={1}
        funde={FUNDE.tag}
        offen={{ 3: ['cockpit', t < drin + 0.05 ? tuer(t, knall, 0.1) : tuerZu(t, drin + 0.05)] }}
        rot={t < knall || t > drin + 0.3 ? (t > satz(0) + 1.5 ? [5] : [3, 5]) : [5]}
        wackelt={{ 3: bebt }}
      >
        {t < 1.9 ? (
          <P
            n="pilotin"
            blick="links"
            x={KX(3) + 390}
            y={846}
            basis={385}
            pose={seite({ oberarm_fern: 30, unterarm_fern: 100 }, STAUNEN)}
          />
        ) : (
          <GehtHinein n="pilotin" kabine={3} ab={1.9} zu={drin} von={110} />
        )}
        <P
          n="oma"
          blick="links"
          x={KX(3) + 235}
          y={868}
          basis={420}
          pose={seite(
            {
              oberarm_fern: t < 1.6 ? 58 : 30,
              unterarm_fern: t < 1.6 ? 12 + 26 * (1 - schlag) : 86,
              hand_fern: -10,
              hand: 'faust',
              oberkoerper: 4,
              kopf: 4,
            },
            { zorn: 0.2 },
          )}
        />
        {t >= knall && (
          <Flaeche>
            {bahnen.map((punkte, i) => (
              <R.Papierbahn key={i} punkte={punkte} welle={16 * (1 - um)} phase={t * 18} />
            ))}
          </Flaeche>
        )}
        {t >= knall && (
          <Breit
            bild={t < satz(1) - 0.3 ? 'ratlos_halb_rechts' : 'stimmt_zu_halb_rechts'}
            x={bx}
            y={by}
            mass={0.44}
            quetsch={flug < 1 ? 1.15 : quetsch}
            dreh={flug < 1 ? -340 * flug : -20 * Math.exp(-(t - knall - 0.7) * 6)}
          />
        )}
        <Knall ab={knall} bis={2.15} text="Plopp" x={KX(3) - 300} y={985} dreh={-10} groesse={46} />
        <Klein
          bild="ertappt_halb_links"
          x={kx}
          y={985}
          mass={0.36}
          quetsch={1 - 0.35 * huepf(t - knall - 0.2, 0.7, 1)}
        />
        {um > 0 && <R.Papierschlingen um={um} mund={mund(KM)} x={kx} y={985} />}
      </Kloplatz>
    </Fahrt>
  );
};

/** Hinter ihnen kommt jemand heraus, der kleine sieht nicht hin */
const Zweifel = () => {
  const { t, satz } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 1010, 740, 640],
        [9, 1010, 750, 600],
      ]}
      hoch={[
        [0, 1000, 720, 820],
        [9, 1000, 720, 780],
      ]}
    >
      <Kloplatz sackt={1} offen={{ 4: 'lissabon' }}>
        <Putzer
          x={KX(4) + 128}
          y={806}
          basis={350}
          pose={tut(GESTE.winken('rechts'), FREUDE, 0.6, 4)}
        />
        <Breit
          bild={t < satz(1) ? 'ratlos_halb_rechts' : 'gelangweilt_halb_links'}
          x={1000}
          y={985}
          mass={0.5}
        />
        <Klein bild="selbstzufrieden_halb_links" x={800} y={1000} mass={0.52} />
        <R.Strichliste zahl={1} x={640} y={1016} mass={0.9} dreh={-6} />
        <Grasrand y={1078} />
      </Kloplatz>
    </Fahrt>
  );
};

/** Der Groschen fällt: Strichliste, voller Platz, der Plan falsch herum */
const Einsicht = () => {
  const { t, satz } = useSpiel();
  const da = satz(3);
  return (
    <Fahrt
      quer={[
        [0, 900, 860, 460],
        [12, 900, 860, 420],
      ]}
      hoch={[
        [0, 880, 800, 700],
        [12, 880, 800, 660],
      ]}
    >
      <Kloplatz sackt={1} offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}>
        <Leute liste={lebendig(VOLL, t)} licht={TAG} basis={435} bezug={880} />
        <Breit
          bild={t < satz(4) - 0.2 ? 'ratlos_halb_links' : 'selbstzufrieden_halb_links'}
          x={1120}
          y={1010}
          mass={0.56}
        />
        <Klein
          bild={t < da - 0.5 ? 'ratlos_vorn' : 'ertappt_vorn'}
          zu="ertappt"
          x={860}
          y={1015 - (t > da ? 10 * Math.abs(Math.sin(t * 12)) : 0)}
          mass={0.56}
        />
        <R.Strichliste zahl={4} x={650} y={1020} mass={0.95} dreh={-5} />
      </Kloplatz>
    </Fahrt>
  );
};

/* ---------- 6. Mehr statt weniger ---------- */

/** Stiefel und Schuhe im Vordergrund: nur die Beine sind im Bild */
const Schuhe = () => {
  const { t } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 960, 850, 440],
        [4.3, 900, 860, 380],
      ]}
      hoch={[
        [0, 1010, 800, 560],
        [1.4, 850, 810, 560],
        [4.3, 790, 820, 520],
      ]}
    >
      <Kloplatz sackt={1} offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}>
        {[
          ['braut', 330, 960, 900, 0],
          ['feuerwehrmann', 560, 940, 840, 0.4],
          ['zahnputzer', 1380, 950, 860, 0.2],
          ['pilotin', 1590, 965, 900, 0.7],
        ].map(([n, x, y, basis, versatz]) => (
          <P
            key={n}
            n={n}
            x={x + 14 * Math.sin(t * 1.3 + versatz * 6)}
            y={y}
            basis={basis}
            blick="hinten"
            pose={gehenFrontal((t * 0.8 + versatz) % 1)}
          />
        ))}
        <Breit bild="gelangweilt_halb_links" x={1130} y={1010} mass={0.6} />
        <Klein
          bild="meckert_halb_rechts"
          x={790}
          y={1015 - huepf((t - 0.7) % 0.95, 0.22, 14)}
          mass={0.6}
        />
      </Kloplatz>
    </Fahrt>
  );
};
export const VOLL = [
  ['buergermeister', 560, 880, GESTE.zeigen('links'), 'hinten'],
  ['zahnputzer', 700, 868, tut(GESTE.klatschen, FREUDE, 0.4, 3), 'vorn'],
  ['buerger-2', 830, 874, { oberarm_fern: 60, unterarm_fern: 50 }, 'links'],
  ['braut', 1010, 900, tut(GESTE.winken('rechts'), FREUDE, 0.4, -4), 'vorn'],
  ['braut-2', 1120, 890, tut(GESTE.jubel, FREUDE, -0.4, 5), 'vorn'],
  ['saengerin', 1270, 868, { oberarm_fern: 40, unterarm_fern: 70 }, 'links'],
  ['altenpfleger', 1400, 890, tut(GESTE.krug('rechts'), NEUGIER, -0.6, 4), 'vorn'],
  ['foersterin', 1530, 876, { oberarm_nah: 22, unterarm_nah: 60 }, 'links'],
  ['kind-2', 1650, 930, tut(GESTE.hoch('rechts'), FREUDE, -0.5, 6), 'vorn'],
  ['tuerkisfigur', 1780, 896, tut(GESTE.huefte('rechts'), FREUDE, -0.8, 3), 'vorn'],
  ['bauer', 170, 885, { oberarm_fern: 30, unterarm_fern: 80 }, 'rechts'],
  ['baerenfigur', 420, 870, tut(GESTE.daumen, FREUDE, 0.6, -3), 'vorn'],
];
/** Jede Person in ihrem eigenen Takt */
export const lebendig = (liste, t, mund = () => 0, spricht = () => false) =>
  liste.map(([n, x, y, pose, ...rest]) => [
    n,
    x,
    y,
    lebt(n, pose, t, mund(ROLLE[n]), spricht(ROLLE[n])),
    ...rest,
  ]);
const WieseVoll = () => {
  const { t, satz, mund, spricht } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 940, 900, 330],
        [1.7, 960, 540, 1080],
        [satz(0) - 0.2, 960, 545, 1050],
        [satz(0) - 0.1, 500, 610, 440, true],
        [6, 500, 610, 420],
      ]}
      hoch={[
        [0, 920, 860, 420],
        [1.3, 940, 540, 1080],
        [satz(0) - 0.2, 1500, 540, 1080],
        [satz(0) - 0.1, 500, 640, 620, true],
        [6, 500, 640, 580],
      ]}
    >
      <Kloplatz sackt={1} offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}>
        <Leute liste={lebendig(VOLL, t, mund, spricht)} licht={TAG} basis={435} bezug={880} />
        <Tisch x={300} y={985} mass={1.2} />
        <Breit bild="gelangweilt_halb_links" x={1010} y={1030} mass={0.4} />
        <Klein bild={t < 2 ? 'ertappt_vorn' : 'meckert_vorn'} x={840} y={1035} mass={0.36} />
      </Kloplatz>
    </Fahrt>
  );
};
/** Durch welche Tür sie es in welchem Durchgang versuchen */
const FLUCHTTUER = { 1: 1, 2: 3, 3: 4 };
const Flucht = () => {
  const { t, mal } = useSpiel();
  const n = FLUCHTTUER[mal];
  // Beim ersten Mal kündigt er es noch an
  const los = mal === 1 ? 1.9 : 0.12;
  const klein = klemme((t - los) / 0.55);
  const breit = klemme((t - los - 0.08) / 0.95);
  const stoss = Math.abs(Math.sin(breit * Math.PI * 2.5));
  const von = KX(n) + (n === 1 ? 420 : -330);
  const wohin = n === 1 ? 'links' : 'rechts';
  return (
    <Fahrt
      quer={[
        [0, mische(von, KX(n), 0.5), 690, 620],
        [los + 1.4, mische(von, KX(n), 0.75), 680, 560],
      ]}
      hoch={[
        [0, mische(von, KX(n), 0.6), 660, 760],
        [los + 0.8, KX(n), 640, 700],
      ]}
    >
      <Kloplatz sackt={1} offen={{ 1: 'leer', 3: 'leer', 4: 'lissabon' }}>
        {klein < 1 && (
          <Klein
            bild={t < los - 0.2 ? 'meckert_halb_rechts' : `ertappt_seite_${wohin}`}
            x={mische(mische(von, KX(n), 0.35), KX(n), klein)}
            y={mische(850, 752, klein) - 20 * Math.abs(Math.sin(klein * 9))}
            mass={mische(0.42, 0.32, klein)}
            dreh={wohin === 'links' ? 6 : -6}
          />
        )}
        {breit < 1 && (
          <>
            <Sabberspur
              x1={Math.min(von - 40, mische(von, KX(n), Math.min(breit, 0.7)))}
              x2={Math.max(von + 40, mische(von, KX(n), Math.min(breit, 0.7)))}
              y={breit < 0.75 ? 905 : 2000}
            />
            <Breit
              bild={`ratlos_seite_${wohin}`}
              x={mische(von + (mal === 1 ? 130 : 0), KX(n), breit)}
              y={mische(908, 770, breit ** 5)}
              mass={mische(0.46, 0.3, breit)}
              quetsch={1 - 0.24 * stoss}
            />
          </>
        )}
        <P
          n="oma"
          blick="links"
          x={KX(5) + 40}
          y={880}
          basis={420}
          pose={seite({ oberarm_nah: 34, unterarm_nah: 86, kopf: -4 }, {})}
        />
      </Kloplatz>
    </Fahrt>
  );
};
/** Wo die Muffs landen, weicht die Menge zurück */
const LUECKE = [740, 1500];
const VorDerBuehne = () => {
  const { t, mal } = useSpiel();
  const klein = fall(t - 0.05, 900, 0.32);
  const breit = fall(t - 0.35, 900, 0.34);
  const kuchen = fall(t - 1, 800, 0.4);
  const auf = 170 * klein.quetsch;
  const dabei = mal === 3;
  return (
    <Fahrt
      quer={
        dabei
          ? [
              [0, 1000, 640, 880],
              [1.5, 1040, 800, 540],
              [6, 1060, 830, 480],
            ]
          : [
              [0, 960, 540, 1080],
              [1.2, 980, 580, 1000],
            ]
      }
      hoch={
        dabei
          ? [
              [0, 1095, 540, 1080],
              [1.9, 1095, 560, 1040],
              [1.95, 1220, 740, 700, true],
              [6, 1230, 750, 640],
            ]
          : [
              [0, 1095, 540, 1080],
              [1.2, 1095, 560, 1040],
            ]
      }
    >
      <Buehne>
        <Teil x={1290} y={1058} mass={1.05}>
          <R.Stummel farbe="#c79a2c" />
        </Teil>
        <Klein
          bild={dabei && t > 1.4 ? 'beleidigt_vorn' : 'ertappt_vorn'}
          x={900}
          y={1030 - klein.hoch}
          mass={0.62}
          quetsch={klein.quetsch}
        />
        {dabei && t > 0.9 && (
          <Teil x={892} y={1030 - auf - kuchen.hoch} dreh={-9} mass={1.1}>
            <R.Toertchen />
          </Teil>
        )}
        <Breit
          bild={dabei && t > 1.5 ? 'stimmt_zu_vorn' : 'ratlos_vorn'}
          x={1290}
          y={990 - breit.hoch}
          mass={0.42}
          quetsch={1.06 * breit.quetsch}
        />
        <Menge reihen={[0, 1, 2, 3]} licht="buehne_tag" luecke={LUECKE} />
        <Leute
          licht="buehne_tag"
          basis={520}
          bezug={1080}
          liste={lebendig(
            [
              ['braut', 160, 1090, tut(GESTE.jubel, FREUDE), 'hinten'],
              ['zahnputzer', 390, 1100, GESTE.hoch('rechts'), 'hinten'],
              ['lederfigur', 1680, 1095, GESTE.jubel, 'hinten'],
            ],
            t,
          )}
        />
        <Menge reihen={[4, 5]} licht="buehne_tag" luecke={LUECKE} />
      </Buehne>
    </Fahrt>
  );
};

/* ---------- 7. Nach sechs fragen Sie bitte nicht ---------- */

const Frage = () => {
  const { t, satz } = useSpiel();
  const jeff = satz(1);
  // Zum Schluss hebt sie den Blick, sonst nichts
  const sieht = t > jeff - 0.45;
  return (
    <Fahrt
      quer={[
        [0, KX(6) - 170, 690, 660],
        [1.8, KX(6) - 200, 700, 620],
        [1.85, KX(6) - 400, 850, 400, true],
        [jeff - 0.75, KX(6) - 400, 850, 370],
        [jeff - 0.7, KX(6) - 110, 590, 400, true],
        [7, KX(6) - 120, 580, 350],
      ]}
      hoch={[
        [0, KX(6) - 230, 680, 800],
        [1.8, KX(6) - 250, 690, 780],
        [1.85, KX(6) - 420, 760, 700, true],
        [jeff - 0.75, KX(6) - 410, 760, 660],
        [jeff - 0.7, KX(6) - 130, 600, 560, true],
        [7, KX(6) - 130, 590, 500],
      ]}
    >
      <Kloplatz sackt={1} funde={FUNDE.sechs} rot={[1, 2, 3, 4, 5]}>
        <P
          n="oma"
          x={KX(6) - 130}
          y={905}
          basis={460}
          pose={tut(
            { ...HAELT_BRETT, ...GESTE.huefte('rechts') },
            sieht ? { lid: 0.2, braue: 0.3, blick_y: 0.3 } : { lid: 0.35, blick_y: 1, auf: 0.35 },
            sieht ? -0.9 : 0.3,
            sieht ? -5 : 6,
          )}
          haelt={BRETT(0.68)}
        />
        <Breit bild="gelangweilt_halb_rechts" x={KX(6) - 540} y={985} mass={0.5} />
        <Klein
          bild={t > jeff ? 'ertappt_halb_rechts' : 'ratlos_halb_rechts'}
          x={KX(6) - 330}
          y={975}
          mass={0.44}
        />
      </Kloplatz>
    </Fahrt>
  );
};
const Hinein = () => {
  const { t } = useSpiel();
  const klein = klemme((t - 0.3) / 0.7);
  const breit = klemme((t - 0.5) / 2);
  const stoss = Math.abs(Math.sin(breit * Math.PI * 3));
  return (
    <Fahrt
      quer={[
        [0, KX(6) - 120, 650, 620],
        [3.4, KX(6) - 20, 610, 480],
      ]}
      hoch={[
        [0, KX(6) - 130, 640, 760],
        [3.4, KX(6) - 10, 600, 620],
      ]}
    >
      <Kloplatz
        sackt={1}
        offen={{ 6: ['dunkel', t < 2.6 ? tuer(t, 0, 0.45) : tuerZu(t, 2.65, 0.2)] }}
        rot={[1, 2, 3, 4, 5]}
      >
        {klein < 1 && (
          <Klein
            bild="ertappt_seite_rechts"
            x={mische(KX(6) - 230, KX(6) + 14, klein)}
            y={mische(850, 758, klein) - 16 * Math.abs(Math.sin(klein * 9.4))}
            mass={mische(0.42, 0.33, klein)}
          />
        )}
        {breit < 1 && (
          <>
            <Sabberspur
              x1={KX(6) - 520}
              x2={mische(KX(6) - 400, KX(6) - 60, breit)}
              y={breit < 0.8 ? 858 : 2000}
            />
            <Breit
              bild="ertappt_seite_rechts"
              x={mische(KX(6) - 400, KX(6), breit)}
              y={mische(862, 768, breit ** 5)}
              mass={mische(0.46, 0.27, breit ** 1.5)}
              quetsch={1 - 0.2 * stoss}
            />
          </>
        )}
      </Kloplatz>
    </Fahrt>
  );
};
const Riegel = () => {
  const { t } = useSpiel();
  const zu = t > 0.7;
  const klack = zu ? 1.4 * Math.exp(-(t - 0.7) * 14) * Math.sin((t - 0.7) * 70) : 0;
  return (
    <Fahrt
      quer={[
        [0, KX(6) + 44, 578, 160],
        [2.6, KX(6) + 52, 578, 130],
      ]}
      hoch={[
        [0, KX(6) + 50, 570, 260],
        [2.6, KX(6) + 54, 575, 220],
      ]}
    >
      <Kloplatz sackt={1} rot={zu ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5]} wackelt={{ 6: klack }} />
    </Fahrt>
  );
};
const ROHR = [
  [KX(6), 752],
  [KX(6) - 24, 812],
  [KX(6) - 130, 868],
  [1390, 868],
  [1230, 852],
  [1040, 888],
  [850, 940],
  [660, 950],
  [490, 1010],
  [390, 1140],
];
/** Nah am aufgeschnittenen Rohr */
export const RutscheNah = () => {
  const zeit = useSpiel().t + 0.35;
  return (
    <Fahrt
      quer={[
        [0, 1240, 500, 860],
        [1.4, 960, 540, 1080],
        [6, 900, 560, 1000],
      ]}
      hoch={[
        [0, 1300, 420, 840],
        [1.4, 800, 540, 1080],
        [3, 800, 540, 1080],
        [3.05, 1330, 420, 840, true],
        [6, 1310, 430, 800],
      ]}
    >
      <Flaeche>
        <rect width={1920} height={1080} fill="#33251b" />
        <path
          d="M-20 -20H1230Q1010 60 820 40T420 150T-20 210ZM1940 700Q1760 760 1650 880T1290 1000T1160 1100H1940Z"
          fill="#4a3323"
          stroke="#0b1113"
          strokeWidth={6}
        />
        <path
          d="M60 90l70 -16M400 60l54 22M640 -4l60 14M1270 1040l70 -20M1790 850l56 10M1880 960l-40 14"
          stroke="#1d140e"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </Flaeche>
      <R.Stiefel x={250} y={196} mass={1.5} dreh={-24} />
      <R.Krone x={1700} y={1010} mass={1.7} dreh={12} />
      <R.Haufen x={1450} y={1060} mass={1.5} dreh={-5} />
      <Rutsche
        punkte={[
          [2160, 60],
          [1880, 250],
          [1560, 372],
          [1230, 420],
          [900, 520],
          [560, 690],
          [230, 800],
          [-220, 1010],
        ]}
        radius={262}
        zeit={zeit}
        breit={3.05}
        klein={5.75}
      />
    </Fahrt>
  );
};
/** Standlinien der hinteren Reihen in Menge.jsx */
const FUSS = [1112, 1162, 1223, 1295];
const Totale = () => {
  const { t } = useSpiel();
  return (
    <Fahrt
      quer={[
        [0, 960, 540, 1080],
        [4.6, 960, 540, 1080],
      ]}
      hoch={[
        [0, 560, 540, 1080],
        [3.4, 1360, 540, 1080],
        [4.6, 1400, 540, 1080],
      ]}
    >
      <Kloplatz
        sackt={1}
        offen={{ 1: 'leer', 2: 'fest', 3: 'cockpit', 4: 'lissabon' }}
        ohne={[1, 2, 3, 4, 5, 6]}
      >
        <BuehneFern x={520} y={672} mass={0.36} />
        <Flaeche>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Kabine
              key={n}
              n={n}
              x={KX(6) - (6 - n) * 128}
              y={616}
              mass={0.46}
              rot={n > 4}
              innen={[null, 'leer', 'fest', 'cockpit', 'lissabon'][n]}
            />
          ))}
        </Flaeche>
        {/* Dicht gedrängt bis kurz vor die Klos, nach vorn größer */}
        {[
          [690, 0.36],
          [702, 0.38],
          [714, 0.4],
          [727, 0.42],
        ].map(([fuss, mass], r) => (
          <Ort key={r} x={174} y={fuss - 1112 * mass} mass={mass}>
            <div style={{ position: 'absolute', top: 1112 - FUSS[r], left: 0 }}>
              <Menge reihen={[r]} licht={TAG} />
            </div>
          </Ort>
        ))}
      </Kloplatz>
      <Flaeche>
        <path
          d="M-20 742Q480 722 960 740T1940 732V1100H-20Z"
          fill="#33251b"
          stroke="#0b1113"
          strokeWidth={5}
        />
        <path
          d="M-20 1034Q180 1022 420 1040T960 1040T1500 1034T1940 1026V1100H-20Z"
          fill="#5d3a1a"
          stroke="#0b1113"
          strokeWidth={4}
        />
      </Flaeche>
      <Rutsche
        punkte={ROHR}
        radius={62}
        zeit={t + 0.35}
        breit={5.4 + 1.5 * t}
        klein={13.4 + 1.5 * t}
      />
      <Flaeche>
        <path
          d={`M${KX(6) - 92} 738Q${KX(6)} 732 ${KX(6) + 92} 738L${KX(6) + 90} 764Q${KX(6)} 770 ${KX(6) - 90} 764Z`}
          fill="#a83a46"
          stroke="#0b1113"
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d={`M${KX(6) - 78} 744Q${KX(6) - 20} 739 ${KX(6) + 40} 741`}
          fill="none"
          stroke="#dc8a90"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </Flaeche>
      {/* Am Rand liegen geblieben */}
      <R.Haufen x={96} y={1046} mass={0.95} fliege />
      <R.Stiefel x={212} y={1050} mass={0.7} />
      <R.Haufen x={318} y={1056} mass={0.6} />
      <R.Gebiss x={1010} y={1056} mass={0.75} />
      <R.Haufen x={1120} y={1050} mass={0.85} />
      <R.Klorolle x={1370} y={1040} mass={0.9} />
      <R.Haufen x={1500} y={1052} mass={0.7} fliege />
      <R.Krone x={1640} y={1040} mass={0.85} />
      <R.Haufen x={1790} y={1046} mass={1.05} />
    </Fahrt>
  );
};

/* ---------- 8. Abspann ---------- */

const Gruen = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, background: FARBE.gruen, overflow: 'hidden' }}>
    {children}
  </div>
);
/** Rohr im Abspann, aus dem es noch tropft; hinten: was aus dem Rohr fällt, children stehen davor */
const Auslauf = ({ children, hinten, spritzer = true }) => {
  const { t } = useSpiel();
  return (
    <Gruen>
      <Flaeche>
        <path d="M-20 868Q500 846 960 862T1940 856V1100H-20Z" fill="#001a05" />
        <path
          d="M120 925Q240 878 480 886T820 912Q850 946 640 954T240 952Q120 950 120 925Z"
          fill="#7a4a1f"
          stroke="#0b1113"
          strokeWidth={5}
        />
        <path
          d="M690 914Q750 908 780 922M160 930Q190 918 220 922"
          fill="none"
          stroke="#b57a3a"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </Flaeche>
      {hinten}
      <Flaeche>
        <Leitung farbe="#a83a46" breite={230} d="M430 -40V196" muffen={[[430, 206]]} />
        <ellipse
          cx={430}
          cy={234}
          rx={112}
          ry={18}
          fill="#05090b"
          stroke="#0b1113"
          strokeWidth={5}
        />
        {spritzer &&
          [
            [356, 236, 64, '#7a4a1f'],
            [398, 238, 122, '#7a4a1f'],
            [452, 238, 84, '#cfa928'],
            [500, 236, 150, '#7a4a1f'],
          ]
            .map(([x, y, lang, f]) => [x, y, lang * (1 + 0.22 * Math.sin(t * 2.6 + x)), f])
            .map(([x, y, l, f]) => (
              <path
                key={x}
                d={`M${x - 13} ${y}L${x - 7} ${y + l * 0.6}Q${x - 17} ${y + l} ${x} ${y + l + 8}Q${x + 17} ${y + l} ${x + 7} ${y + l * 0.6}L${x + 13} ${y}Z`}
                fill={f}
                stroke="#0b1113"
                strokeWidth={4}
                strokeLinejoin="round"
              />
            ))}
      </Flaeche>
      {children}
    </Gruen>
  );
};

/** De breide Muff steckt im Auslauf, nur Gesicht und Bauch hängen heraus */
const Steckt = ({ bild = 'ratlos_vorn', zappelt = 0 }) => {
  const { t } = useSpiel();
  return (
    <Breit
      tag={false}
      bild={bild}
      x={430 + 7 * zappelt * Math.sin(t * 21)}
      y={432 + 3 * Math.sin(t * 1.7)}
      mass={0.42}
      quetsch={1.32}
    />
  );
};
const NameOma = ({ ab = 0.05 }) => (
  <div style={{ position: 'absolute', left: 930, top: 330, transform: 'rotate(-2deg)' }}>
    <Comicschrift
      text="Klemmbrett"
      ab={ab}
      style={{ fontFamily: 'Alata', fontSize: 60, color: '#fff', lineHeight: 1.3 }}
    />
    <Comicschrift
      text="Oma"
      ab={ab + 0.15}
      versatz={[9, 8]}
      schatten={FARBE.lila}
      style={{ fontFamily: 'Blaka', fontSize: 260, lineHeight: 0.92, color: FARBE.gold }}
    />
  </div>
);
const AbspannAnfang = () => {
  const { t } = useSpiel();
  const AB = 1.3;
  const muff = fall(t - AB, 900, 0.36);
  return (
    <Fahrt
      quer={[
        [0, 960, 540, 1080],
        [5, 960, 540, 1080],
      ]}
      hoch={[
        [0, 1180, 540, 1000],
        [1, 1180, 540, 1000],
        [1.3, 460, 540, 1080],
        [5, 460, 620, 900],
      ]}
    >
      <Auslauf
        hinten={
          t >= AB && (
            <Klein
              tag={false}
              bild={t < AB + 0.8 ? 'ertappt_halb_rechts' : 'beleidigt_halb_rechts'}
              x={455}
              y={925 - muff.hoch}
              mass={1.35}
              quetsch={t < AB + 0.36 ? mische(3.4, 1.2, (t - AB) / 0.36) : muff.quetsch}
            />
          )
        }
      >
        <NameOma />
      </Auslauf>
    </Fahrt>
  );
};
/** Unten tobt der kleine, oben steckt der breite. Zuletzt löst sich ein Häufchen. */
const Zank = () => {
  const { t, satz } = useSpiel();
  const AB = satz(2) + 1.15;
  const haufen = fall(t - AB, 300, 0.24);
  const krone = t >= AB;
  return (
    <Fahrt
      quer={[
        [0, 430, 330, 520],
        [satz(1) - 0.1, 430, 330, 500],
        [satz(1), 560, 780, 480, true],
        [satz(2) - 0.1, 560, 780, 440],
        [satz(2), 600, 560, 1000, true],
        [7, 560, 600, 900],
      ]}
      hoch={[
        [0, 430, 380, 640],
        [satz(1) - 0.1, 430, 380, 620],
        [satz(1), 500, 740, 640, true],
        [satz(2) - 0.1, 500, 740, 600],
        [satz(2), 450, 540, 1080, true],
        [7, 450, 560, 1000],
      ]}
    >
      <Auslauf
        spritzer={false}
        hinten={
          <>
            <Steckt bild="ratlos_vorn" zappelt={t < 0.5 ? 1 : 0} />
            <Klein
              tag={false}
              bild={
                krone
                  ? 'beleidigt_halb_rechts'
                  : t < satz(2)
                    ? 'meckert_halb_rechts'
                    : 'ertappt_halb_rechts'
              }
              x={455}
              y={925 - (krone ? 0 : huepf((t - satz(1)) % 0.42, 0.3, t > satz(1) ? 34 : 0))}
              mass={1.35}
              quetsch={krone ? 0.86 + 0.1 * (haufen.quetsch - 1) : 1}
            />
            {krone && <R.Kronhaufen x={428} y={670 - haufen.hoch} dreh={-3} />}
          </>
        }
      >
        <NameOma ab={-9} />
      </Auslauf>
    </Fahrt>
  );
};
const VonRechts = () => {
  const { t, satz } = useSpiel();
  const u = klemme(t / 1.3);
  const fragt = stufe(t, satz(0) - 0.35, satz(0) - 0.1);
  return (
    <Fahrt
      quer={[
        [0, 960, 540, 1080],
        [3, 960, 540, 1080],
      ]}
      hoch={[
        [0, 1420, 560, 1040],
        [1.4, 1420, 540, 1000],
        [satz(0) - 0.05, 1330, 420, 640, true],
        [satz(0) + 0.6, 1330, 420, 620],
        [satz(0) + 0.65, 460, 600, 900, true],
      ]}
    >
      <Auslauf spritzer={false} hinten={<Steckt />}>
        <Klein tag={false} bild="ertappt_halb_rechts" x={455} y={925} mass={1.35} />
        <R.Kronhaufen x={426} y={638 - 5 * Math.sin(t * 3.4)} dreh={3} />
        <Putzer
          blick="links"
          traegt={<R.ZahnbuersteSeite />}
          x={mische(2150, 1420, u)}
          y={985}
          basis={860}
          licht={undefined}
          pose={seite(
            u < 1
              ? gehen((t * 1.15) % 1)
              : {
                  // Höflich vorgebeugt, die Arme bleiben unten
                  oberarm_fern: 8,
                  unterarm_fern: 16,
                  oberkoerper: 7 * fragt,
                  kopf: 9 * fragt,
                },
            { ...NEUGIER, braue: 0.9, auf: 0.3 },
          )}
        />
      </Auslauf>
    </Fahrt>
  );
};
const Verpufft = () => {
  const { t } = useSpiel();
  const krone = fall(t - 0.12, 262, 0.3);
  return (
    <Fahrt
      quer={[
        [0, 960, 540, 1080],
        [1.2, 960, 540, 1080],
        [2.6, 620, 760, 600],
      ]}
      hoch={[
        [0, 460, 600, 900],
        [2.6, 455, 720, 640],
      ]}
    >
      <Auslauf spritzer={false} hinten={<Steckt bild="ertappt_vorn" />}>
        <Staub x={455} y={925} mass={1.45} alter={t} richtung={[-260, -200]} />
        <R.Haufen x={452} y={934 - krone.hoch} mass={2} dreh={-3} />
        <Knall ab={0.05} bis={1.5} text="Pff" x={520} y={560} dreh={-8} groesse={84} />
        <Putzer
          blick="links"
          traegt={<R.ZahnbuersteSeite />}
          x={1420}
          y={985}
          basis={860}
          licht={undefined}
          pose={seite({ kopf: 5 }, FREUDE)}
        />
      </Auslauf>
    </Fahrt>
  );
};
/** Der breite im Rohr ist der Letzte: noch ein Wort, dann verpufft auch er, und nur die Socke bleibt */
const RohrFrei = () => {
  const { t, satz } = useSpiel();
  const AB = satz(0) + 1.3;
  const LANDET = AB + 1.5;
  const flug = klemme((t - AB - 0.1) / 1.4);
  const lage = stufe(t, LANDET - 0.12, LANDET + 0.1);
  return (
    <Fahrt
      quer={[
        [0, 430, 330, 520],
        [AB - 0.1, 430, 330, 480],
        [AB, 620, 540, 1080, true],
        [6, 560, 760, 640],
      ]}
      hoch={[
        [0, 430, 380, 640],
        [AB - 0.1, 430, 380, 600],
        [AB, 440, 540, 1080, true],
        [4.6, 450, 760, 640],
      ]}
    >
      <Auslauf spritzer={false} hinten={t < AB && <Steckt bild="stimmt_zu_vorn" />}>
        <Staub
          x={430}
          y={440}
          mass={0.8}
          alter={t - AB}
          richtung={[240, 60]}
          farben={FLUSEN_BREIT}
        />
        <R.Haufen x={452} y={934} mass={2} dreh={-3} />
        {t > AB + 0.1 && (
          <R.Socke
            // Sie segelt in Bögen herab wie ein Blatt, legt sich über die Spitze und schwingt nach
            x={452 + 74 * (1 - lage) * Math.sin(flug * 8.6)}
            y={mische(330, 758, flug ** 1.5)}
            dreh={(1 - lage) * (24 * Math.cos(flug * 8.6) + 10)}
            mass={1.55}
            lage={lage}
            wippt={lage * Math.exp(-(t - LANDET) * 3.2) * Math.cos((t - LANDET) * 13)}
            t={t}
          />
        )}
        <Knall ab={AB + 0.05} bis={AB + 1.5} text="Pff" x={560} y={420} dreh={-8} groesse={84} />
      </Auslauf>
    </Fahrt>
  );
};
const AbspannEnde = () => {
  const { t } = useSpiel();
  const { width: breite, height: hoehe } = useVideoConfig();
  const hoch = useHoch();
  const r = hoch ? 400 : 360;
  const offen = Math.max(0, 1 - Math.exp(-t * 6) * Math.cos(t * 14));
  return (
    <Gruen>
      <div style={{ position: 'absolute', inset: 0, background: FARBE.gold }} />
      <Img
        src={staticFile('logos/wortmarke-gruen.svg')}
        style={{
          position: 'absolute',
          width: r * 2.1,
          left: breite / 2 - r * 1.05,
          top: hoehe / 2 - r * 0.55,
          scale: `${offen}`,
        }}
      />
      <Rohr
        x={breite / 2}
        y={hoehe / 2}
        r={r * offen}
        breite={breite}
        hoehe={hoehe}
        fahrt={9 * (1 - (1 - klemme(t / 2)) ** 2.4)}
        licht={klemme(offen)}
      />
    </Gruen>
  );
};

/* ---------- Reihenfolge ---------- */

/** neu: gegenüber dem freigegebenen Ablauf ergänzt */
export const SZENEN = [
  {
    titel: '1. Die Nacht davor',
    bilder: [
      [
        'Totale',
        NachtTotale,
        'Festivalwiese, sechs Klohäuschen, dahinter Steiningen. Zwei Schatten huschen und kriechen durchs Gras.',
      ],
      [
        'Nah',
        Schwaermen,
        'Die Muffs vor den Klos. Der kleine schwärmt, dann fällt ihm die Sabotage wieder ein.',
        [
          [KM, 'Das sind sehr schöne Dixi-Klos. Da würde ich gerne mal wieder reinkacken.'],
          [KM, 'Aber morgen will hier jeder rein. Jeder! Das gehört sabotiert.'],
          [BM, 'Vor oder nach dem Kacken?'],
        ],
      ],
      [
        'Halbnah',
        InsKlo,
        'Der kleine springt ins Klo, der breite bleibt in der Schüssel stecken. Plopp.',
        [[KM, 'Rein da!']],
      ],
      [
        'Unter der Erde',
        Ankunft,
        'Der kleine ist schon unten, der breite hängt noch im Rohr.',
        [
          [KM, 'Bauch einziehen!'],
          [BM, 'Is eingezogen.'],
        ],
      ],
      [
        'Fahrt nach unten',
        RohreTotale,
        'Unter der Wiese: sechs Rohre, ordentlich nebeneinander. Darunter Kothäufchen und Dinge, die keiner vermisst: eine Krone, ein Gebiss, eine Lavalampe.',
        [
          [KM, 'Jetzt hör mir mal gut zu, Affenkorb.'],
          [KM, 'Wir vertauschen die Rohre. Wer morgen spült, kommt ganz woanders raus.'],
          [KM, 'Un ohne Leute kein Festival.'],
          [KM, 'Hast du das kapiert?'],
        ],
      ],
      [
        'Unter der Erde',
        TauschAnfang,
        'Noch steckt jedes Rohr in seiner Farbe. Der kleine Muff steckt die Drei an die Vier.',
        [
          [KM, 'Guck. Noch passt hier alles zusammen. Ekelhaft!'],
          [KM, 'Die Drei kommt an die Vier!'],
        ],
      ],
      [
        'Redeschwall',
        Wirbel,
        'Der kleine Muff ist in seinem Element, die Rohre schlagen Schleifen. Der breide versteht nichts.',
        [
          [KM, 'Die Vier an die Sechs, die Sechs an die Drei!'],
          [
            KM,
            'Dann is die Drei die Vier, die Vier is die Sechs, un die Sechs is die Drei von vorher!',
          ],
          [KM, 'Wer hinten reingeht, kommt vorne raus, nur hinten!'],
          [
            KM,
            'Eins un Zwei verstrick ich gleich mit! Zwei links, zwei rechts, eine fallen lassen!',
          ],
        ],
      ],
      [
        'Umgesteckt',
        TauschEnde,
        'Plötzlich ist Ruhe. Alles liegt über Kreuz, nur die Fünf ist geblieben.',
        [
          [BM, 'Un die Fünf?'],
          [KM, 'Die bleibt. Die is immer besetzt.'],
        ],
      ],
      [
        'Weltkugel',
        Globus,
        'Die Rohre laufen quer durch die Erde und enden an anderen Türen.',
        [
          [KM, 'Guck. Das hier is die Erde. Obendrauf: wir un die Klos.'],
          [KM, 'Un unsere Rohre gehen jetzt einmal quer durch.'],
          [KM, 'Wer oben spült, kommt am anderen Ende raus.'],
          [BM, 'Weg is weit.'],
        ],
      ],
      [
        'Nah',
        Umstecken,
        'Alle Rohre liegen über Kreuz, der breite sabbert noch in eines hinein.',
        [
          [BM, 'Un wo kommen die raus?'],
          [KM, 'Weg.'],
        ],
      ],
    ],
  },
  {
    titel: '2. Einer weniger',
    bilder: [
      [
        'Halbnah',
        Muss,
        'Der Gast muss dringend und meldet sich beim Nachbarn ab.',
        [
          ['Gast', 'Ach, heute ist ein schöner Tag, um einen braunen Barsch ins Wasser zu lassen.'],
          ['Gast', 'Bin gleich wieder da.'],
        ],
      ],
      [
        'Von hinten',
        HineinVier,
        'Der Morgen. Ein Gast geht in die Vier. Der Riegel wird rot, dann wieder grün.',
      ],
      ['Nah', Plopp, 'Die Tür schwingt auf, die Kabine ist leer. Plopp, dann Stille.'],
      [
        'Nah, Bodenhöhe',
        Triumph,
        'Der kleine Muff führt eine Strichliste.',
        [
          [KM, 'Einer weniger.'],
          [BM, 'Ich hab zwei gezählt.'],
          [KM, 'Das andere war die Tür, du Butterbirne.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Vier ist Lissabon',
    bilder: [
      ['Halbnah', Ruck, 'Eben noch ein Klo. Ein Ruck, und hinter derselben Tür liegt Lissabon.'],
      [
        'Nah',
        BomDia,
        'Die Vier geht auf: ein Mann mit Zahnbürste, hinter ihm sein Bad mit Blick auf Lissabon.',
        [['Mann', 'Bom dia?']],
      ],
      [
        'Gegenschuss',
        OmaMustert,
        'Oma mustert ihn, trinkt einen Schluck und antwortet in fließendem Portugiesisch.',
        [['Oma', 'Bom dia. Tem de tirar uma senha.', 'Guten Tag. Sie müssen eine Nummer ziehen.']],
      ],
      [
        'Nah, Bodenhöhe',
        Zweifel,
        'Der breide sieht, dass aus der Vier jemand herauskommt. Der kleine glaubt es nicht.',
        [
          [BM, 'Da kommt einer raus.'],
          [KM, 'Da geht nur einer rein, du Klobürste.'],
        ],
      ],
      [
        'Halbtotale',
        OmaTisch,
        'Eine Stunde später ist alles geregelt.',
        [['Oma', 'Vier ist Lissabon, fünf ist besetzt, nach sechs fragen Sie bitte nicht.']],
      ],
      [
        'Halbnah',
        Klemmbrett,
        'Oma fragt jeden nur eines. Die Schlange antwortet je nach Beruf.',
        [
          ['Oma', 'Groß oder klein?'],
          ['Sparkassenleitung', 'Eine Überweisung. Größerer Betrag.'],
          ['Bäcker', 'Ich hab einen Laib im Ofen, der muss raus.'],
          ['Lehrer', 'Ich geb eine Arbeit zurück. Wird leider länger.'],
        ],
      ],
      [
        'Schneller Schnitt',
        Toertchen,
        'Der Gast vom Morgen kommt zurück, mit Puddingtörtchen.',
        [['Gast', 'Baustelle geräumt. Abnahme ohne Mängel.']],
      ],
      ['Schneller Schnitt', Katze, 'Die Katze verschwindet kopfüber in der Drei.'],
      [
        'Schneller Schnitt',
        Besetzt,
        'Der Lehrer klopft an die Fünf. Es rumpelt, die Kabine sackt eine Handbreit ab.',
        [
          ['Lehrer', 'Lassen Sie mich rein. Der Biber braucht Freigang.'],
          ['Aus der Fünf', 'Besetzt! Hier wird noch betoniert.'],
          ['Lehrer', 'Ich komm später wieder.'],
        ],
      ],
    ],
  },
  {
    titel: '4. In Daun umsteigen',
    bilder: [
      [
        'Halbnah',
        Hochzeit,
        'Aus der Zwei steigt eine Hochzeitsgesellschaft, zuletzt die Torte.',
        [
          ['Braut', 'Wir wollten vorm Jawort nur noch mal aufs Klo!'],
          ['Braut', 'Die Kirche ist in Neroth!'],
          ['Oma', 'Die Eins. In Daun umsteigen. Fährt nur an Schultagen.'],
          ['Braut', 'Heute ist Samstag.'],
          ['Oma', 'Dann die Vier. Über Lissabon.'],
          ['Braut', 'Mit der Torte?'],
          ['Oma', 'Die Torte fährt umsonst.'],
        ],
      ],
      [
        'Nah',
        PilotinTuer,
        'Die Drei geht auf: eine Pilotin, hinter ihr das leere Cockpit.',
        [
          ['Pilotin', 'Hab den dicken Stift sorgfältig gelandet.'],
          ['Pilotin', 'Ich muss dringend zurück.'],
          ['Oma', 'Wer fliegt denn jetzt?'],
          ['Pilotin', 'Deshalb ja.'],
        ],
      ],
    ],
  },
  {
    titel: '5. Drei ist verstopft',
    neu: true,
    bilder: [
      [
        'Unter der Erde',
        Verstopfen,
        'Der kleine Muff stopft den breiten ins Rohr der Drei.',
        [
          [KM, 'Weg sollen die! Un hier kommt eine raus, die nie drin war. Das Rohr is undicht!'],
          [KM, 'Also stopf ich es zu. Mit dir.'],
          [BM, 'Ich bin der Stöpsel?'],
          [KM, 'Keiner rein, keiner raus. Dann fällt das Festival aus!'],
          [BM, 'Ich komm auch net raus.'],
          [KM, 'Du sollst auch net raus!'],
        ],
      ],
      [
        'Seitlich',
        Ruettelt,
        'Oben schnappt der Riegel zu. Die Pilotin rüttelt, Oma lässt die Tasse sinken.',
        [
          ['Oma', 'Immer mit der Ruhe. Wie lange fliegt das von allein?'],
          ['Pilotin', 'Bis eben.'],
        ],
      ],
      [
        'Schnitt',
        KatzeFliegt,
        'Das Flugzeug neigt sich. Auf dem Armaturenbrett sitzt die Katze und schiebt den Kaffee über die Kante.',
      ],
      [
        'Halbtotale',
        Klopfen,
        'Oma klopft zweimal ans Klo. Plopp, de breide Muff fliegt heraus, seine Klopapierfahne wickelt de biese Muff ein, die Pilotin springt hinein.',
        [
          ['Oma', 'Drei ist wieder frei.'],
          [KM, 'Du solltest da drinbleiben!'],
          [BM, 'War schön warm.'],
        ],
      ],
    ],
  },
  {
    titel: '6. Mehr statt weniger',
    bilder: [
      ['Bodenhöhe', Schuhe, 'Die Muffs zwischen lauter Schuhen.'],
      [
        'Zoom hinaus',
        WieseVoll,
        'Die Wiese ist voll, jeder ist aus eigenem Grund da.',
        [['Bär', 'Ich muss zum Richtfest.']],
      ],
      [
        'Nah, Bodenhöhe',
        Einsicht,
        'Der böse Muff zählt nach, hält den Plan falsch herum und begreift: Aus den Ausgängen sind Eingänge geworden.',
        [
          [KM, 'Zehn rein. Vierzig raus.'],
          [KM, 'Rein hier, raus woanders. So war der Plan!'],
          [BM, 'Andersrum geht auch.'],
          [KM, 'Dann ham wir ja lauter Eingänge gebaut!'],
          [BM, 'Sind aber schön geworden.'],
        ],
      ],
      [
        'Halbnah',
        Flucht,
        'Die Muffs wollen selbst weg: durch die Eins, die Drei, die Vier.',
        [[KM, 'Dann gehn eben wir. Komm!']],
      ],
      [
        'Totale',
        VorDerBuehne,
        'Jedes Mal landen sie vor der Bühne. Beim dritten Mal mit Törtchen.',
        [
          [KM, 'Wieso landen wir immer hier?'],
          [BM, 'Noch mal?'],
        ],
      ],
    ],
  },
  {
    titel: '7. Klo sechs: bitte nicht fragen',
    bilder: [
      [
        'Halbnah',
        Frage,
        'Nur die Sechs ist frei. Oma sieht nicht auf.',
        [
          [KM, 'Un die Sechs? Man wird ja wohl noch fragen dürfen.'],
          ['Oma', 'Jeff dich.'],
        ],
      ],
      ['Halbnah', Hinein, 'Die Muffs verschwinden in der Sechs.'],
      ['Sehr nah', Riegel, 'Der Riegel springt auf Rot. Stille.'],
      [
        'Nah, im Rohr',
        RutscheNah,
        'Die Muffs schießen durchs Rohr, mitten in Brühe, Urin, Häufchen und allem, was sonst noch hineingefallen ist.',
        [
          [KM, 'Sag jetzt nix!'],
          [BM, 'Is wieder schön warm.'],
        ],
      ],
      ['Schlussbild', Terminbild, 'Bühne, Band und Publikum, davor Logo, Datum und Ort.'],
      [
        'Totale mit Schnitt',
        Totale,
        'Die volle Wiese, die Bühne. Darunter rauschen die Muffs auf den Abspann zu.',
      ],
    ],
  },
  {
    titel: '8. Abspann',
    bilder: [
      [
        'Abspann',
        AbspannAnfang,
        'Die Namen laufen. Der kleine Muff plumpst aus dem Rohr.',
        [[KM, 'Die auch noch.']],
      ],
      [
        'Nah und halbnah',
        Zank,
        'Der breite bleibt stecken. Beide ärgern sich, dann löst sich ein Häufchen und bleibt auf dem kleinen liegen wie eine Krone.',
        [
          [BM, 'Sollten die net weg?'],
          [KM, 'Alle! Alle sollten weg!'],
          [BM, 'Wir sind weg.'],
        ],
      ],
      [
        'Von rechts',
        VonRechts,
        'Der Mann aus Lissabon kommt ins Bild, die Zahnbürste noch im Mund.',
        [['Mann', 'Desculpe … Jeff dich?', 'Entschuldigung … Jeff dich?']],
      ],
      ['Halbnah', Verpufft, 'Der kleine Muff verpufft. Übrig bleibt das Krönchen.'],
      [
        'Nah',
        RohrFrei,
        'Der breite steckt immer noch. Dann verpufft auch er, seine Socke fällt auf das Krönchen.',
        [[BM, 'Besetzt.']],
      ],
      ['Schluss', AbspannEnde, 'Das Rohr schließt sich, das Logo bleibt stehen.'],
    ],
  },
];
/** Namen der Einstellungen im Zeitplan (zeiten.json) */
export const TEILE = {
  NachtTotale,
  Schwaermen,
  InsKlo,
  Ankunft,
  RohreTotale,
  TauschAnfang,
  Wirbel,
  TauschEnde,
  Umstecken,
  Globus,
  ImRohr,
  Muss,
  Zweifel,
  Einsicht,
  HineinVier,
  Plopp,
  Triumph,
  Ruck,
  BomDia,
  OmaMustert,
  OmaTisch,
  Klemmbrett,
  Toertchen,
  Katze,
  Besetzt,
  Hochzeit,
  PilotinTuer,
  Verstopfen,
  Ruettelt,
  KatzeFliegt,
  Klopfen,
  Schuhe,
  WieseVoll,
  Flucht,
  Buehne: VorDerBuehne,
  Frage,
  Hinein,
  Riegel,
  RutscheNah,
  Terminbild,
  Totale,
  AbspannAnfang,
  Zank,
  VonRechts,
  Verpufft,
  RohrFrei,
  AbspannEnde,
};
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
