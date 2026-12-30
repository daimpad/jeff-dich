import { Fragment } from 'react';
import { Sequence, useVideoConfig } from 'remotion';
import { gehen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { nickenFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { huschen, kriechen } from '../muffgang.js';
import { Menge } from '../Menge.jsx';
import { LAGE, Terminbild } from '../Terminbild.jsx';
import { useFormat } from '../format.js';
import { Fundstueck } from '../fundstuecke.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort as FesterOrt } from '../danke-fuers-holz/helfer.jsx';
import { BuehneFern, Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import {
  Blick as Ausschnitt,
  F as Mensch,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import * as M from '../musikwettbewerb/requisiten.jsx';
import { DorfFern, Strasse } from '../weltstadt/kulissen.jsx';
import { L } from '../weltstadt/strich.js';
import * as K from './kulissen.jsx';
import { belebe, gerade, lebt, muffbild, useLauf, von, zug } from './lauf.jsx';
import * as Requisiten from './requisiten.jsx';
import { spirale } from './schnitt.js';

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
const lebendig = (teile) =>
  Object.fromEntries(Object.entries(teile).map(([name, Bauteil]) => [name, lebt(Bauteil)]));
const {
  BuehneHinten,
  BuehneImKorn,
  Buehnenwagen,
  FeldOben,
  Huegel,
  KoepfeOben,
  KonzertFern,
  Publikum,
  KleinerKreis,
  Kornfeld,
  Kornrand,
  Schneise,
  TreckerOben,
} = lebendig(K);
const { Fahrtwind, Laut, Staub } = lebendig(M);
const Ort = lebt(FesterOrt);
const Kuh = lebt(Element);
const { Klappstuhl } = lebendig({ Klappstuhl: Requisiten.Klappstuhl });
const Verpufft = lebt(Zerstieben);

/** Sinnlose Dinge auf leerem Boden, nur in Totalen: [Name, x, y, Drehung] */
const Liegt = ({ was, hell = 0.86 }) =>
  was.map(([name, x, y, dreh = 0]) => (
    <Fundstueck key={name} name={name} x={x} y={y} dreh={dreh} mass={0.42} hell={hell} />
  ));

/** Im Storyboard der Bildausschnitt, im Film führt film.jsx die Kamera */
const Blick = ({ children, ...ort }) =>
  useLauf().film ? children : <Ausschnitt {...ort}>{children}</Ausschnitt>;
/** Ton, zu dem die Tagfarben der Figuren in der Szene gemischt werden, wie bei den Kulissen: deckend, nicht als Schleier */
const LICHTTON = {
  [NACHT]: { id: 'reifen-nacht', farbe: [11, 26, 28], anteil: 0.44 },
  [TAG]: { id: 'reifen-abend', farbe: [38, 26, 44], anteil: 0.17 },
};
const Lichtton = ({ id, farbe, anteil, children }) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: 1920,
      height: 1080,
      filter: `url(#${id})`,
    }}
  >
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <filter
        id={id}
        filterUnits="userSpaceOnUse"
        x={-400}
        y={-400}
        width={2720}
        height={1880}
        colorInterpolationFilters="sRGB"
      >
        <feColorMatrix
          values={farbe
            .map((f, i) =>
              [0, 1, 2, 3]
                .map((k) => (k === i ? 1 - anteil : 0))
                .concat((f / 255) * anteil)
                .join(' '),
            )
            .concat('0 0 0 1 0')
            .join(' ')}
        />
      </filter>
    </svg>
    {children}
  </div>
);
const F = lebt(function Belebt({ n, pose, ...mehr }) {
  const lauf = useLauf();
  const haltung =
    lauf.film && pose === 'rennen' ? gehen((lauf.t * 1.5 + n.length * 0.13) % 1) : pose;
  const figur = <Mensch n={n} pose={belebe(haltung, n, lauf)} {...mehr} />;
  return LICHTTON[mehr.licht] ? <Lichtton {...LICHTTON[mehr.licht]}>{figur}</Lichtton> : figur;
});
/** Wippt im Film im Takt der Musik */
const Tanz = ({ pose, ...mehr }) => {
  const { film, t } = useLauf();
  return <F pose={film ? nickenFrontal((t * 2) % 1, pose) : pose} {...mehr} />;
};
const P = ({ basis = 420, ...mehr }) => <F licht={TAG} basis={basis} {...mehr} />;
const Klein = lebt(function KleinerMuff({ bild, tag = true, ...ort }) {
  return <Muff bild={`${tag ? 'tag/' : ''}${muffbild(bild, 'klein', useLauf())}`} {...ort} />;
});
const Breit = lebt(function BreiterMuff({ bild, tag = true, ...ort }) {
  const datei = muffbild(bild, 'breit', useLauf());
  return <Muff figur="breider-muff" bild={`${tag ? 'tag/' : ''}${datei}`} {...ort} />;
});
const R = {
  ...lebendig(Requisiten),
  Reifen: lebt(function MitMuffs({ breit, klein, ...mehr }) {
    const lauf = useLauf();
    return (
      <Requisiten.Reifen
        breit={muffbild(breit, 'breit', lauf)}
        klein={muffbild(klein, 'klein', lauf)}
        {...mehr}
      />
    );
  }),
};
R.Paket = lebt(function MitGesichtern({
  breit = 'gelangweilt_vorn',
  klein = 'meckert_vorn',
  ...mehr
}) {
  const lauf = useLauf();
  return (
    <Requisiten.Paket
      breit={muffbild(breit, 'breit', lauf)}
      klein={muffbild(klein, 'klein', lauf)}
      {...mehr}
    />
  );
});
/** Rollwinkel in Grad nach dem Weg, damit der Reifen nicht rutscht */
const rollwinkel = (weg, mass) => ((weg / (152 * mass)) * 180) / Math.PI;
/** Reifen auf gerader Strecke: x und dreh im Film, von a mit tempo Einheiten je Sekunde ab der Sekunde ab */
const strecke = (x, dreh, mass, a, tempo, ab = 0) => ({
  x: von(x, (t) => a + tempo * Math.max(0, t - ab)),
  dreh: von(dreh, (t) => rollwinkel(tempo * Math.max(0, t - ab), mass)),
});
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
const KNIET = {
  oberschenkel_nah: 88,
  unterschenkel_nah: 86,
  oberschenkel_fern: 2,
  unterschenkel_fern: 92,
  y: 170,
};
const BRETT = (mass) => ({
  hand: 'hand_links',
  inhalt: <Klemmbrett mass={mass} y={26 * mass} dreh={8} />,
});
const HAELT_BRETT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };
/** Reifen in voller Fahrt nach rechts, mit allem, was bisher daran hängt */
const Rollt = lebt(({ huhn, leine, latten, wind = true, ...ort }) => (
  <>
    {wind && <Fahrtwind x={ort.x - 150 * ort.mass} y={ort.y} mass={ort.mass * 0.9} />}
    <R.Reifen
      breit="gaehnt_vorn"
      {...ort}
      dabei={
        <>
          {leine && <R.Waescheleine x={-110} y={-60} mass={0.9} />}
          {latten &&
            [-46, -16, 18].map((w, i) => (
              <Element
                key={w}
                name={['zaunlatte', 'zaunlatte3', 'zaunlatte2'][i]}
                zeit="tag"
                x={-96 + i * 34}
                y={-215 - (i % 2) * 26}
                mass={0.52}
              />
            ))}
          {huhn && <R.Huhn x={30} y={-144} mass={1.05} />}
        </>
      }
    />
  </>
));

/* ---------- 1. Diebstahl ---------- */

const Schraube = () => (
  <Wiesenblick zeit="nacht">
    <R.Achse nacht x={620} y={430} mass={1.5} />
    <R.Mutter
      nacht
      x={von(1330, (t) => (t < 1.8 ? 817 : gerade(t, 1.8, 2.25, 817, 1330)))}
      y={von(770, (t) =>
        t < 1.8
          ? 316
          : 316 - 700 * (t - 1.8) * Math.max(0, 2.02 - t) + gerade(t, 1.95, 2.25, 0, 454),
      )}
      mass={von(1.5, (t) => gerade(t, 1.8, 2.25, 0.5, 1.5))}
      dreh={von(24, (t) => (t < 1.8 ? t * 210 : 24 + gerade(t, 1.8, 2.25, 300, 0)))}
    />
    <Klein tag={false} bild="ertappt_halb_links" x={1580} y={640} mass={0.85} />
    <Grasrand zeit="nacht" y={1085} hoch={1.7} />
  </Wiesenblick>
);
const Feldrand = () => (
  <Wiesenblick zeit="nacht">
    <Buehnenwagen x={1180} y={885} mass={0.98} />
    <R.Trecker ohneRad={false} zeit="nacht" x={590} y={890} mass={1.5} />
    <Klein
      tag={false}
      bild="ertappt_halb_rechts"
      x={von(820, (t) => 560 + huschen(Math.max(0, t - 1.6), 0.4).x)}
      y={930}
      mass={0.4}
      quetsch={von(1, (t) => huschen(Math.max(0, t - 1.6), 0.4).quetsch)}
    />
    <R.Plakatschild nacht x={1690} y={890} mass={1} />
    <Breit
      tag={false}
      bild="ratlos_halb_links"
      x={von(1010, (t) => 1090 - kriechen(Math.max(0, t - 1.6), 0.42).x)}
      y={950}
      mass={0.42}
      quetsch={von(1, (t) => kriechen(Math.max(0, t - 1.6), 0.42).quetsch)}
    />
    <Kornrand zeit="nacht" y={1110} hoehe={150} name="a" />
  </Wiesenblick>
);
const Abmachung = () => (
  <Blick x={960} y={770} hoehe={620}>
    <Wiesenblick zeit="nacht">
      <R.Reifen
        tag={false}
        breit="ratlos_vorn"
        x={1240}
        y={985}
        mass={1.55}
        dreh={von(0, (t, l) => Math.sin(t * 2.4) * gerade(t, 1, l.dauer, 0.5, 9))}
      />
      <Klein tag={false} bild="meckert_halb_rechts" x={700} y={990} mass={0.8} />
      <Grasrand zeit="nacht" y={1090} />
    </Wiesenblick>
  </Blick>
);
const RolltLos = () => (
  <Wiesenblick zeit="nacht">
    <Buehnenwagen x={990} y={868} mass={0.88} />
    <R.Trecker zeit="nacht" x={420} y={870} mass={1.35} />
    <Fahrtwind
      x={von(1240, (t) => 480 + 330 * Math.max(0, t - 0.7))}
      y={960}
      mass={0.8}
      da={(t) => t > 1.6}
    />
    <R.Reifen
      tag={false}
      breit="gaehnt_vorn"
      {...strecke(1380, 42, 1.05, 640, 330, 0.7)}
      y={960}
      mass={1.05}
    />
    <Klein
      tag={false}
      bild="laut_a"
      x={von(930, (t) => 240 + huschen(Math.max(0, t - 1.1), 0.46, { pause: 0.12, ruck: 0.2 }).x)}
      y={985}
      mass={0.46}
      quetsch={von(
        0.86,
        (t) => huschen(Math.max(0, t - 1.1), 0.46, { pause: 0.12, ruck: 0.2 }).quetsch,
      )}
    />
    <Kornrand zeit="nacht" y={1110} hoehe={130} name="b" />
  </Wiesenblick>
);

/* ---------- 2. Kreisfahrt ---------- */

const Rechnet = () => (
  <Blick x={980} y={650} hoehe={740}>
    <Wiesenblick zeit="nacht">
      <Buehnenwagen x={2230} y={955} mass={1.63} />
      <R.Trecker zeit="nacht" x={1190} y={960} mass={2.5} />
      <F
        n="bauer"
        licht={NACHT}
        blick="rechts"
        x={690}
        y={1010}
        basis={640}
        pose={seite(
          { kopf: 5, oberarm_fern: 40, unterarm_fern: 118 },
          { ...NEUGIER, blick_x: 0.4, auf: 0.1 },
        )}
      />
    </Wiesenblick>
  </Blick>
);
/** Trecker und Bühnenanhänger drehen sich in das Korn hinein; u: Anteil der Fahrt */
const Irrfahrt = lebt(({ u }) => {
  const schritte = Math.ceil(u * 260);
  const punkte = Array.from({ length: schritte + 1 }, (_, i) => spirale((u * i) / schritte));
  const richtung = (v) => {
    const [[ax, ay], [bx, by]] = [spirale(Math.max(0, v - 0.004)), spirale(v + 0.004)];
    return (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  };
  // Der Anhänger läuft auf derselben Spur hinterher
  const hinten = u - 150 / (19.5 * (400 - 330 * u));
  const [x, y] = spirale(u);
  const [ax, ay] = spirale(hinten);
  return (
    <>
      <Schneise punkte={punkte} />
      <g transform={`translate(${ax} ${ay}) rotate(${richtung(hinten) + 183}) scale(.56)`}>
        <K.BuehneOben zeit="nacht" />
      </g>
      <g transform={`translate(${x} ${y}) rotate(${richtung(u)})`}>
        <path d="M70 0L330 -78L330 78Z" fill="#d9b04c" stroke={L} strokeWidth={4} />
        <path d="M78 0L300 -42L300 42Z" fill="#f4dc8e" />
        <TreckerOben zeit="nacht" mass={1.05} />
      </g>
    </>
  );
});
const Runden = () => (
  <FeldOben
    zeit="nacht"
    kreis={null}
    buehne={false}
    zweiter={<Irrfahrt u={von(0.7, (t, l) => gerade(t, 0, l.dauer, 0.12, 0.97))} />}
  />
);
/** Gespann, das am Feldrand vorbeikommt, immer in dieselbe Richtung: Es fährt ja im Kreis */
const Vorbei = lebt(({ x }) => (
  <>
    <Flaeche>
      <path
        d={`M${x - 170} 742L${x - 2400} 610L${x - 2400} 930L${x - 170} 772Z`}
        fill="#d9b04c"
        stroke={L}
        strokeWidth={4}
      />
    </Flaeche>
    <Buehnenwagen x={x + 540} y={828} mass={0.85} />
    <R.Trecker zeit="nacht" x={x} y={830} mass={1.3} />
  </>
));
/** Nachts am Feldrand: Das Crew-Kid erklärt einer Kuh, was es sieht */
const Solo = () => (
  <Kornfeld zeit="nacht" buehne={false}>
    <Vorbei
      x={von(900, (t) => (t < 3 ? gerade(t, 0, 2.6, 1500, -300) : gerade(t, 4.6, 7.2, 1700, -100)))}
    />
    <Lichtton {...LICHTTON[NACHT]}>
      <Kuh name="kuh-fein" zeit="tag" x={1330} y={1040} mass={2} />
    </Lichtton>
    <F
      n="crew-1"
      licht={NACHT}
      blick="rechts"
      x={800}
      y={1050}
      basis={600}
      pose={seite(
        { kopf: 2, oberarm_fern: 30, unterarm_fern: 70 },
        { ...STAUNEN, braue: 0.7, auf: 0.2 },
      )}
    />
    <Kornrand zeit="nacht" y={1120} hoehe={95} name="solo" />
  </Kornfeld>
);
/** Der Morgen danach: ein Kornkreis, in der Mitte Bühne und Trecker, der Tank ist leer */
const VonOben = () => <FeldOben zweiter={<TreckerOben x={762} y={512} dreh={186} mass={0.95} />} />;

const zeigt = { oberarm_fern: 72, unterarm_fern: 12, hand_form_fern: 'zeigen' };
const Gestrandet = () => (
  <Blick x={960} y={620} hoehe={900}>
    <Kornfeld band={false}>
      <Liegt
        was={[
          ['fischgraete', 320, 940, -9],
          ['ente', 890, 1000],
          ['klopapier', 1440, 1030],
        ]}
      />
      <R.Plakatschild x={1690} y={1000} mass={1.05} />
      <P
        n="oma"
        blick="rechts"
        x={600}
        y={1050}
        basis={620}
        pose={von(seite({ kopf: -2, ...zeigt }, NEUGIER), (t) =>
          seite(
            t < 3.55 ? { kopf: -2, ...zeigt } : { kopf: 1, oberarm_fern: 34, unterarm_fern: 88 },
            NEUGIER,
          ),
        )}
      />
      <P
        n="bauer"
        blick="links"
        x={1180}
        y={1050}
        basis={620}
        pose={seite(
          { kopf: 3, oberarm_fern: 30, unterarm_fern: 96 },
          { braue: 0.5, lid: 0.15, winkel: 0.1 },
        )}
      />
    </Kornfeld>
  </Blick>
);
/** De biese Muff freut sich im Korn, bis ihn der Reifen von hinten mitnimmt */
const TREFFER = 2.99;
const Keiner = () => {
  const x = (t) => 1010 + 520 * (t - TREFFER);
  return (
    <Kornfeld buehne={false}>
      <Kornrand y={860} hoehe={230} name="k1" dichte={26} />
      <Fahrtwind
        da={(t) => t > TREFFER - 1.4}
        x={von(700, (t) => x(t) - 190)}
        y={1000}
        mass={1.1}
      />
      <R.Reifen
        breit="gaehnt_vorn"
        klein={von(null, (t) => (t >= TREFFER ? 'laut_o' : null))}
        x={von(700, x)}
        y={1010}
        mass={1.2}
        dreh={von(0, (t) => rollwinkel(520 * (t - TREFFER), 1.2))}
      />
      <Klein
        da={(t) => t < TREFFER}
        bild="selbstzufrieden_halb_rechts"
        x={1130}
        y={von(1010, (t) => 1010 - Math.abs(Math.sin(t * 6.5)) * 34)}
        mass={0.8}
      />
      <Kornrand y={1120} hoehe={95} name="k2" />
    </Kornfeld>
  );
};

/* ---------- 3. Die Jagd durchs Dorf ---------- */

/** Wer hinter dem Reifen herrennt: [Name, Abstand zum Reifen, Fuß, Größe] */
const Verfolger = lebt(function Verfolger({ x, wer }) {
  return wer.map(([n, weg, y, basis]) => (
    <P key={n} n={n} blick="rechts" x={x - weg} y={y} basis={basis} pose="rennen" />
  ));
});
/** Das Huhn legt bei jeder Umdrehung ein Ei: x ist der Reifen, an jedem Platz fällt eins herunter und springt einmal */
const Eier = lebt(function Eier({ x, y, mass, plaetze }) {
  return plaetze.map(([p, tiefer = 0], i) => {
    const u = (x - p) / (100 * mass);
    if (u < 0) return null;
    const hoch = u < 1 ? 290 * (1 - u * u) : 34 * Math.max(0, 1 - ((u - 1.5) / 0.5) ** 2);
    return (
      <R.Ei
        key={p}
        x={p}
        y={y + tiefer - hoch * mass}
        mass={mass}
        dreh={180 * Math.min(u, 2) + (i % 3) * 9 - 8}
        liegt={u >= 2}
      />
    );
  });
});
const jagd = (a, tempo) => (t) => a + tempo * t;
const Waesche = () => {
  const x = jagd(560, 260);
  return (
    <Wiesenblick>
      <Liegt
        hell={0.7}
        was={[
          ['badelatschen', 1010, 1045, 12],
          ['gummihuhn', 1610, 930, -8],
        ]}
      />
      <Element name="laubbaum" zeit="tag" x={250} y={800} mass={1} />
      <Rollt {...strecke(900, 40, 1.1, 560, 260)} y={985} mass={1.1} leine />
      <Verfolger x={von(900, x)} wer={[['oma', 640, 1040, 560]]} />
    </Wiesenblick>
  );
};
const Huhnraub = () => {
  const x = jagd(640, 260);
  return (
    <Strasse>
      <Eier
        x={von(960, x)}
        y={968}
        mass={1.1}
        plaetze={[
          [310, 14],
          [745, 4],
        ]}
      />
      <Rollt {...strecke(960, 200, 1.1, 640, 260)} y={960} mass={1.1} leine huhn />
      <Verfolger
        x={von(960, x)}
        wer={[
          ['oma', 900, 985, 500],
          ['buerger-3', 640, 1040, 560],
        ]}
      />
    </Strasse>
  );
};
const Zaun = () => {
  const x = jagd(640, 230);
  return (
    <Wiesenblick>
      {[1180, 1262, 1344, 1500, 1590].map((p, i) => (
        <Element
          key={p}
          name={['zaunlatte', 'zaunlatte2', 'zaunlatte3'][i % 3]}
          zeit="tag"
          x={p}
          y={840 + (i % 2) * 6}
          mass={0.8}
        />
      ))}
      <Eier
        x={von(960, x)}
        y={972}
        mass={1.1}
        plaetze={[
          [180, 20],
          [520, 6],
          [840, 12],
        ]}
      />
      <Rollt {...strecke(960, 300, 1.1, 640, 230)} y={960} mass={1.1} leine huhn latten />
      <Verfolger
        x={von(960, x)}
        wer={[
          ['oma', 1010, 960, 460],
          ['buerger-3', 800, 1000, 500],
          ['crew-1', 560, 1045, 560],
        ]}
      />
    </Wiesenblick>
  );
};

/** Ab hier hält die Kommissarin ein Ei in der Hand */
const EIFUND = 14.27;
const EineSpur = () => (
  <Wiesenblick>
    <Eier
      x={von(1060, jagd(-120 - 330 * 7.3, 330))}
      y={735}
      mass={0.8}
      plaetze={[
        [170, 30],
        [520, 5],
        [1130, 95],
        [1640, 20],
      ]}
    />
    <Rollt
      {...strecke(1060, 35, 0.72, -120 - 330 * 7.3, 330)}
      y={720}
      mass={0.72}
      leine
      huhn
      latten
    />
    <Verfolger
      x={von(1060, jagd(-120 - 330 * 7.3, 330))}
      wer={[
        ['crew-1', 400, 760, 330],
        ['oma', 520, 775, 330],
        ['buerger-3', 660, 765, 330],
        ['kind-1', 780, 780, 330],
        ['baecker', 910, 770, 330],
      ]}
    />
    <R.Spur von={[1500, 800, 46]} bis={[1010, 1090, 150]} />
    <R.Ei
      x={von(1010, (t) => gerade(t, 11.64, 13.04, 900, 1010))}
      y={von(1020, (t) => gerade(t, 11.64, 13.04, 745, 1020))}
      mass={von(1.25, (t) => gerade(t, 11.64, 13.04, 0.8, 1.25))}
      dreh={von(10, (t) => gerade(t, 11.64, 13.04, -350, 10))}
      liegt={von(true, (t) => t > 13.04)}
      da={(t) => t > 11.64 && t < EIFUND}
    />
    <P
      n="kommissarin"
      blick="rechts"
      x={760}
      y={1050}
      basis={620}
      pose={von(
        seite(
          { ...KNIET, kopf: 10, oberarm_fern: 62, unterarm_fern: 14, hand_form_fern: 'zeigen' },
          { ...NEUGIER, blick_y: 0.8 },
        ),
        (t) =>
          t < EIFUND
            ? seite(
                {
                  ...KNIET,
                  kopf: 10,
                  oberarm_fern: 62,
                  unterarm_fern: 14,
                  hand_form_fern: 'zeigen',
                },
                { ...NEUGIER, blick_y: 0.8 },
              )
            : seite(
                { ...KNIET, kopf: 2, oberarm_fern: 52, unterarm_fern: 62, hand_form_fern: 'faust' },
                { ...NEUGIER, blick_y: 0.2 },
              ),
      )}
      haelt={von(null, (t) =>
        t < EIFUND ? null : { hand: 'hand_fern', inhalt: <R.Ei mass={0.85} y={6} dreh={-70} /> },
      )}
    />
    <P
      n="kommissar"
      blick="links"
      x={1390}
      y={1060}
      basis={620}
      pose={von(
        seite(
          { ...KNIET, kopf: 10, oberarm_fern: 48, unterarm_fern: 40 },
          { ...STAUNEN, blick_y: 0.8 },
        ),
        (t) =>
          t < 16.44
            ? seite(
                { ...KNIET, kopf: 10, oberarm_fern: 48, unterarm_fern: 40 },
                { ...STAUNEN, blick_y: 0.8 },
              )
            : seite(
                { ...KNIET, kopf: -4, oberarm_fern: 34, unterarm_fern: 98 },
                { ...MIES, blick_y: 0.1 },
              ),
      )}
    />
  </Wiesenblick>
);
/** Blick aus dem Reifen: Die Welt steht schräg, der Gummi rahmt das Bild */
const ImReifen = () => {
  const { film, t } = useLauf();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: '960px 540px',
          transform: `rotate(${152 + (film ? t * 62 : 0)}deg) scale(1.25)`,
        }}
      >
        <Wiesenblick>
          {[
            ['crew-1', 700, 'rechts'],
            ['oma', 600, 'rechts'],
            ['buerger-3', 480, 'rechts'],
            ['baecker', 370, 'rechts'],
            ['kind-1', 280, 'rechts'],
          ].map(([n, x, blick]) => (
            <P key={n} n={n} x={x + 200} y={800} basis={220} blick={blick} pose="rennen" />
          ))}
        </Wiesenblick>
      </div>
      <Flaeche>
        <path
          fillRule="evenodd"
          d="M-20 -20H1940V1100H-20ZM960 30A640 510 0 1 0 960.1 30Z"
          fill="#262c30"
          stroke={L}
          strokeWidth={9}
        />
        <path
          fillRule="evenodd"
          d="M960 -40A730 580 0 1 0 960.1 -40ZM960 30A640 510 0 1 0 960.1 30Z"
          fill="#15191c"
        />
        {Array.from({ length: 30 }, (_, i) => {
          const w = (i / 30) * Math.PI * 2;
          const [c, s] = [Math.cos(w), Math.sin(w)];
          return (
            <path
              key={i}
              d={`M${960 + 780 * c} ${540 + 630 * s}L${960 + 900 * c} ${540 + 740 * s}`}
              stroke="#3d464b"
              strokeWidth={16}
              strokeLinecap="round"
            />
          );
        })}
      </Flaeche>
      <Breit bild="gelangweilt_halb_links" x={1000} y={1035} mass={1.15} />
      <R.Unterhemd x={1000} y={652} mass={0.95} dreh={-7} />
      <Klein bild="laut_a" x={760} y={90} mass={1.05} dreh={174} />
    </>
  );
};
/* ---------- 4. Gefunden ---------- */

const DORF = [
  ['buergermeister', 150, 850],
  ['handwerkerin', 300, 835],
  ['kind-2', 430, 855],
  ['baecker', 545, 838],
  ['buerger-3', 1390, 838],
  ['crew-1', 1520, 855],
  ['wirtin', 1650, 836],
  ['buerger-2', 1790, 850],
];
/** Circle Pit: Der Reifen kreist vor der Bühne, das Dorf rennt seinen Sachen nach. Platz im Kreis als Winkel, 0 ist ganz vorn */
const PIT = [
  'oma',
  'buerger-3',
  'crew-1',
  'kind-1',
  'baecker',
  'handwerkerin',
  'kind-2',
  'wirtin',
  'crew-4',
  'feuerwehrfrau',
  'foersterin',
  'crew-2',
  'lehrer',
];
const imPit = (w, weit = 1) => {
  const u = (1 + Math.cos(w)) / 2;
  return {
    x: 960 + 640 * weit * Math.sin(w),
    y: 850 + 190 * u * weit,
    nah: 0.62 + 0.38 * u,
    vor: Math.cos(w) > 0,
  };
};
const Kreisel = lebt(({ w }) => {
  const reifen = imPit(w);
  const alle = [
    {
      ...reifen,
      teil: (
        <div
          style={{
            position: 'absolute',
            left: reifen.x,
            top: reifen.y,
            transform: reifen.vor ? undefined : 'scaleX(-1)',
          }}
        >
          <Rollt
            x={0}
            y={0}
            mass={0.92 * reifen.nah}
            dreh={rollwinkel(w * 640, 0.92)}
            leine
            huhn
            latten
          />
        </div>
      ),
    },
    ...PIT.map((n, i) => {
      const { x, y, nah, vor } = imPit(w - 0.95 - i * 0.39, 1 + 0.12 * Math.sin(i * 2.4));
      return {
        y,
        teil: (
          <P n={n} blick={vor ? 'rechts' : 'links'} x={x} y={y} basis={500 * nah} pose="rennen" />
        ),
      };
    }),
    {
      y: 950,
      teil: <P n="bauer" x={960} y={950} basis={410} pose={tut(GESTE.frei, STAUNEN, 0.4)} />,
    },
  ];
  return alle.sort((a, b) => a.y - b.y).map(({ teil }, i) => <Fragment key={i}>{teil}</Fragment>);
});
/** Von der Bühne aus betrachtet: Die Bassistin sagt es der Sängerin */
const PITSCHNITT = 2.6;
const BassistinSieht = () => (
  <BuehneImKorn ohne="bassistin">
    <F
      n="bassistin"
      licht="buehne_tag"
      x={1165}
      y={778}
      basis={305}
      pose={{
        kopf: -7,
        spiel: { griff: 0.4, schlag: 0.2 },
        gesicht: { ...FREUDE, braue: 0.6, auf: 0.3, blick_x: -0.9 },
      }}
    />
    <Publikum />
  </BuehneImKorn>
);
const Pit = () => {
  const { film, t } = useLauf();
  if (film && t >= PITSCHNITT) return <BassistinSieht />;
  return (
    <Kornfeld buehne={false}>
      <KonzertFern x={960} y={690} mass={0.36} ohne={['bauer', ...PIT]} />
      <Kreisel w={von(0.6, (s) => 0.1 + 0.95 * s)} />
    </Kornfeld>
  );
};

const Gefunden = () => (
  <Kornfeld buehne={false}>
    <KonzertFern x={960} y={690} mass={0.36} ohne={['oma', 'bauer', ...DORF.map(([n]) => n)]} />
    <Liegt
      was={[
        ['tampon', 290, 970, 14],
        ['code-zettel', 960, 1010, -12],
        ['kassette', 1620, 985, 8],
      ]}
    />
    {DORF.map(([n, x, y], i) => (
      <P
        key={n}
        n={n}
        x={x}
        y={y}
        basis={360}
        blick="hinten"
        pose={[GESTE.frei, GESTE.huefte('rechts'), GESTE.winken('links'), GESTE.arme_zu][i % 4]}
      />
    ))}
    <P
      n="oma"
      blick="rechts"
      x={von(700, (t) => zug(t, 0.2, 1.5, 380, 700))}
      y={1055}
      basis={600}
      pose={von(seite({ kopf: -2, oberarm_fern: 34, unterarm_fern: 88 }, NEUGIER), (t) =>
        t < 1.5
          ? { ...gehen((t * 1.2) % 1), gesicht: NEUGIER }
          : seite({ kopf: -2, oberarm_fern: 34, unterarm_fern: 88 }, NEUGIER),
      )}
    />
    <P
      n="bauer"
      blick="links"
      x={1230}
      y={1055}
      basis={600}
      pose={seite({ kopf: 2, oberarm_fern: 26, unterarm_fern: 104 }, { ...FREUDE, auf: 0 })}
    />
  </Kornfeld>
);
/** Am Rand des Kreises, noch halb im Korn: Schuldfrage */
const Schuld = () => (
  <Kornfeld buehne={false}>
    <Kornrand y={800} hoehe={200} name="s1" dichte={26} />
    <R.Reifen
      breit="gelangweilt_vorn"
      x={1240}
      y={985}
      mass={1.55}
      dreh={von(-7, (t) => -7 + 1.5 * Math.sin(t * 2))}
      dabei={<R.Huhn x={30} y={-144} mass={0.95} flug={false} />}
    />
    <Klein bild="meckert_halb_rechts" x={700} y={990} mass={0.8} />
    <Kornrand y={1110} hoehe={120} name="s2" />
  </Kornfeld>
);

/* ---------- 5. Das Ufo ---------- */

/** Aus dem Ufo gesehen: Der Kornkreis liegt da wie ein Verkehrsschild */
const Schild = () => (
  <>
    <Ort
      mass={von(1, (t, l) => gerade(t, 0, l.dauer, 0.94, 1.12))}
      x={von(0, (t, l) => 960 * (1 - gerade(t, 0, l.dauer, 0.94, 1.12)))}
      y={von(0, (t, l) => 480 * (1 - gerade(t, 0, l.dauer, 0.94, 1.12)))}
    >
      <FeldOben
        zweiter={
          <>
            <TreckerOben x={762} y={512} dreh={186} mass={0.95} />
            <KoepfeOben />
          </>
        }
      />
    </Ort>
    <R.Frontscheibe />
    <P n="ufomutter" blick="hinten" x={1420} y={1350} basis={900} pose={GESTE.huefte('rechts')} />
    <P n="ufokind" blick="hinten" x={930} y={1290} basis={900} pose={GESTE.hoch('rechts')} />
  </>
);
/** Zeit des Einparkens: alles läuft in gut drei Sekunden ab */
const PARKT = 1.8;
const Einparken = () => (
  <Kornfeld buehne={false}>
    <KonzertFern x={420} y={740} mass={0.34} />
    <Liegt
      was={[
        ['badelatschen', 990, 1040, -14],
        ['fischgraete', 1800, 985, 10],
      ]}
    />
    <R.Ufo
      x={von(1130, (t) => 1130 + 26 * Math.sin(t * 3.4) * gerade(t, 0, 4.6 / PARKT, 1, 0))}
      y={von(930, (t) => zug(t, 0, 2.4 / PARKT, 330, 720) + zug(t, 1.6, 2.6, 0, 210))}
      mass={1.02}
      licht={von(true, (t) => t < 2.8)}
    />
    <Laut da={(t) => t < 2.8 && (t - 0.4) % 1.24 < 0.4} text="Piep" x={1560} y={300} groesse={74} />
    <Laut
      da={(t) => t < 2.8 && (t + 0.22) % 1.24 < 0.4}
      text="Piep"
      x={1700}
      y={400}
      groesse={56}
    />
    <P
      n="ufovater"
      blick="hinten"
      x={560}
      y={1050}
      basis={470}
      pose={von(GESTE.jubel, (t) => ({
        ...GESTE.jubel,
        unterarm_links: 24 + 34 * Math.sin(t * 5),
        unterarm_rechts: 24 + 34 * Math.sin(t * 5),
      }))}
    />
    <P n="ufokind" blick="hinten" x={350} y={1040} basis={470} pose={GESTE.winken('rechts')} />
  </Kornfeld>
);
const Parkplatz = () => (
  <Blick x={960} y={640} hoehe={860}>
    <Kornfeld buehne={false}>
      <Liegt
        was={[
          ['ente', 700, 925],
          ['gummihuhn', 1730, 975, -6],
        ]}
      />
      <R.Ufo x={1330} y={850} mass={0.86} offen vorzelt />
      <R.Klappstuhl x={1010} y={940} mass={0.9} />
      <R.Klappstuhl x={1150} y={950} mass={0.9} farbe="#8300E9" />
      <P
        n="bauer"
        blick="rechts"
        x={420}
        y={1050}
        basis={600}
        pose={seite({ kopf: 1, oberarm_fern: 36, unterarm_fern: 96 }, { ...NEUGIER, auf: 0.25 })}
      />
      <P
        n="ufomutter"
        blick="links"
        x={960}
        y={1055}
        basis={600}
        pose={seite({ kopf: -2, oberarm_fern: 52, unterarm_fern: 24 }, { ...FREUDE, auf: 0.35 })}
      />
      <P
        n="ufovater"
        x={1260}
        y={1060}
        basis={600}
        pose={tut(GESTE.gruss('links'), FREUDE, -0.8)}
      />
      <P n="ufokind" x={1530} y={1060} basis={600} pose={tut(GESTE.frei, NEUGIER, -0.9, -4)} />
    </Kornfeld>
  </Blick>
);
/** Gegenschuss der Einladung: von der Bühne aus gesehen steht die Familie vor ihrem Ufo */
const GEGENSCHUSS = [1.53, 2.72];
const Eingeladen = () => (
  <Kornfeld buehne={false}>
    <R.Ufo x={1180} y={850} mass={0.86} vorzelt />
    <R.Klappstuhl x={690} y={950} mass={0.9} />
    <P
      n="ufomutter"
      x={840}
      y={1060}
      basis={600}
      pose={tut(GESTE.huefte('rechts'), { ...STAUNEN, auf: 0.15 }, 0.7, 4)}
    />
    <P
      n="ufovater"
      x={1110}
      y={1062}
      basis={600}
      pose={von(tut(GESTE.klatschen, FREUDE, -0.5, -3), (z) =>
        tut(z < 1.95 ? GESTE.frei : GESTE.klatschen, z < 1.95 ? STAUNEN : FREUDE, -0.5, -3),
      )}
    />
    <P n="ufokind" x={1370} y={1062} basis={600} pose={tut(GESTE.jubel, FREUDE, -0.3, 4)} />
  </Kornfeld>
);
const Einladung = () => {
  const { film, t } = useLauf();
  if (film && t >= GEGENSCHUSS[0] && t < GEGENSCHUSS[1]) return <Eingeladen />;
  const los = film && t >= GEGENSCHUSS[1];
  return (
    <Blick x={1130} y={760} hoehe={640}>
      <BuehneImKorn ohne="saengerin">
        <F
          n="saengerin"
          licht="buehne_tag"
          blick="rechts"
          x={850}
          y={778}
          basis={305}
          pose={seite(
            { kopf: 5, oberarm_fern: 62, unterarm_fern: 16 },
            { braue: 0.6, winkel: 1, auf: 0.35 },
          )}
        />
        <Publikum />
        <Klappstuhl x={1560} y={1062} mass={0.72} />
        {[
          ['ufokind', 1080, 1040, GESTE.jubel, GESTE.frei],
          ['ufomutter', 1235, 1062, GESTE.hoch('links'), GESTE.huefte('rechts')],
          ['ufovater', 1420, 1066, GESTE.jubel, GESTE.frei],
        ].map(([n, x, y, danach, zuerst]) => (
          <Tanz
            key={n}
            n={n}
            blick="hinten"
            licht="buehne_tag"
            x={x}
            y={y}
            basis={440}
            pose={los ? danach : zuerst}
          />
        ))}
      </BuehneImKorn>
    </Blick>
  );
};

/* ---------- 6. Konzert ---------- */

const AufDemHuegel = () => (
  <Huegel>
    <Liegt
      hell={0.7}
      was={[
        ['fischgraete', 230, 900, -12],
        ['klopapier', 680, 960],
      ]}
    />
    <R.Ufo x={1010} y={860} mass={0.24} />
    <R.Reifen
      breit="gelangweilt_vorn"
      klein="meckert_vorn"
      kleinDreh={18}
      dreh={von(8, (t) => 8 * Math.sin(t * 2.2))}
      x={500}
      y={506}
      mass={1.1}
      dabei={<R.Huhn x={-70} y={-118} mass={0.9} flug={false} />}
    />
  </Huegel>
);
const Kante = () => (
  <Blick x={960} y={530} hoehe={980}>
    <Huegel>
      <Ort x={940} y={960}>
        <R.Reifen
          breit="selbstzufrieden_vorn"
          klein="laut_a"
          x={von(0, (t, l) => 14 * Math.sin(t * 3) + zug(t, l.dauer - 0.8, l.dauer, 0, 330))}
          y={0}
          mass={2.1}
          dreh={von(6, (t, l) => 7 * Math.sin(t * 3) + zug(t, l.dauer - 0.8, l.dauer, 0, 60))}
          kleinDreh={14}
        />
      </Ort>
      <Flaeche>
        <path
          d="M-20 940Q500 900 1050 946Q1240 970 1420 1110H-20Z"
          fill="#3d4326"
          stroke={L}
          strokeWidth={6}
        />
      </Flaeche>
      <Grasrand y={1095} hoch={1.1} bis={1240} />
    </Huegel>
  </Blick>
);
const Donnert = () => (
  <Blick x={1000} y={610} hoehe={860}>
    <Kornfeld buehne={false}>
      <BuehneHinten x={1440} y={840} mass={1.02} />
      <Fahrtwind x={von(420, (t) => -260 + 330 * t)} y={990} mass={1.5} />
      <Staub x={von(560, (t) => -120 + 330 * t)} y={1010} mass={1.8} />
      <R.Reifen
        breit="gaehnt_vorn"
        klein="laut_o"
        {...strecke(620, 24, 1.75, -60, 330)}
        kleinDreh={-8}
        y={1010}
        mass={1.75}
      />
    </Kornfeld>
  </Blick>
);
const TuerAuf = () => (
  <Kornfeld buehne={false}>
    <BuehneHinten x={1830} y={850} mass={0.86} />
    <R.Ufo x={1080} y={930} mass={1.36} offen={von(true, (t) => t > 1.3 && t < 4.6)} />
    <Fahrtwind
      da={(t) => t > 2.7 && t < 4}
      x={von(800, (t) => zug(t, 2.5, 4.05, -400, 930))}
      y={975}
      mass={0.95}
    />
    <R.Reifen
      breit="ratlos_vorn"
      klein="ertappt_vorn"
      da={(t) => t < 4.15}
      dreh={von(12, (t) => rollwinkel(gerade(t, 2.4, 4.05, -1300, 0), 0.86))}
      x={von(935, (t) => gerade(t, 2.4, 4.05, -200, 1080))}
      y={von(975, (t) => zug(t, 3.8, 4.1, 975, 930))}
      mass={von(0.86, (t) => zug(t, 3.8, 4.12, 0.86, 0.5))}
    />
    <P
      n="ufomutter"
      blick="rechts"
      x={von(1400, (t) => zug(t, 1.9, 2.7, 1235, 1400))}
      y={1050}
      basis={500}
      pose={seite(
        { kopf: -3, oberarm_nah: 14, unterarm_nah: 18, hand_form_nah: 'faust' },
        { lid: 0.3, winkel: 0.7, braue: 0.2 },
      )}
    />
    <R.Kuehlbox
      da={(t) => t > 1.9}
      x={von(1455, (t) => zug(t, 1.9, 2.7, 1290, 1455))}
      y={1010}
      mass={0.85}
    />
  </Kornfeld>
);
const ImKofferraum = () => (
  <Blick x={960} y={760} hoehe={660}>
    <BuehneImKorn>
      <Publikum />
      <Tanz
        n="ufokind"
        blick="rechts"
        licht="buehne_tag"
        x={800}
        y={1075}
        basis={560}
        pose={seite({ kopf: -8, oberarm_fern: 118, unterarm_fern: 20 }, { ...STAUNEN, auf: 0.4 })}
      />
      <F
        n="ufomutter"
        blick="links"
        licht="buehne_tag"
        x={1100}
        y={1080}
        basis={560}
        pose={seite({ kopf: 6 }, { ...NEUGIER, lid: 0.2 })}
      />
      <R.Kuehlbox x={1240} y={1075} mass={1.15} />
    </BuehneImKorn>
  </Blick>
);

/** Die Sonderkommission hat etwas sichergestellt: „Der Täter fährt Einrad.“ Stumm quer durch das Publikum */
const SCHRITT = 190;
const Beweisstueck = () => (
  <BuehneImKorn>
    <Publikum ohne={['kommissarin', 'kommissar']} />
    <P
      n="kommissarin"
      licht="buehne_tag"
      blick="rechts"
      x={von(620, (t) => 420 + SCHRITT * t)}
      y={1062}
      basis={560}
      pose={von({ ...gehen(0.3), gesicht: { ...NEUGIER, lid: 0.2 } }, (t) => ({
        ...gehen((t * 0.9) % 1),
        gesicht: { ...NEUGIER, lid: 0.2 },
      }))}
    />
    <R.Einrad
      x={von(1055, (t) => 855 + SCHRITT * t)}
      y={1072}
      mass={1.08}
      dreh={von(4, (t) => 4 + 2 * Math.sin(t * 6))}
      rad={von(20, (t) => ((SCHRITT * t) / 76) * 57.3)}
    />
    <P
      n="kommissar"
      licht="buehne_tag"
      blick="rechts"
      x={von(940, (t) => 740 + SCHRITT * t)}
      y={1066}
      basis={560}
      pose={von(
        { ...gehen(0.8), oberarm_fern: 52, unterarm_fern: 18, gesicht: { ...FREUDE, auf: 0 } },
        (t) => ({
          ...gehen((t * 0.9 + 0.5) % 1),
          oberarm_fern: 52,
          unterarm_fern: 18,
          gesicht: { ...FREUDE, auf: 0 },
        }),
      )}
    />
  </BuehneImKorn>
);

/* ---------- 7. Rückgabe ---------- */

const Rueckgabe = () => (
  <Kornfeld buehne={false}>
    <Liegt
      was={[
        ['tampon', 1000, 1035, -10],
        ['kassette', 1740, 985, 9],
      ]}
    />
    <R.Ufo x={1240} y={850} mass={0.84} offen>
      <Ort mass={1}>
        <P
          n="ufokind"
          x={0}
          y={-2}
          basis={330}
          pose={von(tut(GESTE.winken('links'), { ...FREUDE, auf: 0.6 }, -0.4), (t) => ({
            ...tut(GESTE.winken('links'), FREUDE, -0.4),
            unterarm_links: 66 + 22 * Math.sin(t * 7),
          }))}
        />
      </Ort>
    </R.Ufo>
    <R.Reifen x={330} y={985} mass={0.95} dreh={-9} />
    <R.Paket zettel x={600} y={1010} mass={1.05} />
  </Kornfeld>
);
const Verweigert = () => (
  <Blick x={690} y={850} hoehe={400}>
    <Kornfeld buehne={false}>
      <R.Reifen x={390} y={975} mass={1.05} dreh={-9} />
      <R.Paket
        zettel
        x={640}
        y={1000}
        mass={1.15}
        dreh={von(0, (t, l) => (l.spricht('breit') ? Math.sin(t * 19) * 1.3 : 0))}
      />
    </Kornfeld>
  </Blick>
);

/* ---------- Schluss ---------- */

const Traktor = lebt(Element);
const NichtAmReifen = () => (
  <Blick x={960} y={620} hoehe={860}>
    <Kornfeld buehne={false}>
      <Liegt
        was={[
          ['code-zettel', 610, 955, 10],
          ['ente', 1660, 1010],
        ]}
      />
      {/* Der Bauer sitzt hinter der Motorhaube, zu Oma gedreht */}
      <P
        n="bauer"
        x={von(1003, (t) => 943 + 17 * t)}
        y={920}
        basis={620}
        pose={tut(GESTE.gruss('links'), FREUDE, -0.9, -4)}
      />
      <Traktor
        name="traktor"
        zeit="tag"
        x={von(1130, (t) => 1070 + 17 * t)}
        y={1000}
        mass={2.35}
        spiegeln
      />
      <P
        n="oma"
        blick="rechts"
        x={440}
        y={1050}
        basis={560}
        pose={seite(
          { kopf: -4, oberarm_fern: 58, unterarm_fern: 30, hand_form_fern: 'zeigen' },
          { ...STAUNEN, auf: 0.35 },
        )}
      />
    </Kornfeld>
  </Blick>
);
/** Der Trecker zieht das Paket an einer Schnur hinter sich her: x ist die Stelle des Treckers */
const holpern = (t) => Math.abs(Math.sin(t * 5.3)) * 9;
const Zugschnur = lebt(function Zugschnur({ x, bis, y }) {
  const d = `M${x} ${y}Q${(x + bis) / 2} ${y + 34} ${bis} 912`;
  return (
    <svg
      width={1}
      height={1}
      style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
    >
      <path d={d} fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#d9c391" strokeWidth={10} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#8d7444" strokeWidth={10} strokeDasharray="3 13" />
    </svg>
  );
});
const Gespann = ({ x }) => (
  <>
    <P
      n="bauer"
      x={von(x.bild - 108, (t, l) => x.film(t, l) - 108)}
      y={940}
      basis={530}
      pose={tut(GESTE.gruss('links'), FREUDE, 0.9, 4)}
    />
    <Traktor name="traktor" zeit="tag" x={x} y={1000} mass={2} spiegeln />
  </>
);
const ImSchlepp = () => {
  const zieht = (t) => 1400 + 14 * t;
  return (
    <Kornfeld buehne={false}>
      <Zugschnur
        x={von(800, (t) => 800 + 14 * t)}
        y={von(905, (t) => 905 - holpern(t))}
        bis={von(1400, zieht)}
      />
      <Gespann x={von(1400, zieht)} />
      <Staub x={von(360, (t) => 340 + 14 * t)} y={1015} mass={0.9} />
      <R.Paket
        zettel
        x={von(520, (t) => 520 + 14 * t)}
        y={von(1015, (t) => 1015 - holpern(t))}
        dreh={von(
          -2,
          (t, l) => Math.sin(t * 5.3) * 1.6 + (l.spricht('klein') ? Math.sin(t * 37) * 1.4 : 0),
        )}
        mass={1.05}
      />
    </Kornfeld>
  );
};
/** Zeiten in „Geplatzt“: Paket platzt, der Kleine schwillt an und verpufft, der Breite folgt */
const PLATZT = 0.35;
const WUT = [2.7, 3.7];
const PLOPP = 5;
const wurf = (t, a, b, y0, y1) => {
  const u = gerade(t, PLATZT, PLATZT + 0.55, 0, 1);
  return { x: a + (b - a) * u, y: y0 + (y1 - y0) * u - 420 * u * (1 - u) };
};
const Geplatzt = () => {
  const klein = (t) => wurf(t, 480, 330, 860, 1040);
  const breit = (t) => wurf(t, 560, 1010, 860, 1050);
  return (
    <Kornfeld buehne={false}>
      <Gespann x={von(1640, (t) => 1440 + 14 * t + 55 * Math.max(0, t - PLATZT))} />
      <R.Paket
        zettel
        leer={von(true, (t) => t > PLATZT)}
        x={560}
        y={985}
        dreh={von(3, (t) => (t < PLATZT ? Math.sin(t * 60) * 3 : 3))}
        mass={von(0.95, (t) => (t < PLATZT ? 0.95 + 0.25 * t : 0.95))}
      />
      <Staub da={(t) => t > PLATZT && t < 1.1} x={560} y={1010} mass={1.5} />
      <Breit
        da={(t) => t > PLATZT && t < PLOPP}
        bild={von('selbstzufrieden_halb_links', (t) =>
          t < WUT[1]
            ? 'selbstzufrieden_halb_links'
            : t < PLOPP - 0.5
              ? 'ratlos_halb_links'
              : 'ertappt_vorn',
        )}
        x={von(1010, (t) => breit(t).x)}
        y={von(1050, (t) => breit(t).y)}
        mass={von(0.72, (t) => 0.72 + 0.09 * gerade(t, PLOPP - 0.25, PLOPP, 0, 1))}
        quetsch={von(
          1,
          (t) => 1 - 0.12 * Math.max(0, Math.sin((t - 0.9) * 9)) * (t > 0.9 && t < 1.25),
        )}
      />
      <Klein
        da={(t) => t > PLATZT && t < WUT[1]}
        bild={von('meckert_halb_rechts', (t) =>
          t < 0.9 ? 'laut_a' : t < WUT[0] ? 'meckert_halb_rechts' : 'laut_e',
        )}
        x={von(330, (t) => klein(t).x + (t > WUT[0] ? Math.sin(t * 61) * 5 : 0))}
        y={von(
          1040,
          (t) => klein(t).y - (t > 1 && t < WUT[0] ? Math.abs(Math.sin(t * 9)) * 26 : 0),
        )}
        mass={von(0.78, (t) => zug(t, WUT[0], WUT[1], 0.78, 1.25))}
      />
      <Verpufft
        da={(t) => t >= WUT[1]}
        x={330}
        y={1040}
        mass={1.15}
        alter={von(-1, (t) => t - WUT[1])}
        richtung={[-240, -260]}
      />
      <Verpufft
        da={(t) => t >= PLOPP}
        x={1010}
        y={1050}
        mass={1.25}
        alter={von(-1, (t) => t - PLOPP)}
        richtung={[260, -240]}
        farben={FLUSEN_BREIT}
      />
    </Kornfeld>
  );
};
const Schluss = () => (
  <FeldOben
    zweiter={
      <>
        <KleinerKreis />
        <TreckerOben
          rad
          x={von(1500, (t) => 1500 + 150 * Math.sin(t * 0.8))}
          y={von(100, (t) => 250 - 150 * Math.cos(t * 0.8))}
          dreh={von(0, (t) => (t * 0.8 * 180) / Math.PI)}
          mass={0.95}
        />
      </>
    }
  />
);

/**
 * Flug vom zweiten Kreis hinüber zur Bühne und hinunter ins Schlussbild, ohne Schnitt. Erst liegt das Feld flach vor der Kamera,
 * dabei wird es Nacht. Dann kippt der Boden nach hinten weg (rotateX), und die Bühne richtet sich auf dem Feld auf.
 * film.jsx setzt das Bild ohne Kamera. Am Ende steht die Bühne genau dort, wo Terminbild sie zeigt.
 */
const FerneBuehne = () => (
  <Umgebung name="buehne_nacht" bewegt ohne="buehne-hinten licht buehne-vorn" />
);
const BuehneFrei = ({ schrift }) => (
  <Umgebung
    name="buehne_nacht"
    bewegt
    band
    ohne={`himmel gestirn milane wolken huegel-fern wald acker feld${schrift ? '' : ' wortmarke'}`}
  />
);
const RUEBER = [0, 1.7];
const RUNTER = [1.35, 3.1];
/** Das Publikum kommt deckend von unten ins Bild, die Reihen an der Bühne zuerst */
const PUBLIKUM = [2.6, 3.3];
const ANKUNFT = [3.32, 3.5];
/** Das Schlussbild beginnt bei 0: So viele Sekunden später gestartet, hüpft die Menge über den Schnitt im Takt weiter */
const TAKTVERSATZ = 0.1;
const Flug = () => {
  const { t } = useLauf();
  const { width, height, fps } = useVideoConfig();
  const hoch = useFormat() === 'hoch';
  const { x, y, mass } = LAGE[hoch ? 'hoch' : 'quer'].buehne;
  const [ziel_x, ziel_y] = [x + 960 * mass, y + 905 * mass];
  const weich = (a, b, ab, bis) => zug(t, ab, bis, a, b);
  const kipp = weich(0, 1, ...RUNTER);
  const winkel = 86 * kipp;
  // Von oben sieht man das Dach; je flacher der Blick, desto schmaler wird es über der Bühnenfront
  const dach = Math.max(0, 1 - kipp / 0.3);
  // Maßstab des Felds: am Ende ist die Bühne von oben so breit wie die aufgerichtete
  const start = height / (hoch ? 1080 : 1000);
  const gross = start * ((4.1 * mass) / start) ** weich(0, 1, 0.5, RUNTER[1]);
  // Punkt des Felds unter dem Fußpunkt der Bühne
  const fx = weich(hoch ? 1230 : 1180, 960, ...RUEBER);
  const fy = weich(hoch ? 540 : 520, 626, ...RUEBER);
  const px = weich(width / 2, ziel_x, ...RUEBER);
  const py = weich(height / 2, ziel_y, ...RUNTER);
  const boden = (inhalt, sicht) => (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        opacity: sicht,
        transformOrigin: '0 0',
        transform: `translate(${px}px, ${py}px) rotateX(${winkel}deg) scale(${gross}) rotate(${6 * kipp}deg) translate(${-fx}px, ${-fy}px)`,
      }}
    >
      {inhalt}
    </div>
  );
  const nacht = gerade(t, 0.2, 1.3, 0, 1);
  const zweiter = (zeit) => (
    <>
      <KleinerKreis zeit={zeit} />
      <TreckerOben
        rad
        zeit={zeit}
        x={1500 + 150 * Math.sin(3.6 + t * 0.8)}
        y={250 - 150 * Math.cos(3.6 + t * 0.8)}
        dreh={((3.6 + t * 0.8) * 180) / Math.PI}
        mass={0.95}
      />
    </>
  );
  const buehne = (kinder) => (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        transformOrigin: '0 0',
        transform: `translate(${x}px, ${y}px) scale(${mass})`,
      }}
    >
      {kinder}
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#16291f' }}>
      {/* Himmel und Hügel kommen von oben ins Bild, sobald die Kamera sich senkt */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#0b1113',
          transform: `translateY(${-height * 1.02 * (1 - weich(0, 1, RUNTER[0] + 0.35, RUNTER[1]))}px)`,
        }}
      >
        {buehne(<FerneBuehne />)}
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1500,
          perspectiveOrigin: `50% ${hoch ? 60 : 50}%`,
        }}
      >
        {nacht < 1 && boden(<FeldOben zweiter={zweiter('tag')} />, 1)}
        {nacht > 0 &&
          boden(<FeldOben zeit="nacht" dach={dach} zweiter={zweiter('nacht')} />, nacht)}
        {kipp > 0.02 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1920,
              height: 1080,
              transformOrigin: '0 0',
              transform: `translate(${px}px, ${py}px) rotateX(${winkel - 86}deg) scale(${gross / 4.1}) translate(-960px, -905px)`,
            }}
          >
            <BuehneFrei schrift={t < ANKUNFT[1]} />
          </div>
        )}
      </div>
      {t > PUBLIKUM[0] && (
        <Sequence from={Math.round(TAKTVERSATZ * fps)} layout="none">
          {buehne(
            (hoch ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5]).map((r) => (
              <div
                key={r}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: `translateY(${zug(t, PUBLIKUM[0] + r * 0.03, PUBLIKUM[1] - 0.21 + r * 0.03, hoch ? 520 : 340, 0)}px)`,
                }}
              >
                <Menge reihen={[r]} />
              </div>
            )),
          )}
        </Sequence>
      )}
      {/* Zuletzt das Schlussbild selbst, deckungsgleich, damit der Übergang ohne Sprung läuft */}
      {t > ANKUNFT[0] && (
        <div style={{ position: 'absolute', inset: 0, opacity: gerade(t, ...ANKUNFT, 0, 1) }}>
          <Sequence from={Math.round(TAKTVERSATZ * fps)} layout="none">
            <Terminbild ab={99} />
          </Sequence>
        </div>
      )}
    </div>
  );
};
/** Standbild des gemeinsamen Schlussbilds, im Film setzt film.jsx es ohne Kamera */
const Termin = () => <Terminbild ab={-6} />;

/* ---------- Reihenfolge ---------- */

export const SZENEN = [
  {
    titel: '1. Der Diebstahl',
    bilder: [
      [
        Feldrand,
        'Nacht. Ein Plakat: Heute Abend ist Festival auf der Festwiese. Der Trecker hat die Bühne schon am Haken, die Muffs schleichen heran.',
      ],
      [Schraube, 'Eine Schraubenmutter dreht sich, fällt, liegt im Gras.'],
      [Abmachung, 'De breide Muff sollte den Reifen nur festhalten. Er sinkt hinein.'],
      [RolltLos, 'Der Reifen rollt los, mit ihm darin.'],
    ],
  },
  {
    titel: '2. Im Kreis',
    bilder: [
      [Rechnet, 'Der Bauer will die Bühne zur Festwiese bringen und zählt die Räder.'],
      [
        Runden,
        'Mit drei Rädern fährt der Trecker nur im Kreis, die Bühne hinter sich, immer tiefer ins Korn.',
      ],
      [
        Solo,
        'Am Feldrand sieht das Crew-Kid zu, neben ihm eine Kuh. Das Gespann kommt schon wieder vorbei.',
      ],
      [VonOben, 'Morgen. Der Tank ist leer, die Bühne steht mitten im Kornkreis.'],
      [Gestrandet, 'Oma kennt den Weg. Das hilft jetzt auch nicht mehr.'],
      [Keiner, 'De biese Muff hört das im Korn und freut sich. Dann nimmt ihn der Reifen mit.'],
    ],
  },
  {
    titel: '3. Die Jagd durchs Dorf',
    bilder: [
      [Waesche, 'Der Reifen reißt Omas Wäscheleine mit.'],
      [Huhnraub, 'Dann das Huhn. Es legt bei jeder Umdrehung ein Ei.'],
      [Zaun, 'Dann den Gartenzaun. Alle laufen ihren Sachen nach.'],
      [
        EineSpur,
        'Einblendung: Sonderkommission Hillesheim. Sie untersucht die Reifenspur. Hinter ihr rennt das Dorf vorbei, das Huhn hinterlässt Eier.',
      ],
      [ImReifen, 'Im Reifen: Die Welt dreht sich, das Dorf kommt näher.'],
    ],
  },
  {
    titel: '4. Gefunden',
    bilder: [
      [
        Pit,
        'Abend. Die Jagd endet im Kornkreis. Das Dorf rennt dem Reifen im Kreis nach, die Band spielt dazu.',
      ],
      [Gefunden, 'Das ganze Dorf steht vor der Bühne.'],
      [Schuld, 'Am Rand im Korn wird die Schuldfrage geklärt.'],
    ],
  },
  {
    titel: '5. Das Ufo',
    bilder: [
      [
        Schild,
        'Von oben sieht der Kornkreis aus wie ein Schild. Genau das denkt auch die Familie im Ufo.',
      ],
      [Einparken, 'Das Ufo parkt rückwärts ein, sehr vorsichtig. Vater und Kind weisen ein.'],
      [
        Parkplatz,
        'Klappstühle, Markise, Socken in Sandalen. Hinten am Ufo: gelbes Kennzeichen und Fahrradträger.',
      ],
      [Einladung, 'Die Sängerin dreht sich zur Familie.'],
    ],
  },
  {
    titel: '6. Der letzte Angriff',
    bilder: [
      [AufDemHuegel, 'Unten spielt die Band. Oben kippelt der Reifen an der Kante.'],
      [Kante, 'De biese Muff schaukelt.'],
      [Donnert, 'Reifen, Schlagzeug, Reifen, Bühnenrückwand. Die Musik drängt und bricht ab.'],
      [
        TuerAuf,
        'Die Ufo-Mutter braucht die Kühlbox und macht die Tür auf. Der Reifen rollt hinein. Plopp.',
      ],
      [ImKofferraum, 'Tür zu, die Band spielt sofort weiter.'],
      [
        Beweisstueck,
        'Die Sonderkommission führt stolz ein sichergestelltes Einrad durch die Menge. Die Täter liegen im Kofferraum.',
      ],
    ],
  },
  {
    titel: '7. Annahme verweigert',
    bilder: [
      [Rueckgabe, 'Nächster Morgen. Das Ufo gibt etwas zurück.'],
      [Verweigert, 'Zwei Gesichter im Riss.'],
      [NichtAmReifen, 'Alle vier Räder sind dran. Der Trecker fährt trotzdem im Kreis.'],
      [ImSchlepp, 'Hinten am Trecker hängt das Paket und muss mit in den Kreis.'],
      [
        Geplatzt,
        'Das Paket platzt. De biese Muff schwillt an vor Wut und verpufft, de breide Muff hinterher.',
      ],
      [Schluss, 'Der nächste Kreis.'],
      [
        Flug,
        'Von oben hinüber zum Festival, es wird Nacht. Dann kippt die Kamera und fliegt hinunter ins Schlussbild.',
      ],
      [Termin, 'Der Termin: Bühne, Band und Publikum, davor Logo, Datum und Ort.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([Bild]) => Bild));
/** Dieselben Bilder nach Namen, für den Film */
export const NACH_NAME = {
  Feldrand,
  Schraube,
  Abmachung,
  RolltLos,
  Rechnet,
  Runden,
  Solo,
  VonOben,
  Gestrandet,
  Keiner,
  Waesche,
  Huhnraub,
  Zaun,
  EineSpur,
  ImReifen,
  Pit,
  Gefunden,
  Schuld,
  Schild,
  Einparken,
  Parkplatz,
  Einladung,
  AufDemHuegel,
  Kante,
  Donnert,
  TuerAuf,
  ImKofferraum,
  Beweisstueck,
  Rueckgabe,
  Verweigert,
  NichtAmReifen,
  ImSchlepp,
  Geplatzt,
  Schluss,
  Flug,
  Termin,
};
