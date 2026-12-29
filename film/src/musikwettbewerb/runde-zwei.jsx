import {
  gesichtBei,
  kopfBeimSprechen,
  lautspur,
} from '../../../shared/brand/figuren/rigs/mimik.js';
import { poseFuerFrontal } from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { Element } from '../Element.jsx';
import { Kamera } from '../Kamera.jsx';
import { useFormat, useSekunde } from '../format.js';
import { Dunkel, F, FREUDE, GESTE, Gitarre, Leute, Saal } from './bilder.jsx';
import { Hinterbuehne } from './kulissen.jsx';
import { VertragVonDerBuehne } from './papier.jsx';
import * as R from './requisiten.jsx';
import { CHOR, GESANG, KELLE, SATZ, SCHLAG, SCHNITT, TROMMEL } from './zeiten-runde-zwei.js';

/* Runde zwei in Bewegung: Schnulze aus dem Kleingedruckten, Kelle statt Plektrum, Blick durch den Vorhang */

const BASIS = 330;
const klemme = (v) => Math.min(1, Math.max(0, v));
const weich = (v) => {
  const k = klemme(v);
  return k * k * (3 - 2 * k);
};
/** Wiegen im halben Takt: -1 bis 1, zwei Schläge je Seite */
const wiegen = (t, versatz = 0) => Math.sin((Math.PI * (t - versatz)) / (2 * SCHLAG));

const spurGesang = GESANG.flatMap(({ laute, von, bis }) => lautspur(laute, von, bis));
const spurChor = CHOR.flatMap(({ von, bis }) => [{ laut: 'u', von, bis }]);
/** Wie lange der Ton schon steht, 0 bis 1: Augen zu, Kopf in den Nacken */
const schmelz = (toene, t) =>
  Math.max(
    0,
    ...toene.map(({ von, bis }) =>
      bis - von > 0.8 ? weich((t - von - 0.15) / 0.4) * weich((bis + 0.3 - t) / 0.4) : 0,
    ),
  );

const Saengerin = ({ t }) => {
  const m = BASIS / 520;
  const voll = schmelz(GESANG, t);
  const g = gesichtBei('tuerkisfigur', t, {
    spur: spurGesang,
    // Sie liest vom Blatt ab, bis der lange Ton kommt
    blick: [0.7 * (1 - voll), 0.45 * (1 - voll)],
    grund: { braue: 0.35 + 0.55 * voll, lid: 0.18 + 0.7 * voll },
  });
  return (
    <F
      n="tuerkisfigur"
      x={735}
      y={644}
      basis={BASIS}
      pose={{
        ...poseFuerFrontal('tuerkisfigur', 'singen'),
        mimik: undefined,
        oberarm_links: 40 + 3 * voll,
        unterarm_links: 118 + 2 * wiegen(t),
        hand_form_links: 'faust',
        oberkoerper: 1.4 * wiegen(t),
        kopf: 3 + 2.5 * wiegen(t) + 4 * voll,
        gesicht: { ...g, auf: (g.auf ?? 0) * 1.25 },
      }}
      haelt={{
        hand: 'hand_links',
        inhalt: (
          <R.Haengebahn x={0} y={-10 * m} breite={96} laenge={296} mass={m} offen lauf={t * 1.6} />
        ),
        fuss: [0, 286 * m],
        nach: [786.5, 640],
      }}
    />
  );
};

const Chor = ({ t }) => {
  const voll = schmelz(CHOR, t);
  const g = gesichtBei('pinkfigur', t, {
    spur: spurChor,
    blick: [-0.5, 0],
    grund: { lid: 0.25 + 0.6 * voll, braue: 0.2 + 0.5 * voll, winkel: 0.3 * (1 - voll) },
  });
  return (
    <F
      n="pinkfigur"
      x={835}
      y={654}
      pose={{
        ...poseFuerFrontal('pinkfigur', 'singen'),
        mimik: undefined,
        oberkoerper: 2.4 * wiegen(t, 0.08),
        kopf: -3 + 4 * wiegen(t, 0.12) - 3 * voll,
        gesicht: g,
      }}
    />
  );
};

/** Schlag mit Ausholen, Treffer und Rückprall: 1 ganz oben, 0 Ruhe, -1 im Treffer */
const schlag = (treffer, t, aus = 0.42) => {
  const naechster = treffer.find((x) => x >= t);
  const letzter = treffer.findLast((x) => x < t);
  const vor = naechster === undefined ? 0 : 1 - (naechster - t) / aus;
  // Erst weich nach oben, das letzte Viertel fällt
  const hoch = vor <= 0 ? 0 : vor < 0.72 ? weich(vor / 0.72) : 1 - 2 * weich((vor - 0.72) / 0.28);
  const nach =
    letzter === undefined ? 0 : -Math.exp(-(t - letzter) * 9) * Math.cos((t - letzter) * 16);
  return vor > 0 ? hoch + nach * (1 - klemme(vor * 3)) : nach;
};

const Schlagzeuger = ({ t }) => {
  const hand = (seite) =>
    schlag(
      TROMMEL.filter((x) => x.hand === seite).map((x) => x.t),
      t,
      0.5,
    );
  const [r, l] = [hand('rechts'), hand('links')];
  return (
    <F
      n="baerenfigur"
      x={985}
      y={606}
      pose={{
        ...poseFuerFrontal('baerenfigur', 'sticks'),
        mimik: undefined,
        oberarm_rechts: 52 + 7 * r,
        unterarm_rechts: 80 + 12 * r,
        oberarm_links: 52 + 7 * l,
        unterarm_links: 80 + 12 * l,
        kopf: 5 * wiegen(t, 0.1),
        gesicht: gesichtBei('baerenfigur', t, { blick: [-0.4, 0.3], grund: { lid: 0.55 } }),
      }}
    />
  );
};

/** Teil der Figur mit der Kelle: ganz, nur die Kelle an ihrer Hand oder nur die Faust, die sie umschließt */
const Kellner = ({ t, teil }) => {
  const a = schlag(KELLE, t);
  return (
    <F
      n="dreadfigur"
      x={1225}
      y={632}
      pose={{
        oberarm_rechts: 30 + 4 * a,
        unterarm_rechts: -58 + 5 * a,
        oberarm_links: 50,
        unterarm_links: 70,
        hand_form: 'faust',
        kopf: -5 + 3 * wiegen(t, 0.1) - 3 * klemme(-a),
        gesicht: gesichtBei('dreadfigur', t, {
          blick: [-0.3, 0.6],
          grund: { lid: 0.4 + 0.2 * klemme(-a), winkel: 0.8, braue: 0.5 * klemme(a) },
        }),
      }}
      frei={!!teil}
      nurHand={teil && { hand: 'hand_rechts', radius: teil === 'faust' ? 12.5 : 0 }}
      haelt={
        teil === 'kelle'
          ? {
              hand: 'hand_rechts',
              inhalt: <R.Suppenkelle x={2} y={1} mass={0.5} dreh={-7 - 11 * a} />,
            }
          : undefined
      }
    />
  );
};

/** Das Becken pendelt nach einem Treffer der Kelle leise mit */
const zittert = (t) => {
  const letzter = KELLE.findLast((x) => x < t);
  return letzter === undefined
    ? 0
    : 1.6 * Math.exp(-(t - letzter) * 4) * Math.sin((t - letzter) * 24);
};

/** Klang als Wort neben der Kelle: springt auf, sinkt und ist weg */
const PLOENK = ['Plönk', 'Plänk', 'Plunk'];
const Ploenk = ({ t }) => {
  const hoch = useFormat() === 'hoch';
  return KELLE.filter((x) => x >= SCHNITT.kelle).map((x, i) => {
    const d = t - x;
    if (d < 0 || d > 0.62) return null;
    const gross = d < 0.1 ? weich(d / 0.1) * 1.12 : 1.12 - 0.12 * weich((d - 0.1) / 0.12);
    const [px, py] = hoch ? [1252, 572] : [1322, 540];
    return (
      <R.Teil
        key={x}
        x={px + [0, -6, 5][i]}
        y={py + [0, 7, -4][i] - 10 * d}
        dreh={[-8, 6, -4][i]}
        mass={Math.max(0.01, gross)}
      >
        <text
          fontFamily="Alata"
          fontSize={hoch ? 32 : 27}
          textAnchor="middle"
          fill="#E9B628"
          stroke="#0b1113"
          strokeWidth={5}
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          {PLOENK[i]}
        </text>
      </R.Teil>
    );
  });
};

const Buehne = ({ t }) => (
  <>
    <VertragVonDerBuehne x={756} y={640} ende={1085} lauf={t * 1.6} />
    <Schlagzeuger t={t} />
    <R.Becken x={868} y={628} mass={0.62} neige={8 + zittert(t)} />
    <R.Becken x={1102} y={628} mass={0.62} neige={-8 - zittert(t)} />
    <R.Standtrommel x={900} y={640} mass={0.8} />
    <R.Standtrommel x={1070} y={640} mass={0.8} />
    <Element name="bassdrum" x={985} y={644} mass={0.72} />
    <Gitarrenspiel t={t} />
    <Saengerin t={t} />
    <Chor t={t} />
  </>
);
/** Die Gitarre hängt vor der Figur, Kelle und Faust liegen davor */
const Gitarrenspiel = ({ t }) => (
  <>
    <Kellner t={t} />
    <Gitarre x={1350} y={382} dreh={42} mass={0.52} />
    <Kellner t={t} teil="kelle" />
    <Kellner t={t} teil="faust" />
  </>
);

/** Feuerzeug geht an, der Arm geht hoch, dann wiegt er mit */
const wiegt = (t, ab, seite, versatz) => {
  const u = weich((t - ab) / 0.7);
  const w = wiegen(t, versatz) * u;
  const zeichen = seite === 'links' ? 1 : -1;
  return {
    [`oberarm_${seite}`]: 12 + 116 * u + 9 * w * zeichen,
    [`unterarm_${seite}`]: 14 + 10 * u + 5 * w * zeichen,
    [`hand_form_${seite}`]: 'faust',
    oberkoerper: 2.6 * w,
    kopf: 6 * w,
  };
};
const feuer = (t, ab, seite, farbe, i) => ({
  hand: `hand_${seite}`,
  inhalt: (
    <R.Feuerzeug
      mass={0.5}
      y={-6}
      farbe={farbe}
      an={weich((t - ab - 0.35) / 0.15) * (1 + 0.05 * Math.sin(t * 13 + i * 2))}
      neigung={-9 * wiegen(t, 0.25) + 2 * Math.sin(t * 9 + i)}
    />
  ),
});
/** Name, x (als Paar: quer, hoch), y, Seite des Arms, Farbe, wann das Feuerzeug angeht */
const SCHUNKEL = [
  ['handwerkerin', 560, 850, 'links', '#8300E9', 1.1],
  ['tollenfigur', 662, 888, 'links', '#E42441', 0.3],
  ['oma', 868, 866, 'rechts', '#1f6f63', 0],
  ['brillenfigur', [1095, 1050], 862, 'links', '#3563b0', 1.7],
  ['festivalfigur', 1205, 890, 'links', '#E9B628', 0.8],
  ['buergermeister', 1330, 858, 'rechts', '#c9c2ae', 2.3],
];
const lauscht = (t, i) => ({
  kopf: 4 * wiegen(t, 0.15 + i * 0.1),
  oberkoerper: 1.5 * wiegen(t, 0.1 + i * 0.1),
  gesicht: gesichtBei(i ? 'buerger-3' : 'baeuerin', t, { blick: [0.6, -0.4], grund: FREUDE }),
});

const Totale = ({ t }) => {
  const hoch = useFormat() === 'hoch';
  return (
    <Kamera
      quer={[
        { sek: 0, x: 960, y: 580, hoehe: 610 },
        { sek: SCHNITT.kelle + 0.6, x: 890, y: 568, hoehe: 520 },
      ]}
      hoch={[
        { sek: 0, x: 868, y: 590, hoehe: 950 },
        { sek: SCHNITT.kelle + 0.6, x: 846, y: 585, hoehe: 880 },
      ]}
    >
      <Saal leer>
        <Dunkel deckung={0.28 * weich(t / 1.5)} />
        <Buehne t={t} />
        <Leute
          liste={[
            ['baeuerin', 480, 795, lauscht(t, 0), 'rechts'],
            ...SCHUNKEL.map(([n, x, y, seite, farbe, ab], i) => [
              n,
              Array.isArray(x) ? x[hoch ? 1 : 0] : x,
              y,
              wiegt(t, ab, seite, 0.05 * (i % 3)),
              'hinten',
              feuer(t, ab, seite, farbe, i),
            ]),
            ['buerger-3', 1440, 800, lauscht(t, 1), 'links'],
          ]}
        />
      </Saal>
    </Kamera>
  );
};

const Kelle = ({ t }) => (
  <Kamera
    quer={[
      { sek: SCHNITT.kelle, x: 1235, y: 490, hoehe: 150 },
      { sek: SCHNITT.kelle + 0.9, x: 1235, y: 488, hoehe: 156 },
      { sek: SCHNITT.kelle + 2.4, x: 1228, y: 452, hoehe: 250 },
    ]}
    hoch={[
      { sek: SCHNITT.kelle, x: 1236, y: 445, hoehe: 340 },
      { sek: SCHNITT.kelle + 0.9, x: 1236, y: 444, hoehe: 350 },
      { sek: SCHNITT.kelle + 2.4, x: 1230, y: 448, hoehe: 470 },
    ]}
  >
    <Saal leer>
      <Buehne t={t} />
      <Ploenk t={t} />
    </Saal>
  </Kamera>
);

const spurSatz = Object.fromEntries(
  Object.entries(SATZ).map(([k, { text, von, bis }]) => [k, lautspur(text, von, bis)]),
);
/** Am Spalt im Vorhang: Sie flüstert ihm zu, beide horchen, er urteilt. */
const Spalt = ({ t }) => {
  const seit = t - SCHNITT.spalt;
  // Ein Luftzug vom Saal her bewegt den Vorhang
  const luft = Math.sin(seit * 1.3);
  const zuIhm = weich((seit - 0.35) / 0.4) * weich((SATZ.schlechter.bis + 0.5 - t) / 0.4);
  const zeigt = weich((t - SATZ.schlechter.von + 0.45) / 0.45);
  const senkt = weich((t - SATZ.schlechter.bis - 0.5) / 0.7);
  const nickt =
    weich((t - SATZ.profis.von + 0.35) / 0.3) * weich((SATZ.profis.bis + 0.1 - t) / 0.4);
  const sie = GESTE.zeigen('rechts');
  return (
    <Kamera
      quer={[
        { sek: SCHNITT.spalt, x: 980, y: 612, hoehe: 440 },
        { sek: SCHNITT.ende, x: 976, y: 588, hoehe: 380 },
      ]}
      hoch={[
        { sek: SCHNITT.spalt, x: 976, y: 640, hoehe: 930 },
        { sek: SCHNITT.ende, x: 974, y: 628, hoehe: 900 },
      ]}
    >
      <Hinterbuehne spalt={980} breite={40 + 30 * weich(seit / 0.7) + 3 * luft} />
      <F
        n="gitarrist"
        blick="rechts"
        x={800}
        y={935}
        basis={520}
        pose={{
          oberarm_nah: 20 + 1.2 * luft,
          unterarm_nah: 96,
          oberarm_fern: 18 + 1.2 * luft,
          unterarm_fern: 92,
          oberkoerper: -2 + 2 * weich(seit / 0.8),
          kopf: 7 * nickt + kopfBeimSprechen('gitarrist', t, spurSatz.profis),
          gesicht: gesichtBei('gitarrist', t, {
            spur: spurSatz.profis,
            blick: [0.5, zuIhm > 0.5 ? 0.35 : 0],
            grund: { lid: 0.2 + 0.2 * nickt, winkel: -0.15, braue: 0.4 },
          }),
        }}
      />
      <F
        n="saengerin"
        x={1150}
        y={940}
        basis={520}
        pose={{
          oberarm_rechts: 12 + (sie.oberarm_rechts - 12) * zeigt * (1 - 0.72 * senkt),
          unterarm_rechts: 8 + (sie.unterarm_rechts - 8) * zeigt * (1 - 0.8 * senkt),
          hand_form_rechts: zeigt * (1 - senkt) > 0.4 ? 'zeigen' : 'offen',
          kopf: 3 + 4 * zuIhm + kopfBeimSprechen('saengerin', t, spurSatz.schlechter),
          oberkoerper: 1.5 * zuIhm,
          gesicht: gesichtBei('saengerin', t, {
            spur: spurSatz.schlechter,
            blick: [-1, zuIhm > 0.5 ? -0.25 : 0.1],
            grund: { braue: 0.45 + 0.5 * zuIhm, lid: -0.1 - 0.1 * zuIhm },
          }),
        }}
        traegt={
          <>
            <R.Schnurrbart />
            <R.Hut />
          </>
        }
      />
    </Kamera>
  );
};

export function RundeZwei() {
  const t = useSekunde();
  if (t < SCHNITT.kelle) return <Totale t={t} />;
  if (t < SCHNITT.spalt) return <Kelle t={t} />;
  return <Spalt t={t} />;
}
