import { useVideoConfig } from 'remotion';
import { gehen } from '../../../shared/brand/figuren/rigs/steuerung.js';
import { nickenFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { FLUSEN_BREIT, Muff, Zerstieben } from '../Muff.jsx';
import { huschen, kriechen } from '../muffgang.js';
import { LAGE, Terminbild } from '../Terminbild.jsx';
import { useFormat } from '../format.js';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort as FesterOrt } from '../danke-fuers-holz/helfer.jsx';
import { Buehne, BuehneFern, Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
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

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
const lebendig = (teile) =>
  Object.fromEntries(Object.entries(teile).map(([name, Bauteil]) => [name, lebt(Bauteil)]));
const { BuehneHinten, FeldOben, Huegel, KleinerKreis, Kornfeld, Kornrand, TreckerOben } =
  lebendig(K);
const { Fahrtwind, Laut, Staub } = lebendig(M);
const Ort = lebt(FesterOrt);
const { Klappstuhl } = lebendig({ Klappstuhl: Requisiten.Klappstuhl });
const Verpufft = lebt(Zerstieben);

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
    <BuehneFern x={1310} y={880} mass={0.5} zeit="nacht" band={false} />
    <R.Trecker ohneRad={false} zeit="nacht" x={590} y={890} mass={1.5} />
    <Klein
      tag={false}
      bild="ertappt_halb_rechts"
      x={von(820, (t) => 560 + huschen(t, 0.4).x)}
      y={930}
      mass={0.4}
      quetsch={von(1, (t) => huschen(t, 0.4).quetsch)}
    />
    <Breit
      tag={false}
      bild="ratlos_halb_links"
      x={von(1010, (t) => 1090 - kriechen(t, 0.42).x)}
      y={950}
      mass={0.42}
      quetsch={von(1, (t) => kriechen(t, 0.42).quetsch)}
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
/** Anteil der gefahrenen Runde */
const runde = von(0.72, (t, l) => gerade(t, 0, l.dauer, 0.03, 0.97));
const Lichttrecker = lebt(({ u }) => {
  const w = u * Math.PI * 2 - Math.PI / 2;
  return (
    <g
      transform={`translate(${960 + 310 * Math.cos(w)} ${540 + 310 * Math.sin(w)}) rotate(${(w * 180) / Math.PI + 90})`}
    >
      <path d="M70 0L330 -78L330 78Z" fill="#d9b04c" stroke={L} strokeWidth={4} />
      <path d="M78 0L300 -42L300 42Z" fill="#f4dc8e" />
      <TreckerOben zeit="nacht" mass={1.25} />
    </g>
  );
});
const Runden = () => <FeldOben zeit="nacht" kreis={runde} zweiter={<Lichttrecker u={runde} />} />;

/* ---------- 3. Kornkreis ---------- */

const Halm = () => (
  <Blick x={960} y={620} hoehe={820}>
    <Kornfeld buehne={false}>
      <P
        n="bauer"
        blick="rechts"
        x={760}
        y={1120}
        basis={860}
        pose={seite(
          { kopf: 9, oberarm_nah: 70, unterarm_nah: 22, hand_form_nah: 'zeigen' },
          { braue: 0.2, lid: 0.2, winkel: 0.7, blick_y: 0.5 },
        )}
      />
      <Kornrand von={985} bis={1720} y={1090} hoehe={390} dichte={66} name="c" />
    </Kornfeld>
  </Blick>
);
const VonOben = () => (
  <FeldOben
    zweiter={
      <TreckerOben
        x={von(452, (t) => 500 - 16 * t)}
        y={von(300, (t) => 390 - 30 * t)}
        dreh={-118}
        mass={1.1}
      />
    }
  />
);

/* ---------- 4. Ermittlung ---------- */

const LupeNah = () => (
  <Wiesenblick>
    <R.Spur von={[1700, 640, 60]} bis={[1500, 1080, 250]} />
    <R.Lupe
      x={von(760, (t) => 760 + 60 * Math.sin(t * 1.9))}
      y={von(530, (t) => 530 + 26 * Math.sin(t * 2.7))}
      mass={2}
    >
      <R.Lupenauge haut="#C98A6A" iris="#2F6F73" />
    </R.Lupe>
  </Wiesenblick>
);
const EineSpur = () => (
  <Wiesenblick>
    <Rollt {...strecke(1060, 35, 0.72, -120, 400)} y={720} mass={0.72} leine />
    <P n="oma" blick="rechts" x={250} y={800} basis={350} pose={seite({ kopf: -2 }, NEUGIER)} />
    <P n="bauer" blick="rechts" x={390} y={810} basis={350} pose={seite({ kopf: -3 }, FREUDE)} />
    <R.Spur von={[1500, 800, 46]} bis={[1010, 1090, 150]} />
    <P
      n="kommissarin"
      blick="rechts"
      x={760}
      y={1050}
      basis={620}
      pose={seite(
        { ...KNIET, kopf: 10, oberarm_fern: 62, unterarm_fern: 14, hand_form_fern: 'zeigen' },
        { ...NEUGIER, blick_y: 0.8 },
      )}
    />
    <P
      n="kommissar"
      blick="links"
      x={1390}
      y={1060}
      basis={620}
      pose={seite(
        { ...KNIET, kopf: 10, oberarm_fern: 48, unterarm_fern: 40 },
        { ...STAUNEN, blick_y: 0.8 },
      )}
    />
  </Wiesenblick>
);
const Befragung = () => (
  <Blick x={960} y={590} hoehe={800}>
    <Wiesenblick>
      <Rollt {...strecke(1000, 120, 0.7, 240, 130)} y={650} mass={0.7} leine huhn />
      <P
        n="kommissarin"
        blick="rechts"
        x={540}
        y={1080}
        basis={780}
        pose={seite(
          { kopf: 2, oberarm_fern: 40, unterarm_fern: 96, hand_form_fern: 'faust' },
          { ...NEUGIER, auf: 0.3 },
        )}
      />
      <P
        n="oma"
        blick="links"
        x={1390}
        y={1080}
        basis={780}
        pose={seite(
          { kopf: -2, oberarm_fern: 68, unterarm_fern: 40, hand_form_fern: 'zeigen' },
          { braue: 0.2, lid: 0.25, winkel: 0.5, auf: 0.25 },
        )}
      />
    </Wiesenblick>
  </Blick>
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
            ['kommissarin', 700, 'rechts'],
            ['kommissar', 600, 'rechts'],
            ['buergermeister', 480, 'rechts'],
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
      <Klein bild="laut_a" x={760} y={90} mass={1.05} dreh={174} />
    </>
  );
};
const Dorfstrasse = () => (
  <Strasse>
    <Rollt {...strecke(1010, 345, 1.15, -250, 330)} y={900} mass={1.15} leine huhn latten />
    <P
      n="crew-1"
      blick="links"
      x={1560}
      y={840}
      basis={400}
      pose={seite(
        { kopf: 3, oberarm_fern: 82, unterarm_fern: 6, hand_form_fern: 'zeigen' },
        { ...FREUDE, auf: 0.6 },
      )}
    />
    <P n="crew-4" blick="links" x={1720} y={850} basis={400} pose={seite({ kopf: -2 }, STAUNEN)} />
    <P
      n="buerger-3"
      blick="rechts"
      x={130}
      y={860}
      basis={420}
      pose={seite({ kopf: 2, oberarm_fern: 60, unterarm_fern: 40 }, { ...NEUGIER, auf: 0.3 })}
    />
    <P
      n="kommissarin"
      blick="links"
      x={520}
      y={1075}
      basis={560}
      pose={seite(
        { kopf: 2, oberarm_fern: 72, unterarm_fern: 70, hand_form_fern: 'faust' },
        { ...MIES, auf: 0.25 },
      )}
    />
    <P
      n="kommissar"
      blick="rechts"
      x={1330}
      y={1080}
      basis={560}
      pose={seite(
        { ...KNIET, kopf: 10, oberarm_fern: 40, unterarm_fern: 30 },
        { ...NEUGIER, blick_y: 0.8 },
      )}
    />
    <R.Zollstock x={1530} y={1040} mass={1.1} />
  </Strasse>
);

/* ---------- 5. Ankunft ---------- */

const DORF = [
  ['buergermeister', 180, 880],
  ['handwerkerin', 330, 860],
  ['kind-2', 460, 885],
  ['baecker', 590, 862],
  ['feuerwehrfrau', 1330, 862],
  ['crew-1', 1460, 885],
  ['wirtin', 1600, 862],
  ['buerger-2', 1750, 880],
];
const AmZiel = () => (
  <Kornfeld>
    {DORF.map(([n, x, y], i) => (
      <P
        key={n}
        n={n}
        x={x}
        y={y}
        basis={380}
        blick="hinten"
        pose={[GESTE.frei, GESTE.huefte('rechts'), GESTE.winken('links'), GESTE.arme_zu][i % 4]}
      />
    ))}
    <R.Spur von={[960, 720, 20]} bis={[960, 1090, 130]} />
    <P n="kommissarin" x={790} y={1060} basis={560} pose={tut(GESTE.frei, STAUNEN, -0.8, -5)} />
    <P
      n="kommissar"
      x={1140}
      y={1065}
      basis={560}
      pose={tut(HAELT_BRETT, STAUNEN, 0.8, 5)}
      haelt={BRETT(1.1)}
    />
  </Kornfeld>
);
const Einparken = () => (
  <Kornfeld buehne={false}>
    <BuehneFern x={420} y={740} mass={0.34} />
    <R.Ufo
      x={von(1130, (t) => 1130 + 26 * Math.sin(t * 2.1) * gerade(t, 0, 4.6, 1, 0))}
      y={von(930, (t) => zug(t, 0, 2.4, 330, 720) + zug(t, 2.9, 4.8, 0, 210))}
      mass={1.02}
      licht={von(true, (t) => t < 5.1)}
    />
    <Laut da={(t) => t < 5.1 && (t - 0.4) % 1.24 < 0.4} text="Piep" x={1560} y={300} groesse={74} />
    <Laut
      da={(t) => t < 5.1 && (t + 0.22) % 1.24 < 0.4}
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
      <R.Ufo x={1330} y={850} mass={0.86} offen vorzelt />
      <R.Klappstuhl x={1010} y={940} mass={0.9} />
      <R.Klappstuhl x={1150} y={950} mass={0.9} farbe="#8300E9" />
      <P
        n="kommissar"
        blick="rechts"
        x={420}
        y={1050}
        basis={600}
        pose={seite(
          { kopf: 1, oberarm_fern: 44, unterarm_fern: 92, hand_form_fern: 'faust' },
          { ...NEUGIER, auf: 0.25 },
        )}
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
const GEGENSCHUSS = [1.55, 2.75];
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
      <Buehne ohne="saengerin">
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
      </Buehne>
    </Blick>
  );
};

/* ---------- 6. Konzert ---------- */

const AufDemHuegel = () => (
  <Huegel>
    {[
      'oma',
      'bauer',
      'crew-2',
      'buergermeister',
      'wirtin',
      'kind-1',
      'kommissar',
      'kommissarin',
    ].map((n, i) => (
      <Tanz
        licht={TAG}
        key={n}
        n={n}
        x={1190 + i * 62}
        y={856 + (i % 2) * 12}
        basis={132}
        blick="hinten"
        pose={i % 3 ? GESTE.jubel : GESTE.klatschen}
      />
    ))}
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
    <Wiesenblick>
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
    </Wiesenblick>
  </Blick>
);
const TuerAuf = () => (
  <Wiesenblick>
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
  </Wiesenblick>
);
const ImKofferraum = () => (
  <Blick x={960} y={760} hoehe={660}>
    <Buehne>
      {[
        ['oma', 180, 1060, GESTE.jubel],
        ['bauer', 340, 1070, GESTE.klatschen],
        ['crew-1', 520, 1062, GESTE.jubel],
        ['kommissarin', 1420, 1072, GESTE.huefte('rechts')],
        ['kommissar', 1590, 1068, GESTE.hoch('links')],
        ['buergermeister', 1760, 1062, GESTE.klatschen],
      ].map(([n, x, y, pose]) => (
        <Tanz key={n} n={n} blick="hinten" licht="buehne_tag" x={x} y={y} basis={390} pose={pose} />
      ))}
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
    </Buehne>
  </Blick>
);

/* ---------- 7. Rückgabe ---------- */

const Rueckgabe = () => (
  <Kornfeld buehne={false}>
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
    <R.Paket zettel x={560} y={1010} mass={1.05} />
  </Kornfeld>
);
const Verweigert = () => (
  <Blick x={690} y={850} hoehe={400}>
    <Kornfeld buehne={false}>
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
      {/* Der Bauer sitzt hinter der Motorhaube, zur Kommissarin gedreht */}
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
        n="kommissarin"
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
const ANKUNFT = [3.05, 3.4];
const Flug = () => {
  const { t } = useLauf();
  const { width, height } = useVideoConfig();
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
            <BuehneFrei schrift={t < ANKUNFT[0] + 0.15} />
          </div>
        )}
      </div>
      {/* Zuletzt kommt das Publikum des Schlussbilds dazu, damit der Übergang ohne Sprung läuft */}
      {t > ANKUNFT[0] && (
        <div style={{ position: 'absolute', inset: 0, opacity: gerade(t, ...ANKUNFT, 0, 1) }}>
          <Terminbild ab={99} />
        </div>
      )}
    </div>
  );
};
/** Standbild des gemeinsamen Schlussbilds, im Film setzt film.jsx es ohne Kamera */
const Termin = () => <Terminbild ab={-6} />;

/* ---------- Reihenfolge ---------- */

const KM = 'Böser Muff';
const BM = 'De breide Muff';
const SIE = 'Kommissarin';
const ER = 'Kommissar';
export const SZENEN = [
  {
    titel: '1. Diebstahl',
    bilder: [
      ['Nah, Nacht', Schraube, 'Eine Schraubenmutter dreht sich, fällt, liegt im Gras.'],
      [
        'Totale',
        Feldrand,
        'Der Trecker mit der Festivalbühne steht am Feldrand. Dahinter schläft Steiningen.',
      ],
      [
        'Halbnah',
        Abmachung,
        'De breide Muff sollte den Reifen nur festhalten. Er sinkt hinein.',
        [
          [KM, 'Ohne Reifen keine Bühne. Ohne Bühne keine Leute.'],
          [KM, 'Hast du ihn, Heubirne?'],
        ],
      ],
      ['Von der Seite', RolltLos, 'Keine Antwort. Der Reifen rollt los, mit ihm darin.'],
    ],
  },
  {
    titel: '2. Kreisfahrt',
    bilder: [
      [
        'Halbnah',
        Rechnet,
        'Der Bauer steht vor der leeren Achse und rechnet.',
        [
          ['Bauer', 'Mit dreien fährt er im Kreis.'],
          ['Bauer', 'Rund ist auch schön.'],
        ],
      ],
      [
        'Von oben',
        Runden,
        'Runde um Runde. Die Scheinwerfer drehen sich mit, der Motor gibt den Takt vor.',
      ],
    ],
  },
  {
    titel: '3. Kornkreis',
    bilder: [
      ['Nah', Halm, 'Morgen. Er zupft den letzten Halm gerade.', [['Bauer', 'So.']]],
      [
        'Von ganz oben',
        VonOben,
        'Ein makelloser Kornkreis, die Bühne genau in der Mitte. Eine Lerche.',
      ],
    ],
  },
  {
    titel: '4. Ermittlung',
    bilder: [
      ['Ganz nah', LupeNah, 'Die Sonderkommission aus der Hauptstadt ist da.'],
      [
        'Halbtotale',
        EineSpur,
        'Hinter ihnen rollt der Reifen vorbei, eine Wäscheleine daran. Oma und Bauer sehen ihm nach.',
        [
          [SIE, 'Eine Spur.'],
          [ER, 'Nur eine. Der Täter fährt Einrad.'],
        ],
      ],
      [
        'Schuss und Gegenschuss',
        Befragung,
        'Der Reifen kommt zurück, jetzt mit Huhn.',
        [
          [SIE, 'Haben Sie etwas gesehen?'],
          ['Oma', 'Ja. Einen Reifen.'],
          [SIE, 'Das sagen hier alle.'],
          ['Oma', 'Wer viel fragt, kriegt viel Antwort.'],
        ],
      ],
      [
        'Im Reifen',
        ImReifen,
        'Die Welt dreht sich. Das halbe Dorf läuft der Spur nach.',
        [
          [KM, 'Halt an!'],
          [BM, 'Wo?'],
          [KM, 'Hier!'],
          [BM, 'Da waren wir schon.'],
          [BM, 'Ich sehe das Problem net.'],
          [KM, 'Weil du gerade unten bist!'],
        ],
      ],
      [
        'Dorfstraße',
        Dorfstrasse,
        'Der Reifen kommt mit dem halben Gartenzaun. Die Sonderkommission misst.',
        [
          ['Crew', 'Der Reifen hat voll den Run.'],
          ['Nachbarin', 'Er kommt gerade wieder.'],
          [SIE, 'Bitte. Wir arbeiten.'],
        ],
      ],
    ],
  },
  {
    titel: '5. Ankunft',
    bilder: [
      [
        'Totale',
        AmZiel,
        'Abend. Die Spur endet im Kornkreis, das ganze Dorf ist ihr gefolgt. Nur die Sonderkommission steht falsch herum. Erste Töne vom Soundcheck.',
      ],
      [
        'Totale',
        Einparken,
        'Ein Ufo parkt rückwärts ein, sehr vorsichtig. Vater und Kind weisen ein.',
      ],
      [
        'Halbnah',
        Parkplatz,
        'Klappstühle, Markise, Socken in Sandalen.',
        [
          ['Ufo-Mutter', 'Zwei Erwachsene, ein Kind. Wo können wir parken?'],
          [ER, 'Haben Sie einen Reifen gesehen?'],
          ['Ufo-Mutter', 'Wir haben keine Reifen.'],
          [ER, 'Dann scheiden Sie aus.'],
        ],
      ],
      [
        'Nah',
        Einladung,
        'Die Sängerin dreht sich zur Familie.',
        [['Sängerin', 'Un ihr? Kommt rein!']],
      ],
    ],
  },
  {
    titel: '6. Konzert',
    bilder: [
      [
        'Totale, Zoom',
        AufDemHuegel,
        'Unten spielt die Band. Oben kippelt der Reifen an der Kante.',
        [
          [KM, 'Ohne Bühne keine Leute.'],
          [BM, 'Die Leute sind schon da.'],
        ],
      ],
      [
        'Nah',
        Kante,
        'Der böse Muff schaukelt.',
        [[KM, 'Da kannste nix machen. Außer anders. Roll!']],
      ],
      [
        'Schnelle Schnitte',
        Donnert,
        'Reifen, Schlagzeug, Reifen, Bühnenrückwand. Die Musik drängt und bricht ab.',
      ],
      [
        'Totale, Stille',
        TuerAuf,
        'Die Ufo-Mutter braucht die Kühlbox und macht die Tür auf. Der Reifen rollt hinein. Plopp.',
      ],
      [
        'Halbnah',
        ImKofferraum,
        'Tür zu, die Band spielt sofort weiter.',
        [['Ufo-Kind', 'Mama, im Kofferraum cringt was.']],
      ],
    ],
  },
  {
    titel: '7. Rückgabe',
    bilder: [
      [
        'Totale',
        Rueckgabe,
        'Morgen. Das Ufo ist noch einmal zurückgekommen.',
        [['Ufo-Kind', 'Jeff dich.']],
      ],
      ['Nah, lange Stille', Verweigert, 'Zwei Augenpaare schauen heraus.', [[BM, 'Hab ihn.']]],
    ],
  },
  {
    titel: 'Schluss',
    bilder: [
      [
        'Halbtotale',
        NichtAmReifen,
        'Alle vier Räder sind dran. Der Bauer zieht den nächsten Kreis.',
        [
          [SIE, 'Der Reifen ist doch wieder dran?'],
          ['Bauer', 'Dann lag’s net am Reifen.'],
        ],
      ],
      [
        'Halbtotale',
        ImSchlepp,
        'Hinten am Trecker hängt das Paket und muss mit in den Kreis.',
        [
          [KM, 'Halt an!'],
          [BM, 'Da waren wir schon.'],
          [KM, 'Ohne uns wär keiner gekommen!'],
        ],
      ],
      [
        'Halbtotale',
        Geplatzt,
        'Das Paket platzt. Der böse Muff schwillt an vor Wut und verpufft, de breide Muff hinterher.',
        [[BM, 'Gern geschehen.']],
      ],
      ['Von oben', Schluss, 'Der nächste Kreis.'],
      [
        'Flug',
        Flug,
        'Von oben hinüber zum Festival, es wird Nacht. Dann kippt die Kamera und fliegt hinunter ins Schlussbild.',
      ],
      ['Totale', Termin, 'Der Termin: Bühne, Band und Publikum, davor Logo, Datum und Ort.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
/** Dieselben Bilder nach Namen, für den Film */
export const NACH_NAME = {
  Schraube,
  Feldrand,
  Abmachung,
  RolltLos,
  Rechnet,
  Runden,
  Halm,
  VonOben,
  LupeNah,
  EineSpur,
  Befragung,
  ImReifen,
  Dorfstrasse,
  AmZiel,
  Einparken,
  Parkplatz,
  Einladung,
  AufDemHuegel,
  Kante,
  Donnert,
  TuerAuf,
  ImKofferraum,
  Rueckgabe,
  Verweigert,
  NichtAmReifen,
  ImSchlepp,
  Geplatzt,
  Schluss,
  Flug,
  Termin,
};
