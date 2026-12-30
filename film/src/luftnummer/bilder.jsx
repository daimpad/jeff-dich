import { getLength, getPointAtLength } from '@remotion/paths';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Element as BasisElement } from '../Element.jsx';
import { Menge } from '../Menge.jsx';
import { FLUSEN_BREIT, Zerstieben as BasisZerstieben } from '../Muff.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { useFormat } from '../format.js';
import { Flaeche, klemme, Ort as BasisOrt } from '../danke-fuers-holz/helfer.jsx';
import { huschen, kriechen } from '../muffgang.js';
import { feder } from '../riss.js';
import { Fundstueck as BasisFundstueck } from '../fundstuecke.jsx';
import { BuehneFern, Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
import {
  BETRETEN,
  dicht,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  Saal,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Gegenblick } from '../musikwettbewerb/kulissen.jsx';
import { Besen, Sabberspur } from '../musikwettbewerb/requisiten.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { alleImFormat, Blick, imFormat, leuteImFormat, Versatz } from './format.jsx';
import { F as BasisF, KM, Leute as BasisLeute, MitMuff, ROCKER, useImFilm, zug } from './leben.jsx';
import * as MEGAIR from './megair.jsx';
import * as REQUISITEN from './requisiten.jsx';

/* Storyboard „Luftnummer“: je Einstellung ein Standbild. Ablauf und Dialoge stehen im Dokument der Geschichte, die Sätze hier
   gehören zu den Bildern. Im Film (clips/luftnummer.jsx) laufen dieselben Bilder: useImFilm() nennt für alles Bewegte den Wert des
   Storyboards und den Wert aus der Zeit. */

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
const L = '#0b1113';
const GANZ = { x: 960, y: 540, hoehe: 1080 };

/* Alle Bausteine nehmen zusätzlich `hoch`: eigene Werte für das Hochformat */
const ZUCKT = (t) => (t % 2.6 < 0.16 ? 0.3 : 0);
/** Im Film kommt der Mund aus dem Ton; wer: Name im Text, ohne ihn gilt mund wie angegeben. Alle Helfer zucken im selben Takt. */
const mitTon = (Bauteil, name) =>
  function MitTon({ wer, mund = 0, seite, ...mehr }) {
    const { film, t, laut, saetze } = useLage();
    const rolle = name ? name[wer ?? 'ricky'] : wer;
    const redet = film && saetze.some((s) => s[1] === rolle);
    return (
      <Bauteil
        {...(name && { wer })}
        {...(seite !== undefined && { seite: seite + (film ? ZUCKT(t) : 0) })}
        mund={redet ? laut(rolle) : film && name ? Math.min(mund, 0.12) : mund}
        {...mehr}
      />
    );
  };
const M = {
  ...alleImFormat(MEGAIR),
  Helfer: imFormat(mitTon(MEGAIR.Helfer)),
  HelferKopf: imFormat(mitTon(MEGAIR.HelferKopf)),
  Rocker: imFormat(mitTon(MEGAIR.Rocker, ROCKER)),
  Huelle: imFormat(mitTon(MEGAIR.Huelle, ROCKER)),
};
/** Schritte eines Helfers, nach rechts; alle gehen im selben Takt */
const marsch = (t, weite = 24, takt = 0.42) => {
  const s = Math.sin((Math.PI * t) / takt);
  return {
    al: [-weite * s, -24],
    ar: [weite * s, -24],
    bl: [weite * s, 6 + 22 * Math.max(0, -s)],
    br: [weite * s, -6 - 22 * Math.max(0, s)],
  };
};
/** Verschiebt eine ganze Gruppe, x und y in Einheiten der Szene */
const Gruppe = ({ x = 0, y = 0, mass = 1, dreh = 0, um = [0, 0], children }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      transformOrigin: `${um[0]}px ${um[1]}px`,
      transform: `translate(${x}px, ${y}px) rotate(${dreh}deg) scale(${[mass].flat().join(', ')})`,
    }}
  >
    {children}
  </div>
);
/** Lautschrift, die mit dem Klang ab Sekunde ab aufspringt und nach dauer wieder verschwindet */
const Knallwort = imFormat(({ ab = 0, dauer = 0.9, groesse = 100, ...mehr }) => {
  const { film, t } = useLage();
  if (film && (t < ab || t > ab + dauer)) return null;
  const da = film ? feder(t - ab + 0.03, 12, 26) : 1;
  return da > 0.05 ? <REQUISITEN.Laut groesse={groesse * da} {...mehr} /> : null;
});
/** Gleitet auf einem Weg aus [x, y, Maß]; p: Stelle zwischen den Wegpunkten, darüber hinaus gerade weiter */
const aufWeg = (weg, p) => {
  const i = Math.min(weg.length - 2, Math.max(0, Math.floor(p)));
  const u = p - i;
  return weg[i].map((a, k) =>
    k === 2 ? a * (weg[i + 1][2] / a) ** u : a + (weg[i + 1][k] - a) * u,
  );
};
const R = alleImFormat(REQUISITEN);
const F = imFormat(BasisF);
const Element = imFormat(BasisElement);
const Ort = imFormat(BasisOrt);
const Fundstueck = imFormat(BasisFundstueck);
const Leute = leuteImFormat(BasisLeute);
const Zerstieben = imFormat(BasisZerstieben);
const BesenF = imFormat(Besen);

const Klein = imFormat(({ bild, tag, mass = 0.5, ...ort }) => (
  <MitMuff bild={bild} tag={tag} mass={mass} {...ort} />
));
const Breit = imFormat(({ bild, tag, mass = 0.56, ...ort }) => (
  <MitMuff figur="breider-muff" bild={bild} tag={tag} mass={mass} {...ort} />
));
/** Platz im Hochformat: [x, y, mass] oder 'weg' */
const platz = (h) => (Array.isArray(h) ? { x: h[0], y: h[1], mass: h[2] } : h);
const in_hand = (inhalt, seite = 'rechts') => ({ hand: `hand_${seite}`, inhalt });
const faust = (seite) => ({ [`hand_form_${seite}`]: 'faust' });
/** Besen in der Hand: Griff auf halber Höhe, Borsten am Boden */
const BESEN = (seite = 'rechts', dreh = 8, mass = 0.62, y = 130) =>
  in_hand(<Besen y={y} dreh={dreh} mass={mass} />, seite);
const PEDAL_ARM = in_hand(<R.Pedal x={-50} y={16} mass={0.4} dreh={-6} />, 'rechts');
const haelt_pedal = {
  oberarm_rechts: 16,
  unterarm_rechts: -96,
  hand_form_rechts: 'faust',
};

/* ---------- 1. Bürgerhaus ---------- */

const Versammlung = () => (
  <Blick {...GANZ}>
    <Saal leer>
      <R.Tafel x={1085} y={652} mass={0.72} />
      <F
        n="buergermeister"
        x={850}
        y={672}
        basis={272}
        pose={tut({ ...haelt_pedal, oberarm_links: 60, unterarm_links: 60 }, NEUGIER, 0, 3)}
        haelt={PEDAL_ARM}
      />
      <Leute liste={dicht('luft-1a', 'neugier', { von: 130, bis: 1800 })} />
    </Saal>
  </Blick>
);
export const Ernst = () => (
  <Blick hoch={[930, 640, 700]} x={905} y={640} hoehe={400}>
    <Saal leer>
      <R.Tafel hoch={{ x: 960, y: 640, mass: 0.85 }} x={1150} y={740} mass={0.82} />
      <F
        hoch={{ x: 775, y: 900 }}
        n="sparkassenleitung"
        blick="rechts"
        x={650}
        y={860}
        basis={430}
        pose={{ gesicht: { ...STAUNEN, blick_x: 0.4 }, oberarm_nah: 20, unterarm_nah: 96 }}
      />
      <F
        n="buergermeister"
        x={925}
        y={880}
        basis={500}
        pose={tut(
          { ...haelt_pedal, oberarm_links: 40, unterarm_links: 100, hand_form_links: 'zeigen' },
          { braue: 0.7, lid: -0.05, winkel: -0.2, auf: 0.35 },
          -0.8,
          5,
        )}
        haelt={in_hand(<R.Pedal x={-70} y={18} mass={0.5} dreh={-6} />)}
      />
    </Saal>
  </Blick>
);
const OmaImSaal = () => (
  <Blick hoch={[930, 740, 680]} x={950} y={800} hoehe={560}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={470}
      bezug={900}
      liste={dicht('luft-1c', 'staunen', {
        von: 20,
        bis: 1900,
        blick: 'vorn',
        reihen: [
          [800, 74],
          [850, 84],
          [910, 98],
          [985, 116],
        ],
        frei: [[700, 1130, 890]],
        klein: 0,
      }).filter(([n]) => !['oma', 'buergermeister', 'lehrer'].includes(n))}
    />
    <F
      n="oma"
      x={930}
      y={1090}
      basis={620}
      pose={tut(
        {
          oberarm_links: 22,
          unterarm_links: -72,
          oberarm_rechts: 60,
          unterarm_rechts: 74,
          hand_form_rechts: 'zeigen',
        },
        { braue: -0.2, lid: 0.2, auf: 0.4, winkel: 0.3 },
        0.2,
        -4,
      )}
      haelt={in_hand(<R.Strickzeug mass={0.95} y={14} />, 'links')}
    />
  </Blick>
);
const OmaGegenBuergermeister = () => (
  <Blick hoch={[965, 680, 700]} x={960} y={650} hoehe={400}>
    <Saal leer>
      <Leute
        hoch={{ platz: { direktorin: [965, 800] } }}
        blick="vorn"
        basis={420}
        liste={[
          ['baecker', 810, 850, tut(GESTE.hand_am_mund, NEUGIER, 0.5, 4)],
          ['direktorin', 965, 846, tut(GESTE.arme_zu, NEUGIER, 0, -4)],
          ['altenpfleger', 1110, 852, tut(GESTE.frei, STAUNEN, -0.5, 5)],
        ]}
      />
      <F
        hoch={{ x: 815 }}
        n="oma"
        blick="rechts"
        x={720}
        y={930}
        basis={560}
        pose={{ oberarm_nah: 34, unterarm_nah: 92, kopf: -4, gesicht: { auf: 0.35, braue: 0.3 } }}
      />
      <F
        hoch={{ x: 1125 }}
        n="buergermeister"
        blick="links"
        x={1220}
        y={940}
        basis={560}
        pose={{
          oberarm_nah: 24,
          unterarm_nah: 104,
          oberarm_fern: 34,
          unterarm_fern: 98,
          kopf: 6,
          gesicht: { ...BETRETEN, blick_y: 0.2 },
        }}
        haelt={{ hand: 'hand_nah', inhalt: <R.Pedal x={-60} y={14} mass={0.5} dreh={-8} /> }}
      />
    </Saal>
  </Blick>
);
const Mitschrift = () => (
  <Blick {...GANZ}>
    <Saal leer />
    <Flaeche>
      <path d="M-20 -20H1940V1100H-20Z" fill="#2a1f19" />
      <path d="M-20 610Q600 560 1940 640V1100H-20Z" fill="#3a2a20" stroke={L} strokeWidth={5} />
    </Flaeche>
    <Versatz mass={0.54} dx={50} dy={40} um={[900, 520]}>
      <R.Block
        x={900}
        y={520}
        mass={2.05}
        dreh={-5}
        groesse={40}
        zeilen={['3 Töne aus Stoff', 'sind keine gute Musik', '(so heißen die)', 'Ton 3: raus']}
      />
      <Ort x={1310} y={960} dreh={-38}>
        <Flaeche>
          <path
            d="M-16 -330L16 -330L18 40L-18 40Z"
            fill="#E9B628"
            stroke={L}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path
            d="M-16 -330L0 -380L16 -330Z"
            fill="#e6c9a0"
            stroke={L}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path d="M-5 -364L0 -380L5 -364Z" fill={L} />
        </Flaeche>
      </Ort>
      <Flaeche>
        {/* Hand mit Stift: Faust von oben, drei Finger am Schaft */}
        <g
          transform="translate(1330 860) rotate(-20)"
          stroke={L}
          strokeWidth={7}
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M150 60L620 250L520 480L70 250Z" fill="#a5472f" />
          <path d="M110 30L190 70L110 270L20 220Z" fill="#c4583b" />
          <path
            d="M-120 -40C-90 -110 20 -120 90 -60C170 0 160 130 90 210C40 250 -40 230 -80 170C-130 110 -150 30 -120 -40Z"
            fill="#d9a884"
          />
          <path
            d="M-60 -96C-120 -150 -170 -160 -196 -132C-210 -108 -170 -80 -108 -40Z"
            fill="#d9a884"
          />
          <path
            d="M-116 -30C-176 -56 -214 -50 -220 -20C-220 8 -176 20 -116 26ZM-118 40C-170 34 -196 48 -194 74C-190 98 -150 98 -98 92Z"
            fill="#c8936f"
          />
          <path d="M-20 -40Q20 0 10 60" fill="none" stroke="#a87456" />
        </g>
      </Flaeche>
    </Versatz>{' '}
  </Blick>
);
/** Nur im Film: Drei Kenner im Saal, geschnitten auf den, der gerade spricht */
export const Kenner = () => (
  <Blick hoch={[960, 540, 1080]} x={960} y={650} hoehe={440}>
    <Saal leer>
      <F
        n="baecker"
        x={760}
        y={905}
        basis={500}
        pose={tut(GESTE.huefte('links'), NEUGIER, 0.4, 4)}
      />
      <F n="direktorin" x={970} y={900} basis={500} pose={tut(GESTE.arme_zu, NEUGIER, 0, -4)} />
      <F
        n="altenpfleger"
        x={1180}
        y={908}
        basis={500}
        pose={tut(GESTE.zeigen('links'), { braue: 0.6, lid: 0.2, winkel: 0.5 }, -0.4, 5)}
      />
    </Saal>
  </Blick>
);
/** Die Bäuerin prahlt, der Polizist hat mitgezählt */
const Scheune = () => (
  <Blick hoch={[965, 680, 700]} x={960} y={650} hoehe={440}>
    <Saal leer>
      <Leute
        hoch={{ platz: { festivalfigur: [965, 815] } }}
        blick="vorn"
        basis={400}
        liste={[
          ['foersterin', 860, 846, tut(GESTE.arme_zu, NEUGIER, 0.4, 4)],
          ['festivalfigur', 1010, 850, tut(GESTE.frei, STAUNEN, -0.4, -4)],
        ]}
      />
      <F
        hoch={{ x: 800 }}
        n="baeuerin"
        blick="rechts"
        x={720}
        y={930}
        basis={540}
        pose={{
          oberarm_nah: 22,
          unterarm_nah: 112,
          hand_form_nah: 'daumen',
          kopf: -5,
          gesicht: { braue: 0.7, winkel: 0.8, auf: 0.4 },
        }}
      />
      <F
        hoch={{ x: 1125 }}
        n="polizist-1"
        blick="links"
        x={1190}
        y={935}
        basis={540}
        pose={{
          oberarm_nah: 34,
          unterarm_nah: 98,
          hand_form_nah: 'zeigen',
          gesicht: { lid: 0.3, braue: 0.3, auf: 0.12 },
        }}
      />
    </Saal>
  </Blick>
);
const RUFER = [
  ['baeuerin', '#1f3a2c', 'My Dying Dackel!'],
  ['polizist-1', '#3a2130', 'Betrayed by Mutti!'],
  ['feuerwehrfrau', '#4a3a1c', 'When Tears Burn Toast!'],
  ['wirtin', '#1d3440', 'Lauwarmes Bier!'],
];
const Rufe = () => {
  const hoch = useFormat() === 'hoch';
  const { film, t, saetze } = useLage();
  // Jeder Ruf schlägt als eigenes Bild auf; beim letzten Ruf drehen sich alle Köpfe nach hinten
  const da = (i) => !film || i === 0 || t > saetze[i][3] - 0.1;
  const dreht = film && t > saetze[4][3] + 0.25;
  return (
    <>
      {RUFER.map(([n, grund], i) => (
        <div
          key={n}
          style={{
            position: 'absolute',
            left: hoch ? (i % 2) * 540 : i * 480,
            top: hoch && i > 1 ? 960 : 0,
            width: hoch ? 540 : 480,
            height: hoch ? 960 : 1080,
            overflow: 'hidden',
            background: grund,
            borderTop: hoch && i > 1 ? `8px solid ${L}` : undefined,
            borderLeft: (hoch ? i % 2 : i) ? `8px solid ${L}` : undefined,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: hoch ? -270 : -720,
              top: hoch ? -480 : 0,
              width: hoch ? 1080 : 1920,
              height: hoch ? 1920 : 1080,
            }}
          >
            <Blick
              hoch={[960, [625, 700, 625, 625][i], 560]}
              x={960}
              y={[625, 700, 625, 625][i]}
              hoehe={270}
            >
              {da(i) && (
                <F
                  n={n}
                  x={960 + [-6, 8, 0, 4][i]}
                  y={[920, 940, 925, 915][i] + (hoeheVon(n, 1) - 0.9) * 300}
                  basis={520}
                  pose={tut(
                    [GESTE.hoch('rechts'), GESTE.zeigen('links'), GESTE.jubel, GESTE.hoch('links')][
                      i
                    ],
                    dreht
                      ? { braue: 0.8, lid: -0.2, winkel: -0.2 }
                      : { braue: 0.9, auf: 0.95, rund: 0.1, zaehne: 0.8, lid: i % 2 ? -0.2 : 0.1 },
                    dreht ? 1 : [0.3, -0.4, 0.2, -0.3][i],
                    [6, -7, 5, -6][i],
                  )}
                />
              )}
            </Blick>
          </div>
        </div>
      ))}
    </>
  );
};

/* ---------- 2. Die andere Seite des Saals ---------- */

const FLASCHEN = [
  [560, 905, 0.9],
  [640, 930, 1, '#2f5a3a'],
  [760, 965, 1.05],
  [1010, 975, 1.05, '#2f5a3a'],
  [1090, 950, 0.95],
  [1480, 930, 0.95, '#2f5a3a'],
  [1545, 955, 1],
  [1620, 920, 0.9],
];
/** Plätze der Flaschen im Hochformat */
const FLASCHEN_HOCH = {
  760: { x: 700, y: 1000 },
  1010: { x: 905, y: 1035 },
  1480: { x: 1235, y: 1010 },
};
const Ecke = ({ nah, children }) => (
  <Saal leer>
    {children}
    {FLASCHEN.filter(([x]) => !nah || x < 700 || x > 1500).map(([x, y, mass, farbe]) => (
      <R.Flasche
        key={x}
        {...{ x, y, mass, farbe }}
        hoch={nah ? undefined : (FLASCHEN_HOCH[x] ?? 'weg')}
      />
    ))}
    <R.Flasche hoch={{ x: 1130, y: 1045 }} x={1330} y={1000} mass={1} liegt dreh={6} />
  </Saal>
);
const MuffsInDerEcke = () => (
  <Blick hoch={[980, 540, 1080]} x={1060} y={680} hoehe={800}>
    <Ecke>
      <Leute
        liste={[
          ['bauer', 560, 760, 'stehen'],
          ['crew-2', 640, 752, 'breit'],
          ['foersterin', 720, 760, tut(GESTE.hoch('links'), NEUGIER)],
          ['buerger-2', 800, 754, 'stehen'],
          ['tollenfigur', 880, 760, tut(GESTE.hoch('rechts'), NEUGIER)],
          ['handwerkerin', 960, 756, 'stehen'],
          ['festivalfigur', 1045, 762, 'stehen'],
          ['blondfigur', 1125, 756, 'breit'],
        ]}
      />
      <Klein
        hoch={{ x: 800, y: 960, mass: 0.5 }}
        bild="beleidigt_halb_rechts"
        x={890}
        y={950}
        mass={0.62}
      />
      <Breit
        hoch={{ x: 1080, y: 985, mass: 0.56 }}
        bild="gelangweilt_halb_rechts"
        x={1290}
        y={945}
        mass={0.68}
      />
    </Ecke>
  </Blick>
);
const MuffsMeckern = () => (
  <Blick hoch={[1010, 690, 820]} x={1070} y={840} hoehe={400}>
    <Ecke nah>
      <Breit
        hoch={{ x: 1085, y: 900, mass: 0.62 }}
        bild="ratlos_halb_links"
        x={1310}
        y={995}
        mass={0.92}
      />
      <Klein
        hoch={{ x: 905, y: 1030, mass: 0.7 }}
        bild="meckert_halb_rechts"
        x={860}
        y={985}
        mass={0.95}
      />
    </Ecke>
  </Blick>
);

/* ---------- 3. Alle heißt alle ---------- */

const LehrerSteht = () => (
  <Blick hoch={[965, 640, 960]} x={960} y={560} hoehe={620}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={450}
      bezug={900}
      liste={dicht('luft-3a', 'neugier', {
        von: 340,
        bis: 1600,
        blick: 'vorn',
        reihen: [
          [800, 80],
          [860, 92],
          [935, 108],
        ],
        frei: [[820, 1110, 850]],
        klein: 0,
      }).filter(([n]) => n !== 'lehrer')}
    />
    <F
      n="lehrer"
      x={965}
      y={960}
      basis={600}
      pose={tut(
        {
          ...GESTE.hoch('rechts'),
          hand_form_rechts: 'zeigen',
          oberarm_links: 40,
          unterarm_links: -110,
        },
        { braue: 1, auf: 0.7, winkel: 0.6, zaehne: 0.6 },
        0.6,
        -5,
      )}
    />
  </Blick>
);
/** Weg der Flasche: läuft aus und wippt am Ende etwas zurück */
const rollt = (t) =>
  1130 -
  230 * (1 - (1 - klemme(t / 3)) ** 2.2) +
  7 * Math.sin(Math.max(0, t - 2.9) * 5) * Math.exp(-Math.max(0, t - 2.9) * 2.5);
const FlascheRollt = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[900, 850, 480]} x={940} y={860} hoehe={300}>
      <Saal leer>
        <Leute
          blick="hinten"
          basis={560}
          bezug={850}
          liste={[
            ['polizist-1', 640, 850, 'stehen'],
            ['oma', 790, 846, 'breit'],
            ['baecker', 930, 852, 'stehen'],
            ['direktorin', 1080, 846, 'stehen'],
            ['bauer', 1230, 852, 'breit'],
          ]}
        />
        <R.Flasche
          x={w(900, rollt)}
          y={945}
          mass={0.85}
          liegt
          dreh={w(
            -8,
            (t) => -8 + 9 * Math.sin(rollt(t) / 26) * Math.exp(-Math.max(0, t - 2.6) * 3),
          )}
        />
        <Gruppe x={w(0, (t) => rollt(t) - 900)}>
          <Versatz dx={-150}>
            <Flaeche>
              {w(true, (t) => t < 2.2) && (
                <path
                  d="M1130 950q40 -8 90 -4M1150 970q30 -4 60 -2M1120 930q30 -8 60 -6"
                  fill="none"
                  stroke="#8a6a48"
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              )}
            </Flaeche>
          </Versatz>
        </Gruppe>
      </Saal>
    </Blick>
  );
};
const LehrerNah = () => (
  <Blick hoch={[905, 640, 560]} x={930} y={590} hoehe={310}>
    <Gegenblick />
    <Leute
      hoch={'weg'}
      blick="vorn"
      basis={420}
      liste={[
        ['bauer', 1150, 830, tut(GESTE.arme_zu, MIES, -0.9, 6)],
        ['baeuerin', 1290, 840, tut(GESTE.huefte('links'), MIES, -0.9, -4)],
      ]}
    />
    <F
      hoch={{ x: 955 }}
      n="lehrer"
      x={930}
      y={960}
      basis={600}
      pose={tut(GESTE.hand_am_mund, { ...BETRETEN, lid: -0.2, auf: 0.15 }, -0.9, 6)}
    />
    <F
      hoch={{ x: 812 }}
      n="oma"
      blick="rechts"
      x={745}
      y={900}
      basis={560}
      pose={{ gesicht: { lid: 0.4, braue: -0.2, auf: 0.25 } }}
    />
  </Blick>
);
const FellGlatt = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[985, 780, 600]} x={1000} y={830} hoehe={330}>
      <Ecke nah>
        <Breit
          hoch={{ x: 1060, y: 862, mass: 0.55 }}
          bild="ertappt_halb_links"
          x={1330}
          y={985}
          mass={0.85}
        />
        <Klein
          hoch={{ x: 965, y: 990, mass: 0.8 }}
          bild="selbstzufrieden_vorn"
          x={930}
          y={990}
          mass={1.05}
          quetsch={w(
            1,
            (t) =>
              1 +
              (t < 0.75
                ? -0.09 * Math.abs(Math.sin(t * 8.5))
                : 0.12 * Math.sin(t * 34) * Math.exp(-(t - 0.75) * 5)),
          )}
          dreh={w(0, (t) => (t < 0.75 ? 0 : 5 * Math.sin(t * 27) * Math.exp(-(t - 0.75) * 5)))}
        />
      </Ecke>
    </Blick>
  );
};
const VertrautMir = () => (
  <Blick hoch={[960, 540, 1080]} {...GANZ}>
    <Gegenblick />
    <Leute
      blick="vorn"
      basis={470}
      bezug={900}
      liste={dicht('luft-3e', 'mies', {
        von: 30,
        bis: 1900,
        blick: 'vorn',
        reihen: [
          [760, 74],
          [800, 82],
          [850, 92],
        ],
        klein: 0,
      })}
    />
    <Breit
      hoch={{ x: 1085, y: 1020, mass: 0.56 }}
      bild="ratlos_seite_links"
      x={1330}
      y={1030}
      mass={0.78}
    />
    <Klein
      hoch={{ x: 790, y: 1050, mass: 0.62 }}
      bild="selbstzufrieden_halb_links"
      x={820}
      y={1035}
      mass={0.85}
    />
  </Blick>
);
const Matschsocke = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[975, 730, 700]} x={990} y={820} hoehe={360}>
      <Ecke nah>
        <Breit
          hoch={{ x: 1050, y: 880, mass: 0.62 }}
          bild="ertappt_halb_links"
          x={1330}
          y={1000}
          mass={0.98}
        />
        <Klein
          hoch={{ x: 905, y: 1010, mass: 0.8 }}
          bild="meckert_halb_rechts"
          x={800}
          y={985}
          mass={1.05}
          dreh={w(5, (t, { saetze }) => (t > saetze[1][3] ? 5 + 1.6 * Math.sin(t * 31) : 0))}
        />
      </Ecke>
    </Blick>
  );
};

/* ---------- 4. Megair kommt ---------- */

const Kleine = imFormat(({ zeit = 'tag', x = 430, y = 760, mass = 0.42, band = false }) => (
  <BuehneFern {...{ x, y, mass, zeit, band }} />
));
/** Weg vom Hügel herunter, je Format ein eigener Verlauf */
const Hohlweg = ({ farbe }) => (
  <Flaeche>
    <path
      d={
        useFormat() === 'hoch'
          ? 'M1300 622Q1170 628 1080 690T900 830Q720 890 640 1010L640 1100L1300 1100Z'
          : 'M1960 560Q1500 566 1240 640T900 800Q700 900 820 1100L1960 1100L1960 940Q1500 900 1420 800Q1500 700 1960 660Z'
      }
      fill={farbe}
      stroke={L}
      strokeWidth={4}
    />
  </Flaeche>
);
const LetzteSchraube = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[1440, 740, 680]} x={1390} y={790} hoehe={440}>
      <Umgebung name="buehne_tag" />
      <F
        n="handwerkerin"
        blick="rechts"
        licht="buehne_tag"
        x={1418}
        y={990}
        basis={470}
        pose={{
          oberarm_nah: w(70, (t) =>
            t < 1.15 ? 70 + 0.9 * Math.sin(t * 60) : zug(t, 1.15, 1.6, 70, 24),
          ),
          unterarm_nah: w(22, (t) => zug(t, 1.15, 1.6, 22, 66)),
          oberarm_fern: 40,
          unterarm_fern: 60,
          hand_form_nah: 'faust',
          gesicht: { braue: 0.3, winkel: 0.7 },
        }}
        haelt={{
          hand: 'hand_nah',
          inhalt: (
            <div style={{ transform: 'scaleX(-1)' }}>
              <R.Akkuschrauber mass={0.62} />
            </div>
          ),
        }}
      />
    </Blick>
  );
};
/** Hügel herunter: [x, y, Maß] der Laster von hinten nach vorn */
const WEG = [
  [1880, 612, 0.11],
  [1760, 618, 0.14],
  [1610, 634, 0.18],
  [1430, 668, 0.24],
  [1240, 730, 0.33],
  [1080, 836, 0.5],
  [960, 1050, 0.88],
];
const WEG_HOCH = [
  [1185, 640, 0.07],
  [1145, 664, 0.1],
  [1095, 700, 0.14],
  [1025, 758, 0.2],
  [965, 805, 0.26],
  [905, 860, 0.33],
  [718, 1050, 0.56],
];
const FRACHTEN = [
  undefined,
  undefined,
  'Nebel',
  'Nebel',
  'Ersatznebel',
  'Applaus',
  'Ego (Überlänge)',
];
const Kolonne = () => {
  const w = useImFilm();
  const { film } = useLage();
  const hoch = useFormat() === 'hoch';
  return (
    <Blick {...GANZ}>
      <Wiesenblick>
        <Hohlweg farbe="#6b5a3c" />
        {FRACHTEN.map((fracht, k) => {
          // Von hinten nach vorn: k = 6 ist im Storyboard der vorderste Laster
          const p = w(k, (zeit) => k - 3.4 + 0.86 * zeit);
          const [x, y, mass] = aufWeg(hoch ? WEG_HOCH : WEG, p);
          if (p < -0.9 || (hoch && !film && k === 4)) return null;
          return <M.Laster key={k} {...{ x, y, mass, fracht }} />;
        })}
        <Kleine hoch={{ x: 800, y: 740, mass: 0.15 }} x={360} y={760} mass={0.36} />
        <Leute
          hoch={{
            basis: 150,
            platz: {
              saengerin: [725, 795],
              bassistin: [772, 800],
              gitarrist: [824, 795],
              schlagzeuger: [872, 798],
            },
          }}
          licht={TAG}
          blick="hinten"
          basis={230}
          bezug={860}
          liste={[
            ['saengerin', 250, 860, 'stehen'],
            ['bassistin', 330, 868, 'breit'],
            ['gitarrist', 420, 862, 'stehen'],
            ['schlagzeuger', 510, 868, 'stehen'],
          ]}
        />
        <Fundstueck
          hoch={'weg'}
          name="badelatschen"
          x={620}
          y={1000}
          mass={0.4}
          hell={0.85}
          dreh={10}
        />
        <Fundstueck hoch={'weg'} name="ente" x={150} y={980} mass={0.36} hell={0.85} />
      </Wiesenblick>
    </Blick>
  );
};
const Gleichschritt = () => {
  const w = useImFilm();
  return (
    <Blick {...GANZ}>
      <Wiesenblick>
        <M.Bandbus hoch={{ x: 645, y: 800, mass: 0.8 }} x={730} y={830} mass={1.42} />
        <Gruppe x={w(0, (t) => -300 * (1 - klemme(t / 1.68)))}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <M.Helfer
              key={i}
              hoch={i > 4 ? 'weg' : { x: 760 + i * 112, y: 860 - i * 4, hoehe: 270 - i * 4 }}
              x={1030 + i * 160}
              y={890 - i * 4}
              hoehe={390 - i * 6}
              haltung={w('schritt', (t) => (t < 1.68 ? marsch(t) : 'stehen'))}
              spiegeln={false}
            />
          ))}
        </Gruppe>
        <M.Helfer
          hoch={{ x: 1110, y: 1045, hoehe: 450 }}
          x={800}
          y={985}
          hoehe={560}
          haltung="stehen"
          wer="Helfer"
          mund={0.7}
          seite={-0.6}
        />
        <F
          hoch={{ x: 800, y: 1045, basis: 430 }}
          n="bassistin"
          blick="rechts"
          licht={TAG}
          x={420}
          y={990}
          basis={560}
          pose={{
            oberarm_nah: 10,
            unterarm_nah: 60,
            hand_form_nah: 'zeigen',
            gesicht: { braue: 0.6, winkel: 0.4, auf: 0.2 },
          }}
        />
        <Fundstueck
          hoch={{ x: 950, y: 1050 }}
          name="fischgraete"
          x={1340}
          y={1020}
          mass={0.5}
          hell={0.85}
        />
      </Wiesenblick>
    </Blick>
  );
};
const NurEinMund = () => {
  const w = useImFilm();
  // Alle Köpfe rucken gemeinsam zur Seite und zurück
  const kopf = w(0, (t) => (t > 0.45 && t < 1.2 ? 7 : 0));
  return (
    <Blick hoch={[960, 600, 820]} x={960} y={520} hoehe={560}>
      <Wiesenblick />
      <M.HelferKopf
        hoch={{ x: 745, y: 600, mass: 0.8 }}
        x={420}
        y={690}
        mass={1.25}
        mund={0}
        seite={0.3}
        dreh={kopf}
      />
      <M.HelferKopf
        hoch={{ x: 1175, y: 600, mass: 0.8 }}
        x={1500}
        y={690}
        mass={1.25}
        mund={0}
        seite={-0.3}
        dreh={kopf}
      />
      <M.HelferKopf
        hoch={{ y: 700, mass: 1.4 }}
        x={960}
        y={730}
        mass={1.75}
        mund={w(0.9, (t) => (t > 0.45 && t < 1.05 ? 0.9 : 0))}
        dreh={kopf}
      />
    </Blick>
  );
};
const Schatten = () => {
  const w = useImFilm();
  const { t, film } = useLage();
  const hoch = useFormat() === 'hoch';
  // Drei Handgriffe: Mit jedem klappt ein Drittel hoch
  const auf = film ? [1.55, 2.75, 3.95].reduce((s, ab) => s + feder(t - ab, 11, 17) / 3, 0) : 1;
  const dunkel = auf > 0.6;
  const griff = film
    ? Math.max(
        ...[1.55, 2.75, 3.95].map(
          (ab) => zug(t, ab - 0.75, ab, 0, 1) - zug(t, ab + 0.1, ab + 0.4, 0, 1),
        ),
      )
    : 1;
  return (
    <Blick {...GANZ}>
      <Wiesenblick>
        <Gruppe mass={[1, Math.max(0.012, auf)]} um={[0, hoch ? 790 : 850]}>
          <M.Megabuehne hoch={{ x: 965, y: 790, mass: 0.41 }} x={1290} y={850} mass={0.84} />
        </Gruppe>
        {/* Ihr Schatten: deckend dunklere Wiese über Bühne, Gelände und Dorf */}
        <Gruppe mass={auf < 0.03 ? 0.001 : Math.min(1, auf)} um={hoch ? [1290, 786] : [1960, 860]}>
          <Flaeche>
            <path
              d={
                hoch
                  ? 'M640 786L1290 786L1300 960L1080 975L960 1062L640 1070Z'
                  : 'M660 852L560 800L-20 742V1048L420 1062L900 1000L1960 1012V860Z'
              }
              fill="#12180f"
              stroke={L}
              strokeWidth={3}
            />
          </Flaeche>
        </Gruppe>
        <div
          style={{ position: 'absolute', inset: 0, filter: dunkel ? 'brightness(0.5)' : 'none' }}
        >
          <Kleine hoch={{ x: 800, y: 950, mass: 0.15 }} x={330} y={890} mass={0.34} />
        </div>
        {[720, 1000, 1290, 1580, 1840].map((x, i) => (
          <M.Helfer
            hoch={{ x: 730 + i * 118, y: 815, hoehe: 105 }}
            key={x}
            x={x}
            y={890}
            hoehe={170}
            haltung={w('heben', () => ({
              al: [28 + 100 * griff, 10 + 30 * griff],
              ar: [-28 - 100 * griff, -10 - 30 * griff],
              bl: [10, 0],
              br: [-10, 0],
            }))}
          />
        ))}
        <Leute
          hoch={{
            basis: 150,
            platz: {
              pinkfigur: [710, 1020],
              handwerkerin: [755, 1015],
              'crew-3': [805, 1020],
              'kind-2': [850, 1025],
              sparkassenleitung: [895, 1018],
            },
          }}
          licht={dunkel ? NACHT : TAG}
          blick="hinten"
          basis={250}
          bezug={1000}
          liste={[
            ['handwerkerin', 330, 1010, 'stehen'],
            ['crew-3', 420, 1016, 'breit'],
            ['kind-2', 500, 1022, 'stehen'],
            ['sparkassenleitung', 590, 1012, 'stehen'],
            ['pinkfigur', 250, 1018, 'stehen'],
          ]}
        />
        <Fundstueck
          hoch={{ x: 1130, y: 1040 }}
          name="klopapier"
          x={1150}
          y={1058}
          mass={0.45}
          hell={0.8}
        />
        <Fundstueck
          hoch={'weg'}
          name="gummihuhn"
          x={1680}
          y={1055}
          mass={0.45}
          hell={0.8}
          dreh={-6}
        />
      </Wiesenblick>
    </Blick>
  );
};
const Beeindruckt = () => (
  <Blick hoch={[955, 600, 960]} x={960} y={600} hoehe={520}>
    <Wiesenblick>
      <Kleine x={960} y={760} mass={0.55} />
      <Leute
        licht={TAG}
        blick="vorn"
        basis={500}
        bezug={940}
        liste={[
          ['crew-3', 560, 930, tut(GESTE.spaehen, STAUNEN, 0, 4, { blick_y: -0.8 })],
          ['baerenfigur', 1370, 930, tut(GESTE.haende_am_mund, STAUNEN, 0, -5, { blick_y: -0.8 })],
          [
            'handwerkerin',
            745,
            945,
            tut(
              { oberarm_rechts: 20, unterarm_rechts: -80, ...faust('rechts') },
              { braue: -0.2, lid: 0.25 },
              0,
              0,
              { blick_y: -0.7 },
            ),
            'vorn',
            in_hand(<R.Akkuschrauber mass={0.7} />),
          ],
          [
            'kind-2',
            950,
            955,
            tut(GESTE.zeigen('links'), { braue: 0.8, auf: 0.5, winkel: 0.4 }, 0, 5, {
              blick_y: -0.9,
            }),
          ],
          [
            'sparkassenleitung',
            1165,
            945,
            tut(GESTE.klatschen, { braue: 0.8, lid: 0.35, winkel: 0.8, auf: 0.2 }, 0, -7, {
              blick_y: -0.8,
            }),
          ],
        ]}
      />
    </Wiesenblick>
  </Blick>
);
const KLOPFT = [0.45, 0.8, 1.15];
/** Hand ausgeholt (1) oder am Brett (0) */
const klopft = (t) =>
  t > 1.2 ? 0 : 1 - Math.max(...KLOPFT.map((ab) => Math.exp(-(((t - ab) / 0.07) ** 2))));
const Klopfprobe = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[1205, 640, 960]} x={1100} y={690} hoehe={520}>
      <Wiesenblick />
      <Flaeche>
        <path d="M1130 -20H1960V1100H1130Z" fill="#121212" stroke="#000" strokeWidth={8} />
        <path d="M1144 -20V1100" stroke={M.S.kante} strokeWidth={6} />
        {w(true, (t) => KLOPFT.some((ab) => t > ab && t < ab + 0.26)) && (
          <path
            d="M1130 610l-26 -12M1130 640l-34 0M1130 668l-26 14"
            stroke="#e6dcc0"
            strokeWidth={7}
            strokeLinecap="round"
          />
        )}
        <path d="M1400 420L1960 414M1400 760L1960 768" stroke="#2e2e2e" strokeWidth={5} />
      </Flaeche>
      <F
        n="handwerkerin"
        blick="rechts"
        licht={TAG}
        x={1012}
        y={960}
        basis={560}
        pose={{
          oberarm_nah: w(66, (t) => 66 - klopft(t) * 6 - zug(t, 2.05, 2.7, 0, 34)),
          unterarm_nah: w(30, (t) => 30 + klopft(t) * 26),
          hand_form_nah: 'faust',
          kopf: -8,
          gesicht: { braue: -0.4, lid: 0.25, winkel: -0.4 },
        }}
      />
      <M.Helfer
        x={1372}
        y={985}
        hoehe={560}
        haltung={{
          al: [w(66, (t) => zug(t, 1.6, 2.1, 8, 66)), w(4, (t) => zug(t, 1.6, 2.1, 0, 4))],
          ar: [-8, 0],
        }}
        seite={-0.7}
      />
      {KLOPFT.map((ab) => (
        <Knallwort
          key={ab}
          ab={ab}
          dauer={0.26}
          text="pock"
          x={1010}
          y={560}
          groesse={64}
          dreh={-8}
          farbe="#e6dcc0"
        />
      ))}
    </Blick>
  );
};

/* ---------- 5. Backstage ---------- */

const Backstage = ({ nacht, draussen, children }) => (
  <>
    <R.Zelt nacht={nacht}>
      {draussen ?? (
        <>
          <Wiesenblick zeit={nacht ? 'nacht' : 'tag'} />
          <Kleine x={1470} y={720} mass={0.24} zeit={nacht ? 'nacht' : 'tag'} />
        </>
      )}
    </R.Zelt>
    {children}
  </>
);
const Einzug = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  const gang = (t) => (t < 3.1 ? { ...marsch(t, 16, 0.5) } : {});
  const traegt = (h) =>
    w(h, (t) => ({ ...h, ...(({ bl, br }) => (bl ? { bl, br } : {}))(gang(t)) }));
  return (
    <Blick {...GANZ}>
      <Backstage>
        <R.Sofa hoch={'weg'} x={330} y={850} mass={0.95} />
        <R.Bierkasten hoch={'weg'} x={690} y={865} mass={0.8} />
        <Gruppe
          x={w(0, (t) => (hoch ? 420 : 760) * (1 - klemme(t / 3.1)))}
          y={w(0, (t) => (t < 3.1 ? -5 * Math.abs(Math.sin((Math.PI * t) / 0.5)) : 0))}
        >
          <M.Helfer
            hoch={{ x: 835, y: 790, hoehe: 330 }}
            x={1070}
            y={890}
            hoehe={430}
            haltung={traegt({ al: [6, 0], ar: [-6, 0], bl: [16, 6], br: [-12, 6] })}
          />
          <M.Helfer
            hoch={{ x: 1180, y: 790, hoehe: 330 }}
            x={1660}
            y={890}
            hoehe={430}
            haltung={traegt({ al: [6, 0], ar: [-6, 0], bl: [16, 6], br: [-12, 6] })}
          />
          <M.Saenfte hoch={{ x: 1005, y: 765, mass: 0.6 }} x={1365} y={850} mass={0.78} />
          <M.Helfer
            hoch={{ x: 760, y: 855, hoehe: 380 }}
            x={980}
            y={975}
            hoehe={480}
            haltung={traegt({ al: [30, -60], ar: [-34, 44], bl: [14, 6], br: [-10, 6] })}
          />
          <M.Helfer
            hoch={{ x: 1230, y: 855, hoehe: 380 }}
            x={1750}
            y={975}
            hoehe={480}
            haltung={traegt({ al: [34, -44], ar: [-30, 60], bl: [14, 6], br: [-10, 6] })}
          />
        </Gruppe>
        <Leute
          hoch={{
            blick: 'hinten',
            basis: 330,
            bezug: 1070,
            pose: 'stehen',
            platz: {
              schlagzeuger: [735, 1070],
              bassistin: [875, 1062],
              saengerin: [1025, 1070],
              gitarrist: [1180, 1070],
            },
          }}
          licht={TAG}
          blick="rechts"
          basis={440}
          bezug={960}
          liste={[
            ['schlagzeuger', 190, 930, { gesicht: STAUNEN }],
            ['bassistin', 340, 950, { oberarm_nah: 20, unterarm_nah: 90, gesicht: STAUNEN }],
            ['saengerin', 500, 965, { gesicht: { braue: 0.8 } }],
            [
              'gitarrist',
              660,
              985,
              {
                oberarm_nah: 30,
                unterarm_nah: 110,
                oberarm_fern: 34,
                unterarm_fern: 100,
                kopf: 10,
                gesicht: STAUNEN,
              },
            ],
          ]}
        />
      </Backstage>
    </Blick>
  );
};
const Bretterboden = () => (
  <Flaeche>
    <rect x={-20} y={-20} width={1960} height={1120} fill="#6b5235" />
    {[90, 260, 420, 600, 770, 950].map((b, i) => (
      <path key={b} d={`M-20 ${b}L1940 ${b + (i % 2 ? 8 : -6)}`} stroke="#463522" strokeWidth={8} />
    ))}
    {[
      [300, 90],
      [1240, 90],
      [760, 260],
      [1600, 260],
      [420, 420],
      [1120, 420],
      [240, 600],
      [1420, 600],
      [880, 770],
      [1700, 770],
      [520, 950],
    ].map(([a, b]) => (
      <path key={`${a}${b}`} d={`M${a} ${b}v170`} stroke="#463522" strokeWidth={6} />
    ))}
    {[
      [200, 180],
      [980, 170],
      [1500, 510],
      [640, 690],
      [1250, 860],
      [330, 860],
    ].map(([a, b]) => (
      <path
        key={`${a}m${b}`}
        d={`M${a} ${b}q60 -14 130 4M${a + 20} ${b + 18}q50 -8 90 2`}
        fill="none"
        stroke="#5a4329"
        strokeWidth={6}
        strokeLinecap="round"
      />
    ))}
  </Flaeche>
);
const DreiHuellen = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    <Flaeche>
      <path d="M430 -20H1490L1470 130L450 138Z" fill="#121212" stroke="#000" strokeWidth={8} />
      <path d="M470 116L1450 108" stroke={M.S.kante} strokeWidth={5} />
      <path d="M-20 -20H300L250 150L-20 200Z" fill="#6a2a3a" stroke={L} strokeWidth={6} />
    </Flaeche>
    <M.Huelle
      hoch={{ x: 800, y: 330, mass: 0.7 }}
      x={370}
      y={590}
      wer="vince"
      dreh={-16}
      mass={1.2}
    />
    <M.Huelle
      hoch={{ x: 1125, y: 350, mass: 0.7 }}
      x={1590}
      y={590}
      wer="slim"
      dreh={20}
      mass={1.2}
      hand={false}
    />
    <M.Huelle
      hoch={{ x: 935, y: 800, mass: 0.76 }}
      x={920}
      y={640}
      wer="ricky"
      dreh={3}
      mass={1.3}
      mund={0.35}
    />
    <Fundstueck
      hoch={{ x: 1200, y: 960 }}
      name="kassette"
      x={1790}
      y={170}
      mass={0.6}
      hell={0.9}
      dreh={14}
      flach={1}
    />
  </Blick>
);
const DieHand = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    <M.Hand
      hoch={{ x: 925, y: 610, mass: 3.3 }}
      x={940}
      y={620}
      mass={4.4}
      dreh={-8}
      flach={0.85}
    />
    <R.Bierkasten hoch={{ x: 820, y: 280, mass: 1.6 }} x={330} y={420} mass={2.2} />
    <R.Flasche hoch={{ x: 1080, y: 920, mass: 1.7 }} x={1480} y={330} mass={2} liegt dreh={12} />
  </Blick>
);
const Schrubben = () => {
  const w = useImFilm();
  const fegt = (g, phase = 0) => w(g, (t) => g + 13 * Math.sin(t * 5.4 + phase));
  return (
    <Blick hoch={[930, 540, 1080]} x={890} y={700} hoehe={760}>
      <Backstage>
        <M.Saenfte hoch={'weg'} x={1500} y={800} mass={0.62} offen />
        <R.Sofa hoch={'weg'} x={330} y={820} mass={0.9} />
        <Leute
          hoch={{
            platz: { schlagzeuger: [745, 850], gitarrist: [1130, 850], bassistin: [935, 830] },
          }}
          licht={TAG}
          blick="vorn"
          basis={430}
          bezug={940}
          liste={[
            [
              'schlagzeuger',
              610,
              850,
              tut(
                {
                  oberarm_rechts: 26,
                  unterarm_rechts: fegt(-40),
                  oberarm_links: 20,
                  unterarm_links: -70,
                  ...faust('rechts'),
                  ...faust('links'),
                },
                BETRETEN,
                0.6,
                7,
              ),
              'vorn',
              BESEN('rechts', 16),
            ],
            [
              'gitarrist',
              1230,
              850,
              tut(
                {
                  oberarm_links: 26,
                  unterarm_links: fegt(-40, 2),
                  oberarm_rechts: 20,
                  unterarm_rechts: -70,
                  ...faust('rechts'),
                  ...faust('links'),
                },
                BETRETEN,
                -0.6,
                -7,
              ),
              'vorn',
              BESEN('links', -16),
            ],
            [
              'bassistin',
              270,
              940,
              tut(
                { oberarm_rechts: 30, unterarm_rechts: fegt(-30, 4), ...faust('rechts') },
                BETRETEN,
                0.8,
                9,
              ),
              'vorn',
              BESEN('rechts', 18, 0.72),
            ],
          ]}
        />
        <M.Huelle
          hoch={{ x: 960, y: 935, mass: 0.8 }}
          x={900}
          y={930}
          wer="ricky"
          dreh={84}
          flach={0.42}
          mass={1.15}
          mund={0.3}
        />
        <F
          hoch={{ x: 735, y: 1045 }}
          n="saengerin"
          blick="rechts"
          licht={TAG}
          x={430}
          y={1010}
          basis={470}
          pose={{
            rumpf: 20,
            oberarm_nah: fegt(50, 1),
            unterarm_nah: 30,
            oberarm_fern: 40,
            unterarm_fern: 20,
            hand_form_nah: 'faust',
            kopf: 8,
            gesicht: { ...NEUGIER, blick_y: 0.8 },
          }}
          haelt={{ hand: 'hand_nah', inhalt: <Besen x={26} y={92} dreh={-24} mass={0.62} /> }}
        />
      </Backstage>
    </Blick>
  );
};
const DieFalte = () => (
  <Blick {...GANZ}>
    <Bretterboden />
    <M.Huelle hoch={{ x: 1165 }} x={900} y={1230} wer="ricky" dreh={-14} mass={3.7} mund={0.55} />
  </Blick>
);

/* ---------- 6. Es fehlt an Luft ---------- */

const Panik = () => {
  const w = useImFilm();
  // Alle suchen, wühlen und rennen im selben Takt
  const takt = (t) => Math.sin(t * 7.2);
  const wuehlt = w('suchen', (t) => ({
    al: [40 + 16 * takt(t), -70 - 22 * takt(t)],
    ar: [-40 + 16 * takt(t), 70 - 22 * takt(t)],
    bl: [8, 0],
    br: [-8, 0],
    neig: 16 + 3 * takt(t),
  }));
  const rennt = w('rennen', (t) => ({
    al: [58 * takt(t), -92],
    ar: [58 * takt(t), -92],
    bl: [42 * takt(t), 24 + 34 * Math.max(0, -takt(t))],
    br: [42 * takt(t), -24 - 34 * Math.max(0, takt(t))],
    neig: 10,
  }));
  const kniet = w('knien', (t) => ({
    al: [22 + 20 * takt(t), -30],
    ar: [-22 + 20 * takt(t), 30],
    bl: [62, -122],
    br: [-62, 122],
    tiefer: 128,
    neig: 6 + 4 * takt(t),
  }));
  return (
    <Blick {...GANZ}>
      <Backstage>
        <R.Sofa hoch={'weg'} x={350} y={840} mass={1} />
        <M.Helfer hoch={'weg'} x={150} y={880} hoehe={450} haltung={kniet} mund={0} seite={0.6} />
        <M.Helfer
          hoch={'weg'}
          x={560}
          y={900}
          hoehe={450}
          haltung={kniet}
          mund={0}
          spiegeln
          seite={0.6}
        />
        <M.Kiste hoch={{ x: 830, y: 850, mass: 0.85 }} x={900} y={890} mass={0.95} text="Nebel" />
        <M.Helfer
          hoch={{ x: 715, y: 890, hoehe: 410 }}
          x={760}
          y={945}
          hoehe={460}
          haltung={wuehlt}
          mund={0.6}
          wer="Helfer"
          seite={0.5}
        />
        <M.Kiste hoch={'weg'} x={1780} y={960} mass={0.95} text="Luft" />
        <M.Helfer
          hoch={'weg'}
          x={1610}
          y={975}
          hoehe={460}
          haltung={wuehlt}
          mund={0.8}
          wer="Helfer"
          seite={0.5}
        />
        <Gruppe x={w(0, (t) => 250 - 135 * t)}>
          <M.Helfer
            hoch={{ x: 1130, y: 830, hoehe: 390 }}
            x={1370}
            y={880}
            hoehe={450}
            haltung={rennt}
            mund={1}
            wer="Helfer"
            seite={-0.6}
            spiegeln
          />
        </Gruppe>
        <Gruppe x={w(0, (t) => 330 - 175 * t)}>
          <M.Helfer
            hoch={{ x: 930, y: 1050, hoehe: 520 }}
            x={1130}
            y={1000}
            hoehe={520}
            haltung={rennt}
            mund={1}
            wer="Helfer"
            spiegeln
            seite={0.6}
          />
        </Gruppe>
      </Backstage>
    </Blick>
  );
};
const LeereKiste = () => {
  const hoch = useFormat() === 'hoch';
  const w = useImFilm();
  // Erst taucht der mittlere Kopf auf, dann die beiden anderen
  const kommt = (ab, weg) => w(0, (t) => weg * (1 - feder(t - ab, 10, 12)));
  const rand = hoch ? 'M712 96L1210 88L1222 884L700 896Z' : 'M330 120L1590 104L1620 900L300 916Z';
  return (
    <Blick {...GANZ}>
      <Flaeche>
        <rect x={-20} y={-20} width={1960} height={1120} fill="#4c5a3c" />
        <path
          d="M960 -20L700 -20L900 500ZM1300 -20L1940 300L1100 500ZM-20 500L-20 900L800 560Z"
          fill="#3b4730"
        />
      </Flaeche>
      <Gruppe y={kommt(0, -500)}>
        <M.HelferKopf
          wer="Zweiter Helfer"
          hoch={{ y: 470, mass: 1.15 }}
          x={960}
          y={560}
          mass={1.5}
          mund={0.9}
          dreh={0}
        />
      </Gruppe>
      <Gruppe x={kommt(0.75, -520)}>
        <Ort hoch={{ x: 745, y: 760, dreh: 40, mass: 0.62 }} x={470} y={520} dreh={52}>
          <M.HelferKopf wer="Dritter Helfer" x={0} y={0} mass={1.4} mund={0.3} />
        </Ort>
      </Gruppe>
      <Gruppe x={kommt(0.75, 520)}>
        <Ort hoch={{ x: 1175, y: 760, dreh: -40, mass: 0.62 }} x={1450} y={520} dreh={-52}>
          <M.HelferKopf x={0} y={0} mass={1.4} mund={w(0.3, () => 0)} />
        </Ort>
      </Gruppe>
      <Flaeche>
        <path
          fillRule="evenodd"
          d={`M-20 -20H1940V1100H-20Z${rand}`}
          fill="#121212"
          stroke="#000"
          strokeWidth={10}
        />
        <path d={rand} fill="none" stroke={M.S.kante} strokeWidth={8} />
        <path
          d={
            hoch
              ? 'M640 -20L712 96M1280 -20L1210 88M640 1000L700 896M1280 1000L1222 884'
              : 'M-20 -20L330 120M1940 -20L1590 104M-20 1100L300 916M1940 1100L1620 900'
          }
          stroke="#373737"
          strokeWidth={6}
        />
        <path
          d="M60 300L280 330M70 700L262 690M1680 320L1900 280M1700 700L1890 720M700 960L710 1080M1200 950L1210 1080"
          stroke="#2e2e2e"
          strokeWidth={6}
        />
      </Flaeche>
      {(hoch || w(true, () => false)) && (
        <Knallwort
          ab={0.35}
          dauer={9}
          text="Leer!"
          x={960}
          y={985}
          groesse={120}
          farbe="#f3f3f3"
          dreh={-2}
        />
      )}
    </Blick>
  );
};
const MuffsKommen = () => {
  const w = useImFilm();
  const { t, film } = useLage();
  const lang = 2.6;
  const h = film ? huschen(Math.min(t, 0.9), 0.72) : { x: 0 };
  const hz = huschen(0.9, 0.72).x;
  const k = film ? kriechen(Math.min(t, lang * 2), 0.74) : { x: 0 };
  const kz = kriechen(lang * 2, 0.74).x;
  return (
    <Blick hoch={[1230, 560, 1000]} x={1300} y={700} hoehe={640}>
      <Backstage>
        {film && <Sabberspur x1={1960} x2={1660 + kz - k.x} y={884} />}
        <Gruppe x={film ? kz - k.x : 0}>
          <Breit
            hoch={{ x: 1350, y: 890, mass: 0.6 }}
            tag
            bild="selbstzufrieden_halb_links"
            x={1520}
            y={880}
            mass={0.74}
            quetsch={w(1, () => k.quetsch)}
          />
        </Gruppe>
        <Gruppe x={film ? hz - h.x : 0}>
          <Klein
            hoch={{ x: 1200, y: 1010, mass: 0.6 }}
            tag
            bild="selbstzufrieden_halb_links"
            x={1190}
            y={950}
            mass={0.72}
            quetsch={w(1, () => (t < 0.9 ? h.quetsch : 1))}
          />
        </Gruppe>
        <F
          hoch={{ x: 1020, y: 920, basis: 430 }}
          n="pinkfigur"
          blick="rechts"
          licht={TAG}
          x={850}
          y={960}
          basis={500}
          pose={{ gesicht: STAUNEN }}
        />
      </Backstage>
    </Blick>
  );
};
const Socken = () => (
  <Blick hoch={[1200, 690, 820]} x={1210} y={800} hoehe={420}>
    <Backstage>
      <Breit
        hoch={{ x: 1235, y: 900, mass: 0.8 }}
        tag
        bild="stimmt_zu_halb_links"
        x={1370}
        y={960}
        mass={1.12}
      />
      <Klein
        hoch={{ x: 1095, y: 1025, mass: 0.72 }}
        tag
        bild="meckert_halb_links"
        x={970}
        y={970}
        mass={0.85}
      />
    </Backstage>
  </Blick>
);
const BesenBlick = () => (
  <Blick hoch={[820, 600, 960]} x={820} y={620} hoehe={430}>
    <Backstage>
      <Leute
        hoch={{
          basis: 480,
          platz: {
            gitarrist: [615, 890],
            schlagzeuger: [1025, 890],
            saengerin: [745, 985],
            bassistin: [895, 985],
          },
        }}
        licht={TAG}
        blick="vorn"
        basis={540}
        bezug={960}
        liste={[
          ['gitarrist', 560, 950],
          ['saengerin', 745, 970],
          ['bassistin', 925, 965],
          ['schlagzeuger', 1110, 950],
        ].map(([n, x, y], i) => [
          n,
          x,
          y,
          tut(
            { oberarm_rechts: 24, unterarm_rechts: -96, ...faust('rechts') },
            { braue: 1, lid: 0.45, blick_y: 1, winkel: -0.9 },
            [0.4, -0.3, 0.3, -0.4][i],
            [6, -5, 7, -6][i],
          ),
          'vorn',
          BESEN('rechts', 2, 0.8, 232),
        ])}
      />
    </Backstage>
  </Blick>
);
const Leise = () => (
  <Blick hoch={[955, 690, 660]} x={960} y={620} hoehe={330}>
    <Backstage>
      <M.Helfer
        hoch={{ x: 1125, y: 900 }}
        x={1270}
        y={960}
        hoehe={560}
        haltung="stehen"
        seite={-0.8}
      />
      <F
        hoch={'weg'}
        n="handwerkerin"
        blick="rechts"
        licht={TAG}
        x={640}
        y={930}
        basis={560}
        pose={{ gesicht: { braue: 0.5 } }}
      />
      <F
        n="pinkfigur"
        licht={TAG}
        x={945}
        y={920}
        basis={620}
        pose={tut(
          { oberarm_rechts: 26, unterarm_rechts: 90, oberarm_links: 26, unterarm_links: 90 },
          { braue: 0.8, auf: 0.25, winkel: 0.1 },
          0.5,
          5,
        )}
      />
    </Backstage>
  </Blick>
);
const Landluft = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[960, 600, 980]} x={960} y={655} hoehe={650}>
      <Backstage>
        <M.Helfer
          hoch={{ x: 1130 }}
          x={1180}
          y={960}
          hoehe={600}
          haltung={{
            al: [22, 0],
            ar: [-22, 0],
            neig: w(
              -14,
              (t) => zug(t, 0.1, 0.7, 0, -14) + (t > 0.7 && t < 1.2 ? 1.5 * Math.sin(t * 40) : 0),
            ),
          }}
          wer="Helfer"
          mund={0}
          seite={-0.8}
        />
        <F
          hoch={{ x: 785 }}
          n="baeuerin"
          blick="rechts"
          licht={TAG}
          x={720}
          y={960}
          basis={560}
          pose={{
            oberarm_nah: -14,
            unterarm_nah: 96,
            kopf: -4,
            gesicht: { braue: 0.6, winkel: 0.9, auf: 0.15 },
          }}
        />
        <Versatz dx={50}>
          <Flaeche>
            <path
              d="M800 800q26 -34 52 -8t50 -14M806 710q30 -34 60 -6t62 -16M820 620q30 -30 58 -4t56 -14"
              fill="none"
              stroke="#8f9a4a"
              strokeWidth={8}
              strokeLinecap="round"
            />
          </Flaeche>
        </Versatz>
      </Backstage>
    </Blick>
  );
};
/** Drei gleiche Münder in Panik, davor die Bassistin */
const KeineLuft = () => {
  const w = useImFilm();
  const bebt = (g) => w(g, (t, { saetze }) => g + (t < saetze[0][4] ? 3 * Math.sin(t * 38) : 0));
  const panik = w('Dritter Helfer', (t, { saetze }) =>
    t < saetze[1][3] ? 'Dritter Helfer' : 'Helfer',
  );
  return (
    <Blick hoch={[960, 600, 1000]} x={960} y={620} hoehe={620}>
      <Backstage>
        <M.HelferKopf
          hoch={{ x: 1235, y: 560, mass: 0.8 }}
          x={1440}
          y={640}
          mass={1.2}
          mund={1}
          wer={panik}
          seite={-0.6}
          dreh={bebt(7)}
        />
        <M.HelferKopf
          hoch={{ x: 1155, y: 640, mass: 1 }}
          x={1210}
          y={690}
          mass={1.35}
          mund={1}
          wer={panik}
          seite={-0.6}
          dreh={bebt(-3)}
        />
        <M.HelferKopf
          hoch={{ x: 1035, y: 760, mass: 1.2 }}
          x={950}
          y={760}
          mass={1.5}
          mund={1}
          wer={panik}
          seite={-0.6}
          dreh={bebt(-9)}
        />
        <F
          hoch={{ x: 755, y: 1110, basis: 660 }}
          n="bassistin"
          blick="rechts"
          licht={TAG}
          x={560}
          y={1150}
          basis={820}
          pose={{ kopf: -5, gesicht: { braue: 0.9, lid: 0.15, auf: 0.25 } }}
        />
      </Backstage>
    </Blick>
  );
};
const Kostprobe = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[960, 600, 1000]} x={960} y={640} hoehe={600}>
      <Backstage>
        <M.Helfer
          hoch={'weg'}
          x={1430}
          y={930}
          hoehe={560}
          haltung="halten"
          mund={w(0.8, () => 0)}
          seite={-0.5}
        />
        <M.Helfer
          hoch={{ x: 1230 }}
          x={1250}
          y={950}
          hoehe={580}
          haltung="stehen"
          wer="Zweiter Helfer"
          mund={1}
          seite={-0.4}
        />
        <M.Helfer
          hoch={{ x: 1050 }}
          x={1000}
          y={965}
          hoehe={600}
          haltung={{
            al: [
              w(48, (t) => zug(t, 0.45, 0.85, 96, 48)),
              w(160, (t) => zug(t, 0.45, 0.85, 40, 160)),
            ],
            ar: [-12, 0],
            neig: 4,
          }}
          wer={w('Helfer', (t) => (t > 1.4 ? 'Helfer' : undefined))}
          mund={w(0.4, (t) => (t < 0.75 ? 0 : 0.35 * Math.abs(Math.sin(t * 11))))}
          seite={-0.6}
        />
        <F
          hoch={{ x: 770 }}
          n="bassistin"
          blick="rechts"
          licht={TAG}
          x={610}
          y={970}
          basis={560}
          pose={{
            oberarm_nah: 14,
            unterarm_nah: 88,
            gesicht: { braue: 0.9, lid: 0.15, auf: 0.25 },
          }}
          haelt={{ hand: 'hand_nah', inhalt: <Besen y={130} dreh={4} mass={0.7} /> }}
        />
        <Versatz dx={40}>
          <Flaeche>
            <path
              d="M790 420q30 -26 60 -4t60 -4M770 470q24 -20 46 -2t40 -4"
              fill="none"
              stroke="#e6dcc0"
              strokeWidth={7}
              strokeLinecap="round"
            />
          </Flaeche>
        </Versatz>
      </Backstage>
    </Blick>
  );
};

/* ---------- 7. Der Tankwagen ---------- */

/** Das Backstage-Zelt von außen, offener Eingang rechts; Nullpunkt unten in der Mitte */
const ZeltAussen = imFormat(({ x, y, mass }) => {
  const st = { stroke: L, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <Ort {...{ x, y, mass }}>
      <Flaeche>
        <path d="M-330 6L300 0L330 18L-300 28Z" fill="#141a10" />
        <path d="M-300 4L-292 -210L286 -214L292 0Z" fill="#4c5a3c" {...st} />
        <path d="M150 -4L160 -190Q205 -214 250 -190L262 -4Z" fill="#23291c" {...st} />
        <path d="M160 -190Q140 -110 118 -84L132 -78L150 -4Z" fill="#5b6a45" {...st} />
        <path
          d="M-330 -196Q-160 -250 -30 -366Q110 -252 322 -200L290 -176L-300 -172Z"
          fill="#5b6a45"
          {...st}
        />
        <path
          d="M-30 -360Q-60 -260 -90 -178M-30 -360Q30 -260 80 -180"
          fill="none"
          {...st}
          stroke="#3b4730"
          strokeWidth={9}
        />
        <path
          d="M-180 -166L-176 -10M-40 -168L-38 -12M80 -168L84 -14"
          fill="none"
          {...st}
          stroke="#3b4730"
          strokeWidth={8}
        />
        <path d="M-30 -366L-30 -416" {...st} strokeWidth={9} />
        <path
          d="M-28 -414Q10 -424 34 -404Q8 -396 -28 -390Z"
          fill="#E9B628"
          {...st}
          strokeWidth={4}
        />
        <path
          d="M-300 -180L-380 10M288 -182L372 6"
          fill="none"
          {...st}
          stroke="#c79a45"
          strokeWidth={4}
        />
      </Flaeche>
    </Ort>
  );
});
const Rueckwaerts = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  return (
    <Blick {...GANZ}>
      <Wiesenblick>
        <Kleine hoch={{ x: 1130, y: 700, mass: 0.15 }} x={1500} y={735} mass={0.34} />
        <ZeltAussen hoch={{ x: 735, y: 780, mass: 0.6 }} x={235} y={860} mass={0.98} />
        <Gruppe
          x={w(0, (t) => (hoch ? 520 : 1150) * (1 - klemme((t - 0.3) / 3.7)) ** 1.25)}
          y={w(0, (t) => (t < 4 ? 1.6 * Math.sin(t * 30) : 0))}
        >
          <R.Tankwagen hoch={{ x: 985, y: 860, mass: 0.6 }} x={1010} y={890} mass={0.96} />
        </Gruppe>
        <Leute
          hoch={{
            basis: 300,
            platz: {
              buergermeister: [1010, 965],
              oma: [1100, 970],
              baecker: [1190, 965],
              pinkfigur: [1050, 1050],
              lehrer: [1160, 1055],
            },
          }}
          licht={TAG}
          blick="vorn"
          basis={360}
          bezug={1000}
          liste={[
            ['buergermeister', 1560, 930, tut(GESTE.arme_zu, NEUGIER, -0.8, -5)],
            ['oma', 1650, 940, tut(GESTE.hand_am_mund, NEUGIER, -0.7, 4)],
            ['baecker', 1745, 932, tut(GESTE.huefte('links'), STAUNEN, -0.8, 0)],
            ['pinkfigur', 1600, 1035, 'stehen', 'hinten'],
            ['lehrer', 1710, 1040, 'breit', 'hinten'],
          ]}
        />
        <F
          hoch={{ x: 755, y: 1000, basis: 360 }}
          n="gitarrist"
          blick="rechts"
          licht={TAG}
          x={400}
          y={1000}
          basis={400}
          pose={{
            oberarm_nah: w(104, (t) => (t < 4 ? 96 + 16 * Math.sin(t * 6) : 108)),
            unterarm_nah: w(12, (t) => (t < 4 ? 30 + 30 * Math.sin(t * 6) : 6)),
            oberarm_fern: w(84, (t) => (t < 4 ? 90 + 16 * Math.sin(t * 6) : 104)),
            unterarm_fern: w(16, (t) => (t < 4 ? 30 + 30 * Math.sin(t * 6) : 6)),
            gesicht: FREUDE,
          }}
        />
        <Fundstueck
          hoch={{ x: 890, y: 1040 }}
          name="gummihuhn"
          x={860}
          y={1010}
          mass={0.42}
          hell={0.85}
        />
        <Fundstueck
          hoch={'weg'}
          name="code-zettel"
          x={1240}
          y={1030}
          mass={0.42}
          hell={0.85}
          dreh={-8}
        />
      </Wiesenblick>
    </Blick>
  );
};
const DannPusteIch = () => (
  <Blick hoch={[965, 610, 720]} x={960} y={570} hoehe={380}>
    <Wiesenblick />
    <R.Tankwagen x={1010} y={1085} mass={1.7} />
    <F
      hoch={{ x: 1095 }}
      n="feuerwehrfrau"
      blick="links"
      licht={TAG}
      x={1180}
      y={960}
      basis={570}
      pose={{
        oberarm_nah: 30,
        unterarm_nah: 104,
        hand_form_nah: 'daumen',
        gesicht: { braue: 0.5, winkel: 0.8, auf: 0.2 },
      }}
    />
    <F
      hoch={{ x: 835 }}
      n="schlagzeuger"
      blick="rechts"
      licht={TAG}
      x={740}
      y={960}
      basis={540}
      pose={{ oberarm_nah: 20, unterarm_nah: 96, gesicht: { braue: 0.9, auf: 0.25 } }}
    />
  </Blick>
);
const Weinprobe = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[960, 650, 900]} x={960} y={600} hoehe={560}>
      <Backstage>
        <M.HelferKopf
          hoch={{ x: 1055, y: 740, mass: 1.4 }}
          x={1090}
          y={760}
          mass={1.7}
          wer="Helfer"
          mund={0}
          seite={-0.8}
          dreh={w(-7, (t) => (t < 1.3 ? -7 - 5 * Math.sin(t * 5) : -3))}
        />
        <Gruppe dreh={w(0, (t) => (t < 1.3 ? 1.6 * Math.sin(t * 5) : 0))} um={[500, 1100]}>
          <R.Schlauch
            hoch={{ d: 'M640 1100Q690 900 770 760T850 640', ende: [850, 640], b: 46, dreh: -40 }}
            d="M200 1100Q300 860 520 740T770 640"
            ende={[770, 640]}
            dreh={-16}
            b={56}
          />
        </Gruppe>
      </Backstage>
    </Blick>
  );
};
/** Die Feuerwehrfrau hält den Schlauch, der Helfer zeigt nur knapp auf die Hülle */
const WoIstDasVentil = () => (
  <Blick hoch={[945, 580, 1000]} x={960} y={715} hoehe={590}>
    <Backstage>
      <M.Helfer
        hoch={{ x: 1140, y: 900 }}
        x={1330}
        y={930}
        hoehe={490}
        haltung={{ ar: [-12, 0], al: [34, -8] }}
        wer="Helfer"
        mund={0}
        seite={-0.7}
      />
      <F
        hoch={{ x: 740 }}
        n="saengerin"
        blick="rechts"
        licht={TAG}
        x={620}
        y={930}
        basis={530}
        pose={{ oberarm_nah: 24, unterarm_nah: 88, kopf: 6, gesicht: { braue: 0.8, auf: 0.3 } }}
      />
      <F
        hoch={{ x: 920 }}
        n="feuerwehrfrau"
        blick="rechts"
        licht={TAG}
        x={900}
        y={930}
        basis={530}
        pose={{
          oberarm_nah: 26,
          unterarm_nah: 62,
          hand_form_nah: 'faust',
          kopf: 4,
          gesicht: { braue: 0.7, winkel: -0.3, auf: 0.1 },
        }}
      />
      <R.Schlauch
        hoch={{ d: 'M600 1100Q760 1010 870 890T1005 706', ende: [1005, 706] }}
        d="M380 1100Q640 1010 800 900T985 706"
        ende={[985, 706]}
        dreh={-24}
        b={34}
      />
      <M.Huelle
        hoch={{ x: 1000, y: 1010, mass: 0.75 }}
        x={1130}
        y={985}
        wer="ricky"
        dreh={86}
        flach={0.4}
        mass={1.05}
      />
    </Backstage>
  </Blick>
);
/** Vorn schauen alle woandershin, hinten kniet der Helfer hinter der Hülle */
const AlleSchauenWeg = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[960, 540, 1080]} x={960} y={650} hoehe={720}>
      <Backstage>
        <M.Helfer
          hoch={{ x: 1000, y: 745, hoehe: 340 }}
          x={985}
          y={800}
          hoehe={400}
          haltung={w('knien', (t) => ({
            al: [22 + 12 * Math.sin(t * 9), -30],
            ar: [-22 + 12 * Math.sin(t * 9), 30],
            bl: [62, -122],
            br: [-62, 122],
            tiefer: 128,
            neig: 6 + 3 * Math.sin(t * 4.5),
          }))}
        />
        <R.Schlauch
          hoch={{ d: 'M1300 880Q1210 850 1130 820T1020 770' }}
          d="M1960 1000Q1500 960 1240 870T1010 800"
          b={26}
        />
        <M.Huelle
          hoch={{ x: 975, y: 785, mass: 0.66 }}
          x={985}
          y={850}
          wer="ricky"
          dreh={w(
            86,
            (t) => 86 + (t > 2.2 ? 2.2 * Math.sin(t * 24) * Math.exp(-(t - 2.2) * 2.5) : 0),
          )}
          flach={0.5}
          mass={0.85}
        />
        <Leute
          hoch={{
            basis: 490,
            bezug: 1190,
            platz: {
              schlagzeuger: [745, 1120],
              saengerin: [900, 1240],
              feuerwehrfrau: [1205, 1240],
            },
          }}
          licht={TAG}
          basis={680}
          bezug={1190}
          liste={[
            [
              'saengerin',
              470,
              1190,
              { kopf: -6, gesicht: { braue: 0.9, blick_y: -0.7, rund: 0.6, auf: 0.12 } },
              'links',
            ],
            [
              'schlagzeuger',
              735,
              1220,
              {
                kopf: -5,
                gesicht: { braue: 1, blick_x: -0.7, blick_y: -0.9, rund: 0.6, auf: 0.12 },
              },
              'vorn',
            ],
            [
              'feuerwehrfrau',
              1400,
              1190,
              { kopf: -6, gesicht: { braue: 0.8, blick_y: -0.7, rund: 0.6, auf: 0.12 } },
              'rechts',
            ],
          ]}
        />
      </Backstage>
    </Blick>
  );
};
/** Praller Stiefel im Großformat, Sohle auf dem Nullpunkt; biss: Delle mit Zahnabdruck an der Spitze */
const Stiefel = imFormat(({ x, y, mass = 1, dreh = 0 }) => {
  const st = { stroke: '#000', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <Ort {...{ x, y, mass, dreh }}>
      <Flaeche>
        <path
          d="M-66 -196C-90 -140 -84 -60 -70 -14C-20 2 110 2 160 -14C186 -40 170 -92 118 -98C92 -100 74 -104 66 -120C76 -150 76 -176 62 -198C24 -212 -30 -210 -66 -196Z"
          fill="#121212"
          {...st}
        />
        <path
          d="M-66 -184C-80 -130 -76 -66 -64 -30M100 -86C130 -82 148 -66 150 -44"
          fill="none"
          {...st}
          stroke={M.S.kante}
          strokeWidth={7}
        />
        <path d="M-72 -16C-20 0 110 0 162 -16L158 6L30 8L24 24L-66 22Z" fill={M.S.weiss} {...st} />
        <path d="M-72 -168L66 -172L66 -154L-74 -150Z" fill={M.S.weiss} {...st} />
        <path
          d="M-10 -150L70 -96M20 -156L84 -112M-6 -110L52 -140M10 -86L74 -124"
          fill="none"
          {...st}
          stroke={M.S.weiss}
          strokeWidth={6}
        />
      </Flaeche>
    </Ort>
  );
});
const EinStiefel = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  const prall = w(1, (t) => (t < 0.35 ? 0.14 : 0.14 + 0.86 * feder(t - 0.35, 3.4, 9)));
  return (
    <Blick {...GANZ}>
      <Bretterboden />
      {/* Der Schlauch verschwindet unter der Hülle */}
      <R.Schlauch
        hoch={{ d: 'M1300 900Q1240 800 1230 640T1180 330' }}
        d="M1960 1010Q1640 960 1520 760T1340 400"
        b={50}
      />
      <M.Huelle
        hoch={{ x: 1130, y: 110, mass: 1.6 }}
        x={1330}
        y={210}
        wer="ricky"
        dreh={22}
        mass={2.4}
      />
      {/* Stiefel, der sich aufgerichtet hat */}
      <Gruppe mass={[1.12 - 0.12 * prall, prall]} um={hoch ? [850, 960] : [560, 900]}>
        <Stiefel hoch={{ x: 850, y: 960, mass: 1.75 }} x={560} y={900} mass={2.4} />
      </Gruppe>
      <Knallwort
        ab={0.35}
        dauer={1.1}
        hoch={{ x: 820, y: 470 }}
        text="Pffff"
        x={330}
        y={620}
        groesse={130}
        farbe="#f3f3f3"
      />
    </Blick>
  );
};
const BesenUebergabe = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[1160, 540, 1080]} x={1240} y={590} hoehe={620}>
      <Backstage
        draussen={
          <>
            <Wiesenblick />
            <Kleine x={1470} y={610} mass={0.3} />
            <Leute
              licht={TAG}
              basis={210}
              bezug={740}
              liste={dicht('luft-7e', 'neugier', {
                von: 1240,
                bis: 1700,
                reihen: [
                  [640, 32],
                  [670, 36],
                  [705, 40],
                  [745, 44],
                  [790, 50],
                ],
                klein: 0,
              })}
            />
          </>
        }
      >
        <F
          hoch={{ x: 1195, y: 1000, basis: 480 }}
          n="saengerin"
          blick="links"
          licht={TAG}
          x={1190}
          y={960}
          basis={600}
          pose={{
            oberarm_nah: w(58, (t) => zug(t, 0.1, 0.6, 20, 58)),
            unterarm_nah: w(26, (t) => zug(t, 0.1, 0.6, 60, 26)),
            hand_form_nah: 'faust',
            gesicht: { braue: 0.4, winkel: 0.7, auf: 0.2 },
          }}
          haelt={{
            hand: 'hand_nah',
            inhalt: <BesenF hoch={{ y: 120, mass: 0.76 }} y={150} mass={0.95} dreh={-3} />,
          }}
        />
        <M.Helfer
          hoch={{ x: 930, y: 1010, hoehe: 500 }}
          x={860}
          y={970}
          hoehe={620}
          haltung={{
            al: [10, 0],
            ar: [w(-70, (t) => zug(t, 0.4, 0.9, -8, -70)), w(10, (t) => zug(t, 0.4, 0.9, 0, 10))],
          }}
          seite={0.7}
        />
      </Backstage>
    </Blick>
  );
};

/* ---------- 8. Zwei Bühnen ---------- */

/** Menge vor der kleinen Bühne: gleiche Bühne wie `BuehneFern`, dicht davor */
const KonzertNacht = imFormat(({ x, y, mass, reihen = [0, 1, 2, 3, 4], band = true }) => (
  <>
    <BuehneFern {...{ x, y, mass, band }} zeit="nacht" />
    <Ort x={x - 960 * mass} y={y - 960 * mass} mass={mass}>
      <Menge licht="buehne_nacht" reihen={reihen} />
    </Ort>
  </>
));
const ZweiBuehnen = () => (
  <Blick {...GANZ}>
    <Wiesenblick zeit="nacht">
      <M.Megabuehne hoch={{ x: 965, y: 720, mass: 0.41 }} x={1390} y={870} mass={0.7} licht />
      <KonzertNacht hoch={{ x: 830, y: 960, mass: 0.19 }} x={400} y={820} mass={0.4} />
      <Klein hoch={{ x: 1110, y: 800, mass: 0.16 }} bild="hinten" x={1300} y={985} mass={0.2} />
      <Breit hoch={{ x: 1190, y: 808, mass: 0.17 }} bild="hinten" x={1420} y={990} mass={0.22} />
      <Fundstueck
        hoch={{ x: 1150, y: 1000 }}
        name="fischgraete"
        x={1010}
        y={1010}
        mass={0.4}
        hell={0.5}
        dreh={-9}
      />
      <Fundstueck hoch={'weg'} name="klopapier" x={1690} y={1020} mass={0.4} hell={0.5} />
    </Wiesenblick>
  </Blick>
);
const GutePlaetze = () => (
  <Blick hoch={[985, 640, 900]} x={960} y={720} hoehe={500}>
    <Wiesenblick zeit="nacht">
      <M.Megabuehne x={960} y={860} mass={1.05} licht />
      <Klein
        hoch={{ x: 845, y: 925, mass: 0.6 }}
        bild="selbstzufrieden_seite_rechts"
        x={760}
        y={935}
        mass={0.72}
      />
      <Breit
        hoch={{ x: 1080, y: 945, mass: 0.56 }}
        bild="eingenickt_seite_links"
        x={1160}
        y={940}
        mass={0.72}
      />
    </Wiesenblick>
  </Blick>
);
const seil = (punkte) => (
  <Flaeche>
    {punkte.map(([a, b, c, d]) => (
      <g key={c} fill="none" strokeLinecap="round">
        <path
          d={`M${a} ${b}Q${(a + c) / 2 + 14} ${(b + d) / 2} ${c} ${d}`}
          stroke="#000"
          strokeWidth={10}
        />
        <path
          d={`M${a} ${b}Q${(a + c) / 2 + 14} ${(b + d) / 2} ${c} ${d}`}
          stroke="#b9b9b9"
          strokeWidth={4}
        />
      </g>
    ))}
  </Flaeche>
);
const Aufstieg = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  /** Sie steigen nacheinander auf und schwanken dann im Wind */
  const steigt = (k) =>
    w([0, 0], (t) => [
      9 * Math.sin(t * 1.1 + k * 2),
      700 * (1 - klemme((t - 0.25 * k) / 2)) ** 2 + 8 * Math.sin(t * 1.5 + k),
    ]);
  const [v, r, l] = [steigt(1), steigt(0), steigt(2)];
  const an = (punkte) =>
    punkte.map(([a, b, c, d], i) => {
      const [dx, dy] = [v, r, l][i];
      return [a + dx, Math.min(b + dy, d - 6), c, d];
    });
  const [seileHoch, seileQuer] = [
    [
      [785, 420, 850, 690],
      [965, 560, 960, 690],
      [1135, 420, 1070, 690],
    ],
    [
      [500, 330, 640, 640],
      [960, 360, 960, 640],
      [1420, 330, 1290, 640],
    ],
  ];
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        {seil(an(hoch ? seileHoch : seileQuer))}
        <Gruppe x={v[0]} y={v[1]}>
          <M.Rocker
            hoch={{ x: 770, y: 270, mass: 0.55 }}
            x={390}
            y={370}
            mass={1.02}
            wer="vince"
            blick={[-1, -0.4]}
            dreh={-8}
            mund={0.4}
          />
        </Gruppe>
        <Gruppe x={l[0]} y={l[1]}>
          <M.Rocker
            hoch={{ x: 1155, y: 270, mass: 0.55 }}
            x={1540}
            y={370}
            mass={1.02}
            wer="slim"
            blick={[1, -0.6]}
            dreh={9}
            mund={0.4}
          />
        </Gruppe>
        <Gruppe x={r[0]} y={r[1]}>
          <M.Rocker
            hoch={{ x: 960, y: 420, mass: 0.72 }}
            x={960}
            y={395}
            mass={1.12}
            wer="ricky"
            blick={[0.2, -1]}
            mund={0.9}
          />
        </Gruppe>
        <M.Megabuehne hoch={{ y: 1060, mass: 0.4 }} x={960} y={1200} mass={0.62} licht />
        <R.Nebel y={990} von={250} bis={1680} />
        <Klein hoch={{ x: 890, y: 1055 }} bild="hinten" x={880} y={1070} mass={0.24} />
        <Breit hoch={{ x: 1015, y: 1055 }} bild="hinten" x={1010} y={1070} mass={0.27} />
      </Wiesenblick>
    </Blick>
  );
};
const VonOben = () => {
  const w = useImFilm();
  const baumelt = (k) => w(0, (t) => 3.5 * Math.sin(t * 1.6 + k));
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <Klein bild="selbstzufrieden_vorn" x={900} y={800} mass={0.2} />
        <Breit bild="gaehnt_vorn" x={1030} y={806} mass={0.22} />
        <Fundstueck hoch={{ x: 1170 }} name="ente" x={1330} y={860} mass={0.3} hell={0.5} />
        <Fundstueck
          hoch={{ x: 750 }}
          name="kassette"
          x={560}
          y={900}
          mass={0.3}
          hell={0.5}
          dreh={9}
        />
      </Wiesenblick>
      {/* Die Stiefel von Ricky Ventil, von hinten über ihn hinweg gesehen */}
      <Stiefel
        hoch={{ x: 750, y: 270, mass: 1.15 }}
        x={330}
        y={260}
        mass={1.7}
        dreh={12 + baumelt(0)}
      />
      <Stiefel
        hoch={{ x: 1120, y: 245, mass: 1.15 }}
        x={1450}
        y={240}
        mass={1.7}
        dreh={-6 + baumelt(1.3)}
      />
    </Blick>
  );
};
const DreiBlicke = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  // Geschnitten wird auf den, der spricht: erst alle drei, dann Vince Vakuum, dann Ricky Ventil
  const [um, mass] = w([[0, 0], 1], (t, { saetze, dauer }) => {
    if (t < saetze[1][3] - 0.12) return [hoch ? [540, 900] : [960, 420], 1 + 0.06 * (t / dauer)];
    if (t < saetze[2][3] - 0.12) return hoch ? [[60, 830], 1.7] : [[150, 640], 1.75];
    return hoch ? [[545, 1500], 1.45] : [[960, 760], 1.5];
  });
  const wippt = (k) => w(0, (t) => 10 * Math.sin(t * 1.3 + k * 2));
  return (
    <>
      <AbendHimmel />
      <Gruppe mass={mass} um={um}>
        <Gruppe y={wippt(1)}>
          <M.Rocker
            hoch={{ x: 270, y: 1290, mass: 1.75 }}
            x={360}
            y={1070}
            mass={2.1}
            wer="vince"
            blick={[-1, 0]}
            mund={0.35}
            dreh={-5}
            arme={[30, -30]}
          />
        </Gruppe>
        <Gruppe y={wippt(2)}>
          <M.Rocker
            hoch={{ x: 830, y: 1290, mass: 1.75 }}
            x={1580}
            y={1070}
            mass={2.1}
            wer="slim"
            blick={[1, -0.8]}
            mund={0}
            dreh={6}
            arme={[30, -30]}
          />
        </Gruppe>
        <Gruppe y={wippt(3)}>
          <M.Rocker
            hoch={{ x: 545, y: 1800, mass: 2.3 }}
            x={960}
            y={1120}
            mass={2.4}
            wer="ricky"
            blick={[0, -1]}
            mund={0.8}
            arme={[30, -30]}
          />
        </Gruppe>
      </Gruppe>
    </>
  );
};
const AbendHimmel = () => (
  <Blick x={960} y={250} hoehe={480}>
    <Wiesenblick zeit="nacht" />
  </Blick>
);

/* ---------- 9. Der Biss ---------- */

/** Von hinten über die Muffs hinweg: Er hält die Hand ans Ohr */
const NichtHoeren = () => {
  const w = useImFilm();
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        {seil([
          [840, 420, 790, 1100],
          [1080, 420, 1130, 1100],
        ])}
        <M.Rocker
          hoch={{ mass: 1.05 }}
          x={960}
          y={400}
          mass={1.2}
          wer="ricky"
          blick={[-1, -0.6]}
          mund={0.9}
          dreh={w(-5, (t) => -5 + 1.6 * Math.sin(t * 1.4))}
          arme={[w(172, (t) => zug(t, 0, 0.45, 60, 172)), -58]}
        />
        <Klein hoch={{ x: 755, y: 1035, mass: 0.42 }} bild="hinten" x={560} y={1020} mass={0.5} />
        <Breit
          hoch={{ x: 1150, y: 1050, mass: 0.44 }}
          bild="hinten"
          x={1430}
          y={1040}
          mass={0.62}
        />
      </Wiesenblick>
    </Blick>
  );
};
const KeineHaende = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[1010, 700, 760]} x={1000} y={790} hoehe={440}>
      <Wiesenblick zeit="nacht">
        <Breit
          hoch={{ x: 1040, y: 900, mass: 0.66 }}
          bild={w('ratlos_vorn', (t, { saetze }) =>
            t < saetze[1][3] - 0.7 ? 'gelangweilt_vorn' : 'ratlos_vorn',
          )}
          x={1190}
          y={965}
          mass={0.9}
        />
        <Klein
          hoch={{ x: 905, y: 1010, mass: 0.62 }}
          bild={w('ertappt_halb_rechts', (t, { saetze }) =>
            t < saetze[1][3] - 0.7 ? 'selbstzufrieden_vorn' : 'ertappt_halb_rechts',
          )}
          x={720}
          y={950}
          mass={0.8}
        />
      </Wiesenblick>
    </Blick>
  );
};
const Huhu = () => {
  const w = useImFilm();
  // Er hüpft, solange er ruft, und wird mit jedem Mal stiller
  const { film, t, saetze } = useLage();
  const ruft = film && saetze.some(([, wer, , von, bis]) => wer === KM && t > von - 0.1 && t < bis);
  const sprung = film ? (ruft ? Math.abs(Math.sin(t * 7.4)) : 0) : 0;
  return (
    <Blick hoch={[980, 600, 960]} x={960} y={720} hoehe={560}>
      <Wiesenblick zeit="nacht">
        <M.Megabuehne x={1150} y={840} mass={1.05} licht />
        <Stiefel
          hoch={{ x: 800, y: 610, mass: 0.9 }}
          x={600}
          y={600}
          mass={1.05}
          dreh={w(6, (z) => 6 + 2.5 * Math.sin(z * 1.6))}
        />
        {(!film || ruft) && (
          <Flaeche>
            <path
              d="M800 962q40 14 84 2M790 985q60 14 110 0"
              fill="none"
              stroke="#29503a"
              strokeWidth={8}
              strokeLinecap="round"
            />
          </Flaeche>
        )}
        <Klein
          bild="laut_a"
          x={845}
          y={w(900, () => 940 - 78 * sprung)}
          mass={0.72}
          quetsch={w(1.14, () => (ruft ? 0.93 + 0.22 * sprung : 1))}
        />
        <Breit
          hoch={{ x: 1115, y: 985, mass: 0.5 }}
          bild="gelangweilt_halb_links"
          x={1260}
          y={960}
          mass={0.74}
        />
      </Wiesenblick>
    </Blick>
  );
};
const AugeZuckt = () => {
  const w = useImFilm();
  const zuckt = w(false, (t) => [0.45, 0.78, 0.95, 1.22].some((ab) => t > ab && t < ab + 0.09));
  return (
    <Blick hoch={[997, 690, 230]} x={960} y={690} hoehe={150}>
      <Wiesenblick zeit="nacht">
        <Klein
          bild={zuckt ? 'meckert_vorn' : 'beleidigt_vorn'}
          x={zuckt ? 963 : 960}
          y={840}
          mass={1.05}
        />
      </Wiesenblick>
    </Blick>
  );
};
const Biss = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  // Sprung in den Stiefel, danach hängt er daran und zappelt
  const s = w([0, 0, 0], (t) => {
    const u = klemme(t / 0.34);
    const v = (1 - u) ** 1.4;
    return [
      (hoch ? 420 : 760) * v,
      (hoch ? 520 : 480) * v - 160 * Math.sin(Math.PI * u) * v,
      t > 0.34 ? 4 * Math.sin(t * 30) * Math.exp(-(t - 0.34) * 1.6) : 14 * v,
    ];
  });
  const stoss = w(0, (t) =>
    t < 0.34 ? 0 : -5 * Math.sin((t - 0.34) * 22) * Math.exp(-(t - 0.34) * 3),
  );
  return (
    <>
      <AbendHimmel />
      <Stiefel hoch={{ x: 330, y: 900, mass: 2.4 }} x={760} y={520} mass={3} dreh={-4 + stoss} />
      <Gruppe x={s[0]} y={s[1]}>
        <Klein
          hoch={{ x: 818, y: 1036, mass: 1.16 }}
          bild="meckert_seite_links"
          x={1370}
          y={690}
          mass={1.45}
          dreh={16 + s[2]}
        />
      </Gruppe>
      <Knallwort
        ab={0.34}
        dauer={1.2}
        hoch={{ x: 790, y: 500 }}
        text="Haps"
        x={1560}
        y={170}
        groesse={150}
        dreh={7}
      />
    </>
  );
};
const DaIstJaJemand = () => {
  const w = useImFilm();
  return (
    <>
      <AbendHimmel />
      <M.Rocker
        hoch={{ x: 540, y: 1700, mass: 3.6 }}
        x={960}
        y={1290}
        mass={3.4}
        wer="ricky"
        blick={w([0.35, 1], (t) => [zug(t, 0.95, 1.35, 0, 0.35), zug(t, 0.95, 1.35, -1, 1)])}
        mund={0.35}
        arme={[24, -24]}
        dreh={w(5, (t) => zug(t, 0.95, 1.4, -3, 5))}
      />
    </>
  );
};
/** Flugbahn im Film: erst an Slim Schlaff vorbei, dann an Vince Vakuum, danach in Schleifen hinauf */
const BAHN = {
  quer: 'M1040 800C1300 760 1640 520 1650 230S1380 60 1270 300S980 640 760 430S900 90 1060 260S700 520 520 330S760 60 980 -260',
  hoch: 'M1000 860C1200 780 1260 500 1160 350S950 420 830 600S700 480 790 330S1010 480 1010 300S760 120 720 230S820 40 900 -260',
};
/** Punkte der Bahn, gleich weit voneinander entfernt */
const punkte = Object.fromEntries(
  Object.entries(BAHN).map(([format, d]) => {
    const lang = getLength(d);
    return [format, Array.from({ length: 241 }, (_, i) => getPointAtLength(d, (lang * i) / 240))];
  }),
);
/** Sekunden, zu denen Vince Vakuum und Slim Schlaff platzen: Ricky Ventil fliegt gerade an ihnen vorbei, in beiden Formaten gleich */
const KNALL = [2.05, 1.25];
export const FLUGZEIT = 4.8;
const Schleifen = () => {
  const format = useFormat();
  const hoch = format === 'hoch';
  const { film, t } = useLage();
  const flug = hoch
    ? 'M1110 600C1040 330 860 300 790 430S980 560 1010 400S820 90 720 230S800 330 860 250'
    : 'M1420 480C1200 200 900 120 760 300S980 560 1060 360S700 40 430 190S330 470 520 440';
  const knaelle = hoch
    ? [
        [830, 640, 'Peng'],
        [1160, 340, 'Peng'],
      ]
    : [
        [1270, 300, 'Peng'],
        [1650, 210, 'Peng'],
      ];
  const bahn = punkte[format];
  const stelle = (zeit) => klemme(zeit / FLUGZEIT) ** 1.15 * 240;
  const i = Math.floor(stelle(t));
  const spur = film
    ? `M${bahn
        .slice(Math.max(0, i - 70), i + 1)
        .map((p) => `${p.x} ${p.y}`)
        .join('L')}`
    : flug;
  const [hier, dann] = [bahn[Math.min(239, i)], bahn[Math.min(240, i + 1)]];
  const ort = film
    ? {
        x: hier.x,
        y: hier.y,
        dreh:
          (Math.atan2(dann.y - hier.y, dann.x - hier.x) * 180) / Math.PI +
          90 +
          16 * Math.sin(t * 19),
        leer: 0.15 + 0.55 * klemme(t / FLUGZEIT),
      }
    : { x: hoch ? 960 : 560, y: hoch ? 230 : 420, dreh: 104, leer: 0.45 };
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <KonzertNacht
          hoch={{ x: 810, y: 1000, mass: 0.16 }}
          x={330}
          y={850}
          mass={0.3}
          reihen={[0, 1, 2, 3]}
        />
        <M.Megabuehne hoch={{ x: 1080, y: 880, mass: 0.24 }} x={1430} y={860} mass={0.5} licht />
        {(!film || i > 1) && (
          <Flaeche>
            {[
              ['#000', 20],
              ['#f3f3f3', 9],
            ].map(([farbe, breite]) => (
              <path
                key={farbe}
                d={spur}
                fill="none"
                stroke={farbe}
                strokeWidth={breite}
                strokeLinecap="round"
                strokeDasharray="60 34"
              />
            ))}
          </Flaeche>
        )}
        {knaelle.map(([x, y, text], k) => {
          const wer = k ? 'slim' : 'vince';
          const ab = film ? KNALL[k] : 0;
          const seit = film ? t - ab : 1;
          if (seit < 0)
            return (
              <M.Rocker
                key={x}
                wer={wer}
                x={x}
                y={y + 6 * Math.sin(t * 2 + k)}
                mass={hoch ? 0.3 : 0.42}
                blick={[k ? 1 : -1, -0.6]}
                mund={0}
              />
            );
          // Erst der Knall, dann segelt die leere Hülle zum Baum davon
          const faellt = film ? Math.max(0, seit - 0.5) : 0;
          return (
            <g key={x}>
              {(!film || seit < 0.6) && (
                <Knall
                  x={x}
                  y={y}
                  mass={(hoch ? 0.8 : 1) * (film ? 0.6 + 0.5 * feder(seit + 0.04, 12, 20) : 1)}
                />
              )}
              <M.Huelle
                x={x + 20 + 420 * faellt}
                y={y + 60 + 50 * Math.sin(faellt * 3) - 60 * faellt}
                wer={wer}
                mass={0.34}
                dreh={(k ? -40 : 50) + 30 * Math.sin(faellt * 3)}
                schatten={false}
              />
              {(!film || seit < 0.8) && (
                <R.Laut text={text} x={x + 10} y={y - 120} groesse={82} dreh={k ? 8 : -8} />
              )}
            </g>
          );
        })}
        <M.Rocker
          mass={hoch ? 0.42 : 0.52}
          wer="ricky"
          blick={[0, 0]}
          mund={1}
          arme={[150, -150]}
          {...ort}
        />
      </Wiesenblick>
    </Blick>
  );
};
/** Gezackte Wolke eines geplatzten Ballons, runde Zacken statt Blitzform */
const Knall = ({ x, y, mass = 1 }) => (
  <Ort {...{ x, y, mass }}>
    <Flaeche>
      <path
        d="M0 -150L34 -92L98 -118L94 -50L160 -28L104 18L132 84L64 78L36 146L-10 92L-74 126L-76 58L-146 46L-100 -4L-142 -66L-70 -64L-62 -132L-18 -92Z"
        fill="#f3f3f3"
        stroke="#000"
        strokeWidth={8}
        strokeLinejoin="round"
      />
    </Flaeche>
  </Ort>
);
const InDerBuche = () => {
  const w = useImFilm();
  const haengt = (g, k) => w(g, (t) => g + (2.5 + 16 * Math.exp(-t * 1.6)) * Math.sin(t * 2.6 + k));
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <Element name="laubbaum" x={960} y={1060} mass={7.2} />
        <M.Huelle
          hoch={{ x: 785, y: 470, mass: 0.52 }}
          x={690}
          y={420}
          wer="vince"
          mass={0.72}
          dreh={haengt(-28, 0)}
          schatten={false}
        />
        <M.Huelle
          hoch={{ x: 1140, y: 480, mass: 0.52 }}
          x={1240}
          y={430}
          wer="slim"
          mass={0.72}
          dreh={haengt(150, 1.4)}
          schatten={false}
          hand={false}
        />
        <M.Huelle
          hoch={{ x: 960, y: 330, mass: 0.62 }}
          x={965}
          y={330}
          wer="ricky"
          mass={0.8}
          dreh={haengt(14, 2.6)}
          schatten={false}
          mund={0.4}
        />
      </Wiesenblick>
    </Blick>
  );
};

/* ---------- 10. Triple Bass ---------- */

const NaLos = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[950, 600, 980]} x={960} y={640} hoehe={470}>
      <Umgebung name="buehne_nacht" bewegt ohne="licht wortmarke" />
      <Element hoch={{ x: 985 }} name="bassdrum" x={960} y={795} mass={1.5} />
      <F
        hoch={{ x: 845 }}
        n="schlagzeuger"
        licht="buehne_nacht"
        x={800}
        y={800}
        basis={430}
        pose={tut(
          { oberarm_rechts: 60, unterarm_rechts: 70, oberarm_links: 14 },
          { braue: 0.7, auf: 0.3, winkel: 0.7 },
          0.8,
          w(6, (t, { saetze }) => 6 + 9 * Math.exp(-(((t - saetze[0][3] - 0.12) / 0.16) ** 2))),
        )}
        haelt={in_hand(
          <Flaeche>
            <path d="M-14 30L40 -120" stroke={L} strokeWidth={13} strokeLinecap="round" />
            <path d="M-14 30L40 -120" stroke="#c79a45" strokeWidth={7} strokeLinecap="round" />
          </Flaeche>,
        )}
      />
      <F
        hoch={{ x: 1145 }}
        n="buergermeister"
        licht="buehne_nacht"
        x={1150}
        y={810}
        basis={430}
        pose={tut(
          haelt_pedal,
          w({ braue: 0.9, lid: -0.2, winkel: 0.4 }, (t, { saetze }) =>
            t < saetze[0][4]
              ? { braue: 0.9, lid: -0.25, winkel: -0.2 }
              : { braue: 0.7, winkel: 1, auf: 0.2 },
          ),
          -0.8,
          -5,
        )}
        haelt={in_hand(<R.Pedal x={-60} y={18} mass={0.48} dreh={-6} />)}
      />
    </Blick>
  );
};
const DrittesPedal = () => {
  const w = useImFilm();
  // Der Schuh zögert, dann tritt er
  const tritt = w(0.5, (t) =>
    t < 1.45 ? 0.1 + 0.05 * Math.sin(t * 9) : zug(t, 1.45, 1.56, 0.1, 1),
  );
  return (
    <Blick {...GANZ}>
      <Flaeche>
        <rect x={-20} y={-20} width={1960} height={1120} fill="#17131a" />
        <path d="M-20 760L1940 740V1100H-20Z" fill="#4a3422" stroke={L} strokeWidth={6} />
        <path
          d="M200 760L-20 1010M620 755L420 1100M1040 750L1020 1100M1460 746L1640 1100"
          stroke="#2c1e14"
          strokeWidth={7}
        />
      </Flaeche>
      <Versatz dx={-330}>
        <Flaeche>
          {/* Rand der Bassdrum */}
          <path
            d="M1500 -60C1250 160 1250 640 1500 860L1960 860V-60Z"
            fill="#E9B628"
            stroke={L}
            strokeWidth={8}
          />
          <path
            d="M1590 -60C1360 160 1360 640 1590 850L1960 850V-60Z"
            fill="#e6dcc0"
            stroke={L}
            strokeWidth={8}
          />
        </Flaeche>
      </Versatz>
      <Versatz mass={0.68} dx={35} um={[800, 985]}>
        <R.Pedal x={1010} y={790} mass={2.1} tritt={0.1} />
        <R.Pedal x={930} y={870} mass={2.3} tritt={0.1} />
        <R.Pedal x={800} y={985} mass={2.7} tritt={tritt} />
        <R.Halbschuh
          hoch={{ lang: true }}
          x={760}
          y={w(936, () => 916 + 40 * tritt)}
          mass={1.75}
          dreh={w(-7, () => -11 + 8 * tritt)}
        />
      </Versatz>{' '}
    </Blick>
  );
};
const SchraubeFaellt = () => {
  const w = useImFilm();
  const { film } = useLage();
  // Der Schlag kommt mit dem Schnitt, die Schraube wackelt sich heraus und fällt
  const f = Math.max(
    0,
    w(0, (t) => t - 0.75),
  );
  return (
    <Blick {...GANZ}>
      <Flaeche>
        <rect x={-20} y={-20} width={1960} height={1120} fill="#121212" />
        <path d="M-20 330L1940 300M-20 760L1940 780" stroke="#000" strokeWidth={12} />
        <path d="M-20 344L1940 314M-20 774L1940 794" stroke="#373737" strokeWidth={6} />
      </Flaeche>
      <Versatz mass={0.8} dx={140} dy={-20} um={[640, 540]}>
        <Flaeche>
          <circle cx={640} cy={540} r={62} fill="#000" stroke={M.S.kante} strokeWidth={8} />
          <path
            d="M700 520q90 -8 150 30M700 556q70 4 120 40"
            fill="none"
            stroke="#f3f3f3"
            strokeWidth={9}
            strokeLinecap="round"
          />
          {[
            [300, 540],
            [1640, 540],
          ].map(([a, b]) => (
            <g key={a}>
              <circle cx={a} cy={b} r={62} fill="#373737" stroke="#000" strokeWidth={8} />
              <path d={`M${a - 36} ${b + 6}L${a + 36} ${b - 6}`} stroke="#000" strokeWidth={14} />
            </g>
          ))}
        </Flaeche>
      </Versatz>
      <Flaeche>
        {/* Ein Stück Pappe schaut hervor */}
        <path
          d="M720 1100L760 900L820 940L880 880L930 950L1000 910L1040 1100Z"
          fill="#8e8e8e"
          stroke="#000"
          strokeWidth={8}
          strokeLinejoin="round"
        />
      </Flaeche>
      <Gruppe
        x={film ? (f ? 60 * f : 1.5 * Math.sin(w(0, (t) => t * 50)) - 60) : 0}
        y={film ? -150 + 1300 * f * f : 0}
      >
        <R.Schraube
          hoch={{ x: 1000, y: 690, mass: 1.7 }}
          x={960}
          y={690}
          mass={2.1}
          dreh={38 + f * 260}
        />
      </Gruppe>
      <Knallwort
        ab={0}
        dauer={1.1}
        hoch={{ x: 960, y: 185, groesse: 150 }}
        text="Bumm"
        x={1420}
        y={170}
        groesse={190}
      />
    </Blick>
  );
};
const Stemmen = () => {
  const w = useImFilm();
  // Der Schlag kippt sie, die Helfer drücken sie ein Stück zurück
  const kipp = w(
    -7,
    (t) => -7 * feder(t + 0.02, 5, 9) + zug(t, 1.1, 2.3, 0, 3) - zug(t, 2.4, 2.9, 0, 2),
  );
  const druck = w(0, (t) => 5 * Math.sin(t * 11) * (t > 0.5 ? 1 : 0));
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <KonzertNacht
          hoch={{ x: 800, y: 980, mass: 0.17 }}
          x={290}
          y={850}
          mass={0.28}
          reihen={[0, 1, 2, 3]}
        />
        <M.Megabuehne
          hoch={{ x: 985, y: 790, mass: 0.42 }}
          x={1250}
          y={880}
          mass={0.8}
          dreh={kipp}
          licht
        />
        {[830, 960, 1090, 1220, 1350, 1480].map((x, i) => (
          <M.Helfer
            key={x}
            hoch={{ x: 770 + i * 84, y: 860 + (i % 2) * 5, hoehe: 170 }}
            x={x}
            y={1000 + (i % 2) * 8}
            hoehe={290}
            haltung={{
              al: [150 + druck, 14 - druck],
              ar: [-150 + druck, -14 - druck],
              bl: [16, 10 + druck],
              br: [-16, 10 + druck],
              neig: druck * 0.5,
            }}
            mund={0.5}
          />
        ))}
        <Klein
          hoch={{ x: 1050, y: 1000, mass: 0.26 }}
          bild="ratlos_vorn"
          x={560}
          y={1000}
          mass={0.26}
        />
        <Breit
          hoch={{ x: 1165, y: 1015, mass: 0.3 }}
          bild="panik_vorn"
          x={690}
          y={1040}
          mass={0.3}
        />
        <Knallwort
          ab={0}
          dauer={1}
          hoch={{ x: 830, y: 325, groesse: 100 }}
          text="Bumm"
          x={560}
          y={420}
          groesse={120}
        />
      </Wiesenblick>
    </Blick>
  );
};
/** De breide Muff steckt im G: Er füllt das Innere und quillt aus der Öffnung */
const ShirtAmG = imFormat((ort) => (
  <Ort {...ort}>
    <R.Tourshirt x={8} y={-106} b={196} h={98} spalten={2} zeilen={6} schrift={9.5} />
  </Ort>
));
const ImG = imFormat(({ x, y, mass, bild, shirt, quetsch }) => (
  <>
    <Ort {...{ x, y, mass }}>
      <div
        style={{
          position: 'absolute',
          left: -72,
          top: -222,
          width: 200,
          height: 200,
          clipPath:
            'polygon(0 0, 130px 0, 158px 40px, 160px 90px, 150px 112px, 150px 200px, 0 200px)',
        }}
      >
        <Breit bild={bild} x={72} y={138} mass={0.36} quetsch={quetsch} />
      </div>
    </Ort>
    <M.Buchstabe i={2} {...{ x, y, mass }} />
    {shirt && <ShirtAmG {...{ x, y, mass }} />}
  </>
));
/** Umgekippt: hinten die Rückwand platt auf der Wiese, vorn stehen die Buchstaben, wie sie gefallen sind */
const Truemmer = ({ breit = 'panik_vorn', klein = 'ertappt_vorn' }) => (
  <>
    <Versatz mass={[0.42, 1.1]} dx={-195} dy={30} um={[1155, 800]}>
      <Flaeche>
        <path d="M560 690L1700 684L1930 900L380 910Z" fill="#070b0c" transform="translate(6 12)" />
        <path
          d="M560 690L1700 684L1930 900L380 910Z"
          fill="#6f6f6f"
          stroke="#000"
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {[0.12, 0.38, 0.64, 0.88].map((u) => (
          <path
            key={u}
            d={`M${560 + 1140 * u} 688L${380 + 1550 * u} 906L${430 + 1550 * u} 906L${590 + 1140 * u} 688Z`}
            fill="#4f4f4f"
            stroke="#000"
            strokeWidth={4}
          />
        ))}
        <path
          d="M505 756L1772 750L1796 772L484 780ZM440 838L1858 832L1884 856L420 864Z"
          fill="#5c5c5c"
          stroke="#000"
          strokeWidth={4}
        />
        {[
          [700, 768, 16],
          [1240, 760, -14],
          [1560, 846, 10],
          [900, 850, -12],
        ].map(([a, b, w]) => (
          <path
            key={a}
            transform={`translate(${a} ${b}) rotate(${w})`}
            d="M-50 -9L48 -12L56 2L46 12L-50 12Z"
            fill="#c9c9c9"
            stroke="#000"
            strokeWidth={4}
          />
        ))}
      </Flaeche>
    </Versatz>
    <M.Rekorder hoch={{ x: 1205, y: 1010, mass: 0.5 }} x={1610} y={704} mass={0.85} />
    <M.Buchstabe
      hoch={{ x: 825, y: 690, mass: 0.85 }}
      i={0}
      x={440}
      y={985}
      mass={1.25}
      dreh={-13}
    />
    <M.Buchstabe
      hoch={{ x: 1085, y: 695, mass: 0.85 }}
      i={1}
      x={690}
      y={965}
      mass={1.25}
      dreh={9}
    />
    <ImG hoch={{ x: 845, y: 895, mass: 1.05 }} x={960} y={1035} mass={1.45} bild={breit} />
    <M.Buchstabe
      hoch={{ x: 860, y: 1062, mass: 0.75 }}
      i={4}
      x={1535}
      y={985}
      mass={1.25}
      dreh={20}
    />
    <M.Buchstabe
      hoch={{ x: 1060, y: 1062, mass: 0.75 }}
      i={5}
      x={1720}
      y={1000}
      mass={1.25}
      dreh={14}
    />
    <Klein hoch={{ x: 1085, y: 890, mass: 0.22 }} bild={klein} x={1300} y={1028} mass={0.33} />
    <M.Buchstabe
      hoch={{ x: 1085, y: 900, mass: 1.05 }}
      i={3}
      x={1300}
      y={1040}
      mass={1.55}
      dicke={42}
    />
  </>
);
const Umgekippt = () => {
  const w = useImFilm();
  const { film, t } = useLage();
  // Beim dritten Schlag klappt die Bühne nach hinten weg, erst dann liegen die Trümmer da
  const steht = film && t < 0.62;
  const staub = (g) => w(1, () => 0.4 + 1.5 * klemme((t - 0.62) / 0.5)) * g;
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <KonzertNacht hoch={'weg'} x={260} y={850} mass={0.27} reihen={[0, 1, 2, 3]} />
        {steht ? (
          <Gruppe
            mass={[1 + 0.1 * (t / 0.62) ** 2, Math.max(0.02, 1 - (t / 0.62) ** 2.4)]}
            um={[1100, 880]}
          >
            <M.Megabuehne
              hoch={{ x: 985, y: 790, mass: 0.42 }}
              x={1250}
              y={880}
              mass={0.8}
              dreh={-6}
              licht
            />
          </Gruppe>
        ) : (
          <Truemmer />
        )}
        {film && t < 1.3 && (
          <Knallwort
            ab={0}
            dauer={0.6}
            hoch={{ x: 830, y: 325, groesse: 100 }}
            text="Bumm"
            x={560}
            y={420}
            groesse={120}
          />
        )}
        {film &&
          t > 0.55 &&
          t < 2.2 &&
          [-520, -330, -120, 90, 300, 520].map((dx, k) => (
            <Zerstieben
              key={dx}
              hoch={{ x: 960 + dx * 0.55, y: 940, mass: 0.7 }}
              x={1060 + dx}
              y={960}
              mass={1.1}
              alter={t - 0.55 - 0.03 * k}
              dauer={1.5}
              richtung={[dx * 0.5, -210]}
              farben={['#8a8c80', '#6f6f6f', '#a4a59a']}
            />
          ))}
        {/* Staub: helle, deckende Ballen am Rand */}
        <Gruppe mass={staub(1)} um={[1880, 910]}>
          <Versatz dx={-650}>
            <Flaeche>
              <path
                d="M1880 900q-46 -10 -36 -44q34 -30 60 -4q40 -20 56 16V912Z"
                fill="#8a8c80"
                stroke={L}
                strokeWidth={4}
              />
            </Flaeche>
          </Versatz>
        </Gruppe>
      </Wiesenblick>
    </Blick>
  );
};
const ImBuchstaben = () => {
  const w = useImFilm();
  return (
    <Blick hoch={[950, 800, 700]} x={1120} y={880} hoehe={420}>
      <Wiesenblick zeit="nacht">
        <Truemmer
          klein={w('ratlos_vorn', (t) =>
            t < 1.3 ? 'ertappt_vorn' : t < 2.6 ? 'ratlos_vorn' : 'beleidigt_vorn',
          )}
          breit={w('ratlos_vorn', (t) => (t < 1.7 ? 'panik_vorn' : 'ratlos_vorn'))}
        />
      </Wiesenblick>
    </Blick>
  );
};
const WasNeues = () => (
  <Blick hoch={[955, 740, 600]} x={960} y={690} hoehe={400}>
    <Umgebung name="buehne_nacht" bewegt ohne="licht" />
    <Leute
      licht="buehne_nacht"
      blick="vorn"
      basis={380}
      liste={dicht('luft-10f', 'staunen', {
        von: 640,
        bis: 1300,
        blick: 'vorn',
        reihen: [
          [800, 80],
          [840, 90],
        ],
        klein: 0,
      }).filter(([n]) => !['oma', 'buergermeister'].includes(n))}
    />
    <F
      hoch={{ x: 835, y: 872, basis: 500 }}
      n="oma"
      blick="rechts"
      licht="buehne_nacht"
      x={780}
      y={930}
      basis={560}
      pose={{ oberarm_nah: 24, unterarm_nah: 90, gesicht: { braue: 0.7, winkel: 0.9, auf: 0.25 } }}
    />
    <F
      hoch={{ x: 1065, y: 880, basis: 500 }}
      n="buergermeister"
      licht="buehne_nacht"
      x={1080}
      y={940}
      basis={560}
      pose={tut(GESTE.hand_am_mund, { braue: 0.7, lid: 0.35, winkel: 1, blick_y: 0.4 }, -0.7, -8)}
    />
  </Blick>
);

/* ---------- 11. Alle hauen ab ---------- */

/** Zeitpunkte, zu denen aus den beiden Rollen Luft entweicht */
export const PFRRT = [
  [0.5, 2.35],
  [1.35, 3.1],
];
const LuftRaus = () => {
  const w = useImFilm();
  // Bei jedem Ton drücken sie sich fester auf die Rolle
  const drueckt = (k) =>
    w('knien', (t) => {
      const d = Math.max(
        ...PFRRT[k].map((ab) => zug(t, ab, ab + 0.18, 0, 1) - zug(t, ab + 0.6, ab + 0.85, 0, 1)),
      );
      return {
        al: [22 - 8 * d, -30],
        ar: [-22 + 8 * d, 30],
        bl: [62 + 5 * d, -122 - 6 * d],
        br: [-62 - 5 * d, 122 + 6 * d],
        tiefer: 128 + 14 * d,
        neig: 6 + 6 * d,
      };
    });
  return (
    <Blick hoch={[960, 540, 1080]} x={960} y={690} hoehe={760}>
      <Wiesenblick zeit="nacht">
        <Element hoch={{ x: 1225, y: 640, mass: 1.2 }} name="laubbaum" x={1560} y={840} mass={2} />
        <R.Rolle hoch={{ x: 830, y: 1010, mass: 1 }} x={620} y={960} mass={1.2} schuh />
        <M.Helfer
          hoch={{ x: 846, y: 937, hoehe: 333 }}
          x={640}
          y={872}
          hoehe={400}
          haltung={drueckt(0)}
        />
        <R.Rolle hoch={{ x: 1110, y: 830, mass: 0.75 }} x={1060} y={975} mass={1.2} />
        <M.Helfer
          hoch={{ x: 1122, y: 775, hoehe: 250 }}
          x={1080}
          y={886}
          hoehe={400}
          haltung={drueckt(1)}
        />
        <M.Helfer
          hoch={{ x: 800, y: 740, hoehe: 270 }}
          x={1420}
          y={960}
          hoehe={400}
          haltung="tragen"
        />
        <M.Huelle
          hoch={{ x: 800, y: 490, mass: 0.41 }}
          x={1420}
          y={590}
          wer="slim"
          mass={0.6}
          dreh={92}
          hand={false}
          schatten={false}
        />
        {w([[0, 860, 520]], () => [
          ...PFRRT[0].map((ab) => [ab, 440, 640]),
          ...PFRRT[1].map((ab) => [ab, 960, 560]),
        ]).map(([ab, x, y]) => (
          <Knallwort
            key={ab}
            ab={ab}
            dauer={0.6}
            hoch={{ x: x < 500 ? 960 : 1125, y: x < 500 ? 880 : w(935, () => 660), groesse: 80 }}
            text="pfrrrt"
            x={x}
            y={y}
            groesse={90}
            farbe="#f3f3f3"
          />
        ))}
        <Fundstueck
          hoch={{ x: 1150, y: 1030 }}
          name="badelatschen"
          x={330}
          y={1020}
          mass={0.42}
          hell={0.5}
        />
      </Wiesenblick>
    </Blick>
  );
};
const HEIMWEG = [
  [1850, 616, 0.13],
  [1640, 632, 0.18],
  [1400, 676, 0.26],
  [1170, 770, 0.4],
  [980, 960, 0.66],
];
const HEIMWEG_HOCH = [
  [1175, 642, 0.08],
  [1120, 680, 0.12],
  [1050, 740, 0.18],
  [950, 830, 0.28],
  [795, 985, 0.48],
];
const Rueckzug = () => {
  const w = useImFilm();
  const hoch = useFormat() === 'hoch';
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <Hohlweg farbe="#2c2a20" />
        {[1, 2, 3, 4, 5].map((k) => {
          // Rückwärts den Hügel hinauf, k = 5 ist der letzte Laster
          const [x, y, mass] = aufWeg(
            hoch ? HEIMWEG_HOCH : HEIMWEG,
            w(k - 1, (zeit) => k - 0.55 - 0.42 * zeit),
          );
          return <M.Laster key={k} {...{ x, y, mass }} fracht={k === 5 ? 'Applaus' : undefined} />;
        })}
        <KonzertNacht
          hoch={{ x: 810, y: 720, mass: 0.16 }}
          x={330}
          y={800}
          mass={0.33}
          reihen={[0, 1, 2, 3]}
        />
        <Gruppe
          x={w(0, (t) => (hoch ? 330 : 520) * (1 - klemme((t - 1.5) / 2.8)))}
          y={w(0, (t) => (hoch ? -60 : -30) * (1 - klemme((t - 1.5) / 2.8)))}
        >
          {w(true, (t) => t > 1.5) && (
            <M.Helfer
              hoch={{ x: 730, y: 1060, hoehe: 230 }}
              x={760}
              y={1000}
              hoehe={250}
              haltung={w('rennen', (t) => ({ ...marsch(t, 44, 0.24), neig: 8 }))}
              seite={-0.6}
              spiegeln
            />
          )}
        </Gruppe>
        <Fundstueck
          hoch={{ x: 940, y: 1050 }}
          name="code-zettel"
          x={420}
          y={1010}
          mass={0.42}
          hell={0.5}
          dreh={-8}
        />
      </Wiesenblick>
    </Blick>
  );
};
const WasKostetDieLuft = () => (
  <Blick hoch={[950, 600, 820]} x={960} y={600} hoehe={470}>
    <Wiesenblick zeit="nacht" />
    <R.Tankwagen nacht x={1250} y={1130} mass={1.6} />
    <F
      hoch={{ x: 1110 }}
      n="feuerwehrfrau"
      blick="links"
      licht={NACHT}
      x={1170}
      y={960}
      basis={570}
      pose={{ oberarm_nah: 20, unterarm_nah: 60, gesicht: { braue: 0.4, winkel: 0.7, auf: 0.25 } }}
    />
    <M.Helfer
      hoch={{ x: 805 }}
      x={770}
      y={970}
      hoehe={530}
      haltung="halten"
      wer="Helfer"
      mund={0.5}
      seite={0.7}
    />
  </Blick>
);
const TourshirtLiegt = () => {
  const w = useImFilm();
  // Es segelt ins Gras
  const f = w(0, (t) => (1 - klemme(t / 0.95)) ** 1.6);
  return (
    <Blick hoch={[960, 540, 1080]} {...GANZ}>
      <Wiesenblick zeit="nacht" />
      <Flaeche>
        <path d="M-20 -20H1940V1100H-20Z" fill="#14281e" />
        <path
          d="M700 130q30 -50 50 -70M760 140q0 -50 20 -90M1180 1000q20 -60 50 -80M700 1010q30 -60 60 -70M140 180q30 -50 50 -70M200 190q0 -50 20 -90M1660 260q20 -60 50 -80M1720 270q10 -40 40 -60M180 900q20 -60 50 -80M240 910q0 -40 20 -70M1700 940q30 -60 60 -70M1500 120q20 -40 40 -50"
          fill="none"
          stroke="#29503a"
          strokeWidth={9}
          strokeLinecap="round"
        />
      </Flaeche>
      <Gruppe
        x={260 * f * Math.sin(f * 7)}
        y={-1150 * f}
        dreh={24 * Math.sin(f * 6)}
        um={[950, 540]}
      >
        <R.Tourshirt
          hoch={{ x: 960, y: 220, mass: 0.9, h: 700, schrift: 19 }}
          x={940}
          y={110}
          mass={1.75}
          dreh={4}
          schrift={18}
        />
      </Gruppe>
    </Blick>
  );
};
/** Er hat das Shirt an, mitsamt dem Buchstaben */
const ImShirt = () => (
  <Blick hoch={[1006, 600, 1080]} x={1010} y={790} hoehe={540}>
    <Wiesenblick zeit="nacht">
      <ImG
        hoch={{ y: 1000, mass: 1.88 }}
        x={1006}
        y={1015}
        mass={2.05}
        bild="selbstzufrieden_vorn"
        shirt
      />
      <Fundstueck name="fischgraete" x={1420} y={950} mass={0.4} hell={0.5} dreh={14} />
    </Wiesenblick>
  </Blick>
);
const NaechstesJahr = () => {
  const w = useImFilm();
  // Er schleicht herein und hält ertappt an
  const h = w({ x: 0, quetsch: 1 }, (t) => {
    const ziel = huschen(0.9, 0.72);
    const z = huschen(Math.min(t, 0.9), 0.72);
    return { x: ziel.x - z.x, quetsch: t < 0.9 ? z.quetsch : 1 };
  });
  return (
    <Blick hoch={[960, 580, 1000]} x={960} y={680} hoehe={620}>
      <Wiesenblick zeit="nacht">
        <Leute
          licht={NACHT}
          blick="vorn"
          basis={400}
          bezug={860}
          liste={dicht('luft-11d', 'staunen', {
            von: 420,
            bis: 1520,
            blick: 'vorn',
            reihen: [
              [780, 84],
              [820, 94],
            ],
            klein: 0,
          }).filter(([n]) => n !== 'lehrer')}
        />
        <F
          hoch={{ x: 790 }}
          n="lehrer"
          blick="rechts"
          licht={NACHT}
          x={720}
          y={945}
          basis={500}
          pose={{
            oberarm_nah: 40,
            unterarm_nah: 74,
            oberarm_fern: 46,
            unterarm_fern: 70,
            kopf: 12,
            gesicht: { braue: 0.9, winkel: 0.8, auf: 0.3, blick_y: 0.7 },
          }}
          haelt={{
            hand: 'hand_nah',
            inhalt: <Element name="klemmbrett" x={14} y={20} mass={0.5} />,
          }}
        />
        <Gruppe x={h.x}>
          <Klein
            hoch={{ x: 1090 }}
            bild={w('selbstzufrieden_seite_links', (t, { saetze }) =>
              t < saetze[1][3] - 0.35 ? 'ertappt_seite_links' : 'selbstzufrieden_seite_links',
            )}
            x={1180}
            y={945}
            mass={0.72}
            quetsch={h.quetsch}
          />
        </Gruppe>
      </Wiesenblick>
    </Blick>
  );
};
const JeffDich = () => (
  <Blick hoch={[965, 612, 330]} x={960} y={560} hoehe={250}>
    <Umgebung name="buehne_nacht" bewegt />
    <F
      n="saengerin"
      licht="buehne_nacht"
      x={960}
      y={950}
      basis={620}
      pose={tut(
        { oberarm_rechts: 24, unterarm_rechts: 100 },
        { braue: 0.3, lid: 0.25, winkel: 0.7, auf: 0.25 },
        0.4,
        -4,
      )}
    />
  </Blick>
);
const Aufgeblaeht = () => {
  const w = useImFilm();
  // In drei Schüben wird er immer runder
  const prall = w(
    1,
    (t) =>
      0.5 +
      [0.35, 1.05, 1.75].reduce((s, ab) => s + (0.5 / 3) * feder(t - ab, 8, 16), 0) +
      (t > 2.2 ? 0.012 * Math.sin(t * 60) : 0),
  );
  return (
    <Blick hoch={[960, 560, 1040]} x={960} y={640} hoehe={760}>
      <Wiesenblick zeit="nacht">
        <Gruppe mass={prall} um={[960, 940]}>
          <Klein
            hoch={{ x: 1005, mass: 1.15 }}
            bild="beleidigt_vorn"
            x={960}
            y={940}
            mass={1.5}
            quetsch={w(1.18, () => 0.95 + 0.24 * (prall - 0.4))}
          />
        </Gruppe>
        <F
          hoch={{ x: 735, y: 1000, basis: 400 }}
          n="lehrer"
          blick="rechts"
          licht={NACHT}
          x={450}
          y={960}
          basis={480}
          pose={{
            rumpf: w(-8, (t) => zug(t, 0.3, 1.9, 0, -9)),
            kopf: -8,
            oberarm_nah: 30,
            unterarm_nah: 110,
            gesicht: STAUNEN,
          }}
        />
      </Wiesenblick>
    </Blick>
  );
};
const PFFFFT = 'M900 900C1100 700 1300 760 1240 620S960 500 1080 360S1400 260 1500 170';
const pfffft = Array.from({ length: 241 }, (_, i) =>
  getPointAtLength(PFFFFT, (getLength(PFFFFT) * i) / 240),
);
export const WEGZEIT = 1.5;
const WegIstEr = () => {
  const { film, t } = useLage();
  const i = Math.floor(klemme(t / WEGZEIT) ** 0.8 * 240);
  const hier = pfffft[Math.min(240, i)];
  const spur = film
    ? `M${pfffft
        .slice(Math.max(0, i - 90), i + 1)
        .map((p) => `${p.x} ${p.y}`)
        .join('L')}`
    : PFFFFT;
  return (
    <Blick {...GANZ}>
      <Wiesenblick zeit="nacht">
        <KonzertNacht
          hoch={{ x: 1110, y: 850, mass: 0.16 }}
          x={330}
          y={850}
          mass={0.3}
          reihen={[0, 1, 2, 3]}
        />
        <Versatz mass={[0.5, 1]} um={[900, 900]}>
          {' '}
          {film && i > 1 && i < 240 && (
            <Gruppe>
              <Klein
                bild="laut_a"
                x={hier.x}
                y={hier.y + 60}
                mass={0.5 - 0.34 * (i / 240)}
                dreh={t * 700}
              />
            </Gruppe>
          )}{' '}
          {(!film || i > 1) && (
            <Flaeche>
              <path
                d={spur}
                fill="none"
                stroke={L}
                strokeWidth={18}
                strokeLinecap="round"
                strokeDasharray="50 30"
              />
              <path
                d={spur}
                fill="none"
                stroke="#b4b6ae"
                strokeWidth={8}
                strokeLinecap="round"
                strokeDasharray="50 30"
              />
            </Flaeche>
          )}
        </Versatz>
        <Zerstieben
          hoch={{ x: 1170, y: 190 }}
          x={1560}
          y={210}
          mass={0.4}
          alter={film ? t - WEGZEIT : 0.4}
          richtung={[120, -90]}
        />
        <Knallwort
          ab={0.05}
          dauer={1.5}
          hoch={{ x: 830, y: 560 }}
          text="Pffft"
          x={1290}
          y={470}
          groesse={120}
          farbe="#b4b6ae"
        />
        <F
          hoch={{ x: 800, y: 1010, basis: 380 }}
          n="lehrer"
          blick="rechts"
          licht={NACHT}
          x={760}
          y={960}
          basis={340}
          pose={{ kopf: -18, gesicht: STAUNEN }}
        />
        <Fundstueck
          hoch={{ x: 1030, y: 1040 }}
          name="ente"
          x={1220}
          y={1000}
          mass={0.36}
          hell={0.5}
        />
        <Fundstueck hoch={'weg'} name="fischgraete" x={1650} y={980} mass={0.4} hell={0.5} />
      </Wiesenblick>
    </Blick>
  );
};
const LauwarmesBier = () => (
  <Blick hoch={[960, 580, 1000]} x={1180} y={760} hoehe={560}>
    <Wiesenblick zeit="nacht">
      <ImG
        hoch={{ x: 865, y: 990, mass: 1.2 }}
        x={1006}
        y={1015}
        mass={1.95}
        bild="gelangweilt_vorn"
        shirt
      />
      <F
        hoch={{ x: 1155, y: 1005, basis: 480 }}
        n="wirtin"
        blick="links"
        licht={NACHT}
        x={1440}
        y={985}
        basis={500}
        pose={{
          oberarm_nah: 44,
          unterarm_nah: 84,
          oberarm_fern: 40,
          unterarm_fern: 74,
          kopf: 6,
          gesicht: { braue: 0.5, winkel: 0.6, blick_y: 0.6 },
        }}
        haelt={{
          hand: 'hand_nah',
          inhalt: <Element name="klemmbrett" x={-14} y={20} mass={0.5} />,
        }}
      />
    </Wiesenblick>
  </Blick>
);
const LeeresG = () => {
  const w = useImFilm();
  const { film, t } = useLage();
  // Erst seufzt er sich leer, dann verweht er, zuletzt kippt das G um
  const seufzt = film && t < 1.75;
  const kipp = w(64, () => 64 * feder(Math.max(0, t - 2.35), 5, 8) * (t > 2.35 ? 1 : 0));
  return (
    <Blick hoch={[960, 580, 1000]} x={1000} y={760} hoehe={560}>
      <Wiesenblick zeit="nacht">
        <F
          hoch={{ x: 1185, y: 1000, basis: 480 }}
          n="wirtin"
          blick="links"
          licht={NACHT}
          x={1440}
          y={985}
          basis={500}
          pose={{ gesicht: STAUNEN }}
        />
        <Zerstieben
          hoch={{ x: 840, y: 860, mass: 0.42 }}
          x={900}
          y={760}
          mass={0.6}
          alter={film ? t - 1.7 : 0.62}
          richtung={[-200, -120]}
          farben={FLUSEN_BREIT}
        />
        {seufzt ? (
          <ImG
            hoch={{ x: 790, y: 985, mass: 1.2 }}
            x={830}
            y={965}
            mass={2.05}
            bild={t < 0.5 ? 'gelangweilt_vorn' : 'eingenickt_vorn'}
            quetsch={1 - zug(t, 0.4, 1.7, 0, 0.62)}
            shirt
          />
        ) : (
          <>
            <M.Buchstabe
              hoch={{ x: 790, y: 985, mass: 1.2 }}
              i={2}
              x={830}
              y={965}
              mass={2.05}
              dreh={kipp}
            />
            <ShirtAmG
              hoch={{ x: 790, y: 985, mass: 1.2 }}
              x={830}
              y={965}
              mass={2.05}
              dreh={kipp}
            />
          </>
        )}
        {w(true, () => t > 2.35 && t < 2.9) && (
          <Versatz mass={0.59} dx={-40} dy={20} um={[830, 965]}>
            <Flaeche>
              <path
                d="M1010 560q70 40 100 110M1050 530q90 50 116 130"
                fill="none"
                stroke="#29503a"
                strokeWidth={9}
                strokeLinecap="round"
              />
            </Flaeche>
          </Versatz>
        )}
        <Grasrand zeit="nacht" y={1050} hoch={0.8} />
      </Wiesenblick>
    </Blick>
  );
};
const Termin = () => <Terminbild ab={useLage().film ? 0.9 : -6} />;

const BM = 'Bürgermeister';
const DM = 'De breide Muff';
const RV = 'Ricky Ventil';

/** Szenen mit ihren Einstellungen: [Kamera, Bild, was geschieht, Sätze], jeder Satz als [wer, was, wie gesprochen]. */
export const SZENEN = [
  {
    titel: 'Bürgerhaus, Versammlung',
    bilder: [
      [
        'Totale',
        Versammlung,
        'Das ganze Dorf berät. Der Bürgermeister hat ein Basspedal unter dem Arm. Niemand fragt, warum.',
        [[BM, 'Ich bin für Asche zu Kuchen.', 'todernst']],
      ],
      [
        'Halbnah',
        Ernst,
        'Der Bürgermeister erklärt es dem Saal wie einen Haushaltsplan.',
        [
          [
            BM,
            'Die spielen jetzt Triple Bass. Double Bass ist doch kalter Kaffee. Bei der letzten Platte ist bei mir daheim die Wand umgefallen.',
            'sachlich',
          ],
          ['Sparkassenleitung', 'Die tragende?', 'besorgt'],
          [BM, 'Beim dritten Schlag.', 'voller Achtung'],
        ],
      ],
      [
        'Halbtotale, Gegenschuss',
        OmaImSaal,
        'Die Oma legt ihr Strickzeug weg. Ein Raunen.',
        [
          [
            'Oma',
            'Schön und gut. Aber seit dem zweiten Album ist das immer derselbe Brei.',
            'abgeklärt',
          ],
        ],
      ],
      [
        'Nah, von der Seite',
        OmaGegenBuergermeister,
        'Der Bürgermeister drückt das Pedal an sich.',
        [
          ['Oma', 'Drei Töne aus Stoff sind keine gute Musik.', 'streng'],
          [BM, 'Da hast du allerdings recht.', 'kleinlaut'],
          ['Oma', 'So heißen die.', 'trocken'],
        ],
      ],
      [
        'Detail',
        Mitschrift,
        'Pause. Mehrere schreiben mit.',
        [
          [
            'Oma',
            'Punk. Den dritten Ton haben sie rausgeworfen. War ihnen zu kommerziell.',
            'aus dem Off',
          ],
          ['Bäcker', 'Ich kenn nur die Kassette mit dem Hund.', 'aus dem Off'],
          ['Oma', 'Der Hund hat die produziert.', 'aus dem Off'],
          ['Direktorin', 'Vielleicht mal eine Band, die noch keiner kennt?', 'vorsichtig'],
          ['Altenpfleger', 'Kenn ich. Früher waren die besser.', 'sofort'],
        ],
      ],
      [
        'Halbnah, im Profil',
        Scheune,
        'Die Bäuerin war natürlich dabei. Der Polizist hat mitgezählt.',
        [
          [
            'Bäuerin',
            'Die hab ich gesehen, da kannte die noch keiner. In der Scheune vom Pitter. Vor sieben Leuten.',
            'stolz',
          ],
          ['Polizist', 'Fünf davon waren die Band.', 'dienstlich'],
        ],
      ],
      [
        'Vier Großaufnahmen',
        Rufe,
        'Alle rufen durcheinander, im Clip als schnelle Schnitte.',
        [
          ['Bäuerin', 'My Dying Dackel!', 'ruft'],
          ['Polizist', 'Betrayed by Mutti!', 'ruft'],
          ['Feuerwehrfrau', 'When Tears Burn Toast!', 'ruft'],
          ['Wirtin', 'Lauwarmes Bier!', 'ruft'],
          [DM, 'Hier!', 'von ganz hinten'],
        ],
      ],
    ],
  },
  {
    titel: 'Die andere Seite des Saals',
    bilder: [
      [
        'Halbtotale',
        MuffsInDerEcke,
        'Zwischen leeren Flaschen schauen die Muffs betont in die andere Richtung.',
        [
          [KM, 'Festival. Un dann noch mit Leuten. Dat braucht kein Mensch.', 'verächtlich'],
          [DM, 'Wat braucht man denn?', 'träge'],
        ],
      ],
      [
        'Nah',
        MuffsMeckern,
        'De biese Muff erklärt seine Lebenshaltung.',
        [
          [KM, 'Nix tun un meckern. Dat hätt mal Sinn.', 'überzeugt'],
          [DM, 'Dat machen wir doch schon.', 'träge'],
          [KM, 'Un? Beschwert sich einer?', 'triumphierend'],
        ],
      ],
    ],
  },
  {
    titel: 'Alle heißt alle',
    bilder: [
      [
        'Halbnah',
        LehrerSteht,
        'Der Lehrer steht auf, ergriffen von der eigenen Idee.',
        [
          [
            'Lehrer',
            'Wir reden immer von allen. Dann sollen auch alle mitentscheiden! Auch die zwei da hinten!',
            'feierlich',
          ],
        ],
      ],
      ['Detail, am Boden', FlascheRollt, 'Stille. Eine Flasche rollt durch den Saal.'],
      [
        'Großaufnahme',
        LehrerNah,
        'Der Lehrer hört sich selbst zu.',
        [
          ['Lehrer', 'Hab ich das laut gesagt?', 'flüstert'],
          ['Oma', 'Laut und deutlich.', 'trocken'],
        ],
      ],
      [
        'Nah',
        FellGlatt,
        'De biese Muff streicht sich das Fell glatt, merkt, dass man es sieht, und verwuschelt es wieder.',
        [
          [
            KM,
            'Na ja. Wenn ihr unbedingt wen braucht. Mit Geschmack. Mit Kontakten. Da will ich net im Weg stehen.',
            'gönnerhaft',
          ],
          [DM, 'Du stehst doch immer im Weg.', 'ohne Arg'],
          [KM, 'Aber ihr müsst mir schon vertrauen. Ich kann dat nämlich alles.', 'gönnerhaft'],
        ],
      ],
      [
        'Nah, zwei Profile',
        Matschsocke,
        'De breide Muff fragt nach. Das war ein Fehler.',
        [
          [
            DM,
            'Wirklich? Du hast doch gar keine Ahnung. Wie willst du dat machen?',
            'ehrlich verwundert',
          ],
          [KM, 'Halt den Rand, du Matschsocke!', 'zischt'],
        ],
      ],
      [
        'Totale, Gegenschuss',
        VertrautMir,
        'Zum Saal wird er zuckersüß. Das Dorf schaut sich ratlos an.',
        [
          [
            KM,
            'Vertraut mir. Ich hab die dickste Band am Start. Dat sind gute Freunde von mir.',
            'zuckersüß',
          ],
          [DM, 'Du hast Freunde?', 'laut'],
          [BM, 'Nun ja. Versuch macht klug.', 'seufzt'],
        ],
      ],
    ],
  },
  {
    titel: 'Megair kommt',
    bilder: [
      [
        'Halbnah',
        LetzteSchraube,
        'Mittag. An der selbst gebauten Bühne dreht die Handwerkerin die letzte Schraube fest.',
        [['Handwerkerin', 'So. Die steht.', 'zufrieden']],
      ],
      [
        'Totale',
        Kolonne,
        'Der Boden bebt. Über den Hügel kommt eine Lastwagenkolonne, die nicht aufhört.',
      ],
      [
        'Halbtotale',
        Gleichschritt,
        'Die Helfer steigen im selben Takt aus, einer wie der andere.',
        [
          ['Helfer', 'Wo ist die Stadt?', 'ohne jede Betonung'],
          ['Bassistin', 'Du stehst drauf.', 'freundlich'],
        ],
      ],
      ['Großaufnahme', NurEinMund, 'Sie haben kein Gesicht, nur einen Mund.'],
      [
        'Totale',
        Schatten,
        'Mit drei Handgriffen klappt die Megabühne auf. Ihr Schatten verschluckt erst die kleine Bühne, dann das Gelände.',
      ],
      [
        'Halbnah',
        Beeindruckt,
        'Das Team schaut nach oben und steht mit einem Akkuschrauber da.',
        [
          ['Crew-Kind', 'Die Stage ist so big, die ist schon fast wieder small.', 'andächtig'],
          ['Sparkassenleitung', 'Das ist alles so schön unnötig.', 'gerührt'],
        ],
      ],
      [
        'Nah',
        Klopfprobe,
        'Die Handwerkerin klopft an die Megabühne. Es klingt nach Pappe. Ein Helfer schiebt ihre Hand sanft weg.',
      ],
    ],
  },
  {
    titel: 'Backstage',
    bilder: [
      [
        'Totale',
        Einzug,
        'Vier Bodyguards tragen eine schwarze Sänfte ins Zelt. Die Band steht auf.',
      ],
      [
        'Aufsicht',
        DreiHuellen,
        'Darin liegen drei uralte Rockstars, vollkommen platt. Lange Pause.',
        [
          [RV, 'Könnt ihr hier mal sauber machen?', 'vom Boden, erschöpft'],
          ['Vince Vakuum', 'Wir müssen uns auf die Show vorbereiten.', 'erhaben'],
          ['Slim Schlaff', 'Und tretet nicht auf meine Hand. Die liegt da drüben.', 'beiläufig'],
        ],
      ],
      [
        'Detail',
        DieHand,
        'Schwenk quer durch das Zelt. Da drüben liegt die Hand.',
        [['Schlagzeuger', 'Das ist sie. Die Hand.', 'flüstert ehrfürchtig']],
      ],
      [
        'Halbtotale',
        Schrubben,
        'Die Band schrubbt. Die Sängerin fegt um den Sänger herum und will ihn glatt streichen.',
      ],
      [
        'Großaufnahme',
        DieFalte,
        'Sein Gesicht liegt in Falten.',
        [[RV, 'Die Falte bleibt. Die ist Image.', 'streng']],
      ],
    ],
  },
  {
    titel: 'Es fehlt an Luft',
    bilder: [
      [
        'Totale',
        Panik,
        'Panik im Gleichschritt. Die Helfer suchen unter dem Sofa und in den Kisten.',
        [['Helfer', 'Wir brauchen Luft! Es fehlt an Luft!', 'alarmiert, eintönig']],
      ],
      [
        'Froschblick aus der Kiste',
        LeereKiste,
        'Drei gleiche Köpfe schauen hinein.',
        [
          ['Zweiter Helfer', 'Leer!', 'meldet'],
          ['Dritter Helfer', 'Auch leer!', 'meldet'],
        ],
      ],
      [
        'Halbnah',
        MuffsKommen,
        'De biese Muff schlendert herein, hinter ihm schiebt sich de breide Muff durch den Eingang.',
        [
          [
            KM,
            'Seht ihr? Nur durch meine Kontakte wird aus eurem Dorffest mal ’ne richtig große Nummer.',
            'prahlt',
          ],
        ],
      ],
      [
        'Nah',
        Socken,
        'De breide Muff lacht mit. In seinem Fell hängt eine alte Tennissocke.',
        [
          [
            KM,
            'Un ich muss mich für euch schämen. Wie ihr arbeitet. Un wie scheiße ihr ausseht.',
            'von unten herab',
          ],
          [DM, 'Ja. Guckt euch mal an.', 'lacht, Sabber läuft'],
        ],
      ],
      ['Nah', BesenBlick, 'Die Band schaut auf ihre Besen. Es wird still.'],
      [
        'Großaufnahme',
        Leise,
        'Eine sagt es trotzdem. Alle Helfer erstarren.',
        [['pinkfigur', 'Hier ist doch überall Luft.', 'leise']],
      ],
      [
        'Halbnah',
        Kostprobe,
        'Ein Helfer schnappt vorsichtig nach der Luft und kaut.',
        [
          ['Helfer', 'Das? Das liegt hier ja einfach so rum.', 'angewidert'],
          ['Zweiter Helfer', 'Mein Gott, habt ihr hier etwa keine richtige Luft?', 'entsetzt'],
        ],
      ],
      [
        'Halbnah',
        Landluft,
        'Einer beugt sich vor und schnuppert. Die Bäuerin freut sich über das Interesse.',
        [
          ['Helfer', 'Das ist ja Landluft. Die ist benutzt.', 'schnuppert, eintönig'],
          ['Bäuerin', 'Ich hab heut Gülle gefahren.', 'freundlich'],
        ],
      ],
      [
        'Nah, drei gleiche Köpfe',
        KeineLuft,
        'Jetzt bricht Panik aus, in drei gleichen Gesichtern.',
        [
          ['Dritter Helfer', 'Wir sind am Arsch der Welt! Hier gibt es keine Luft!', 'panisch'],
          ['Bassistin', 'Und was atmet ihr?', 'neugierig'],
          ['Helfer', 'Dazu dürfen wir nichts sagen.', 'eintönig'],
        ],
      ],
    ],
  },
  {
    titel: 'Der Tankwagen',
    bilder: [
      [
        'Totale',
        Rueckwaerts,
        'Das Dorf berät im Kreis. Eine Hupe. Der Tankwagen fährt rückwärts ans Zelt.',
      ],
      [
        'Nah',
        DannPusteIch,
        'Die Feuerwehrfrau hat vorgesorgt.',
        [
          [
            'Feuerwehrfrau',
            'Das Wasser wird ja knapp, bei der Hitze. Da hab ich schon mal Luft reingetan.',
            'praktisch',
          ],
          ['Schlagzeuger', 'Und wenn’s brennt?', 'besorgt'],
          ['Feuerwehrfrau', 'Dann puste ich.', 'selbstverständlich'],
        ],
      ],
      [
        'Großaufnahme',
        Weinprobe,
        'Ein Helfer riecht am Schlauch wie an einem Weinglas.',
        [['Helfer', 'Aus dem Tank. Endlich richtige Luft.', 'fast gerührt']],
      ],
      [
        'Halbnah',
        WoIstDasVentil,
        'Die Feuerwehrfrau steht mit dem Schlauch vor der Hülle und sucht den Anschluss.',
        [
          ['Sängerin', 'Wo ist das Ventil?', 'hilfsbereit'],
          ['Helfer', 'Hinten.', 'eintönig'],
          ['Feuerwehrfrau', 'Ich mach viel. Aber dat net.', 'trocken'],
        ],
      ],
      ['Halbtotale', AlleSchauenWeg, 'Der Helfer schließt selbst an. Alle schauen weg.'],
      [
        'Detail',
        EinStiefel,
        'Ein Stiefel richtet sich auf. Sonst passiert nichts.',
        [
          ['Sängerin', 'Wie lange dauert das?', 'aus dem Off'],
          ['Helfer', 'Zwei Stunden. Der Kopf braucht am längsten.', 'eintönig'],
        ],
      ],
      [
        'Halbnah',
        BesenUebergabe,
        'Draußen wartet eine dichte Menge. Die Sängerin drückt dem Helfer den Besen in die Hand.',
        [['Sängerin', 'Dann fangen wir schon mal an.', 'vergnügt']],
      ],
    ],
  },
  {
    titel: 'Zwei Bühnen',
    bilder: [
      [
        'Totale',
        ZweiBuehnen,
        'Abend. Die kleine Bühne, davor alle. Die Megabühne, davor zwei Wollmäuse.',
      ],
      [
        'Nah',
        GutePlaetze,
        'Beide sind sehr zufrieden.',
        [
          [DM, 'Gute Plätze.', 'träge'],
          [KM, 'Exklusiv.', 'stolz'],
        ],
      ],
      [
        'Totale, von unten',
        Aufstieg,
        'Licht, Ersatznebel. Drei pralle Rockstars steigen an Halteseilen auf.',
        [[RV, 'Hallo, Ortsname einsetzen!', 'liest ab']],
      ],
      [
        'Totale, von oben',
        VonOben,
        'Eine Grille. Gegenschuss: zwei Wollmäuse und sehr viel Wiese.',
        [[RV, 'Danke, dass ihr alle hier seid! Ihr seid tolle Fans!', 'große Geste']],
      ],
      [
        'Großaufnahme',
        DreiBlicke,
        'Sie schauen in drei verschiedene Richtungen, keine davon ist unten.',
        [
          [
            RV,
            'Das ist der vierhundertste Tag unserer Tour, und es fühlt sich an wie das beste Konzert ever!',
            'auswendig',
          ],
          ['Vince Vakuum', 'Das war gestern.', 'müde'],
          [RV, 'Ich seh euch alle!', 'in die Wolken'],
        ],
      ],
      [
        'Totale, von hinten',
        NichtHoeren,
        'Ricky Ventil hält eine Hand ans Ohr.',
        [
          [RV, 'Ich kann euch nicht hören!', 'fordernd'],
          [DM, 'Wir sagen ja auch nix.', 'träge'],
        ],
      ],
      [
        'Nah, Gegenschuss',
        KeineHaende,
        'Zwei Wollmäuse sehen an sich herunter.',
        [
          [RV, 'Ich will eure Hände sehen!', 'aus dem Off'],
          [DM, 'Ham wir net.', 'sachlich'],
        ],
      ],
    ],
  },
  {
    titel: 'Der Biss',
    bilder: [
      [
        'Halbnah',
        Huhu,
        'De biese Muff hüpft auf und ab.',
        [
          [KM, 'Huhu! Ich bin’s! Euer Freund!', 'aufgekratzt'],
          [RV, 'Danke, Publikum.', 'aus dem Off'],
          [KM, 'Nee, ich! Der mit den Kontakten!', 'drängend'],
          [RV, 'Ihr seid die Besten.', 'aus dem Off'],
          [DM, 'Der kennt dich gar net.', 'ruhig'],
        ],
      ],
      ['Detail', AugeZuckt, 'Sein Auge zuckt.'],
      ['Nah', Biss, 'Er springt und beißt in den Stiefel.'],
      [
        'Großaufnahme',
        DaIstJaJemand,
        'Stille. Zum ersten Mal schaut Ricky Ventil nach unten.',
        [[RV, 'Oh. Da ist ja jemand.', 'zum ersten Mal echt']],
      ],
      [
        'Totale',
        Schleifen,
        'Er saust in Schleifen über das Gelände und streift die beiden anderen. Peng. Peng.',
      ],
      ['Halbtotale', InDerBuche, 'Drei leere Hüllen hängen in der alten Buche.'],
    ],
  },
  {
    titel: 'Triple Bass',
    bilder: [
      [
        'Halbnah',
        NaLos,
        'Zur selben Zeit auf der kleinen Bühne. Der Bürgermeister hält noch immer sein Pedal.',
        [['Schlagzeuger', 'Na los.', 'nickt ihm zu']],
      ],
      [
        'Großaufnahme',
        DrittesPedal,
        'Das dritte Pedal ist angeschraubt. Darauf ein sehr ordentlicher Halbschuh.',
      ],
      ['Detail', SchraubeFaellt, 'Bumm. An der Megabühne fällt eine Schraube heraus.'],
      [
        'Totale',
        Stemmen,
        'Bumm. Sie neigt sich. Die Helfer stemmen sich dagegen, alle mit derselben Bewegung.',
      ],
      [
        'Totale',
        Umgekippt,
        'Bumm. Alles war nur Pappe, Latten und Klebeband. Dahinter steht ein Kassettenrekorder und spielt Applaus.',
      ],
      [
        'Nah',
        ImBuchstaben,
        'De biese Muff steht unversehrt im A. De breide Muff steckt im G fest. Der Applaus leiert aus. Klack.',
      ],
      [
        'Nah',
        WasNeues,
        'Der Bürgermeister errötet.',
        [['Oma', 'Das ist jetzt mal was Neues.', 'anerkennend']],
      ],
    ],
  },
  {
    titel: 'Alle hauen ab',
    bilder: [
      [
        'Halbtotale',
        LuftRaus,
        'Die Helfer rollen die Hüllen auf und knien sich darauf, bis die letzte Luft heraus ist. Es klingt, wie es klingt.',
      ],
      [
        'Totale',
        Rueckzug,
        'Die Kolonne schleicht rückwärts vom Gelände, mit abgeschaltetem Licht. Ein Helfer kommt noch einmal zurück.',
      ],
      [
        'Nah',
        WasKostetDieLuft,
        'Ordnung muss sein.',
        [
          ['Helfer', 'Was kostet die Luft?', 'eintönig'],
          ['Feuerwehrfrau', 'Nix. War ja auch nix drin.', 'winkt ab'],
        ],
      ],
      [
        'Detail, von oben',
        TourshirtLiegt,
        'Der Helfer eilt der Kolonne nach und verliert ein Tourshirt. Auf dem Rücken steht vierzigmal dasselbe.',
      ],
      ['Nah', ImShirt, 'De breide Muff hat es schon an, mitsamt dem G. Niemand fragt, wie.'],
      [
        'Halbnah',
        NaechstesJahr,
        'De biese Muff will sich davonstehlen. Da steht der Lehrer, mit Block und Stift. Entsetzen im Hintergrund.',
        [
          ['Lehrer', 'Und? Wen schlagt ihr fürs nächste Jahr vor?', 'arglos'],
          [KM, 'Ich hätt da noch ’ne größere.', 'richtet sich auf'],
        ],
      ],
      [
        'Großaufnahme',
        JeffDich,
        'Die Sängerin, von der Bühne.',
        [['Sängerin', 'Jeff dich.', 'ruhig und klar']],
      ],
      [
        'Halbtotale',
        Aufgeblaeht,
        'De biese Muff bläht sich vor Wut auf, immer runder, bis er so prall ist wie Ricky Ventil.',
      ],
      ['Totale', WegIstEr, 'Pffft. Weg ist er.'],
      [
        'Halbnah',
        LauwarmesBier,
        'De breide Muff steckt noch im G. Die Wirtin schreibt mit.',
        [
          [DM, 'Ich wär ja für Lauwarmes Bier.', 'aus dem G'],
          ['Wirtin', 'Die haben im August Zeit.', 'geschäftsmäßig'],
          [DM, 'Eine Band? Ich wollt wat trinken.', 'enttäuscht'],
        ],
      ],
      [
        'Halbnah',
        LeeresG,
        'Er seufzt so tief, dass auch aus ihm die Luft entweicht. Das leere G kippt um.',
      ],
      [
        'Totale, Schlussbild',
        Termin,
        'Die Band spielt weiter. Logo, Datum und Ort, danach Abspann.',
      ],
    ],
  },
];
export const BILDER = SZENEN.flatMap((s) => s.bilder.map(([, Bild]) => Bild));
