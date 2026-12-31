import { random } from 'remotion';
import { Element } from '../Element.jsx';
import { Menge } from '../Menge.jsx';
import { Muff } from '../Muff.jsx';
import { winkt } from '../publikum.js';
import { useFormat } from '../format.js';
import { Fundstueck as FundstueckQuer } from '../fundstuecke.jsx';
import { Terminbild } from '../Terminbild.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import {
  Blick as Einstellung,
  F as StilleFigur,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { zug } from '../der-reifen/lauf.jsx';
import { blinzeln, useLage } from '../weltstadt/lage.jsx';
import { HALT, Zackig } from '../zackig.jsx';
import { Noten as NotenQuer } from '../musikwettbewerb/requisiten.jsx';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Stadt } from '../weltstadt/kulissen.jsx';
import { ding } from '../bandcasting/gemeinsam.jsx';
import { HandyInHand, HandyRuecken, Maibaum as MaibaumQuer, Tonne } from './eifel.jsx';
import { Abfluss, Duschhaube, Ente as EnteQuer, Glocke } from './feinsachen.jsx';
import { Dahinter, Glockenstube, Kabelsalat, Kirchplatz, LeeresMaar, Saal } from './kulissen.jsx';
import { AUSGESTECKT } from './ausgesteckt.jsx';
import { Pulver } from './pulver.jsx';
import * as R from './requisiten.jsx';

/** Bildausschnitt: im Hochformat ohne eigene Angabe doppelt so hoch, damit die Breite reicht. hoch: { x, y, hoehe } */
const Blick = ({ hoehe, hoch, ...mehr }) => {
  // kamera: anderer Ausschnitt derselben Einstellung, so wird aus einem Bild ein weiterer Schnitt
  const { kamera } = useLage();
  if (kamera) return <Einstellung {...mehr} {...kamera} />;
  return (
    <Einstellung hoehe={hoehe} hoch={{ hoehe: Math.min(hoehe * 2, 1080), ...hoch }} {...mehr} />
  );
};
const phase = (n) => random(`phase-${n}`) * 6;
/* Fuchteln beim Reden: Zusätze zur Haltung des Bildes, von vorn und von der Seite */
const FUCHTELN = {
  vorn: [
    { ...GESTE.huefte('links'), ...GESTE.hoch('rechts') },
    GESTE.zeigen('links'),
    { ...GESTE.hoch('links'), ...GESTE.zeigen('rechts') },
    { oberarm_links: 48, unterarm_links: 60, oberarm_rechts: 48, unterarm_rechts: 60 },
  ],
  seite: [
    { oberarm_fern: 66, unterarm_fern: 10 },
    { oberarm_fern: 24, unterarm_fern: 112, oberarm_nah: -34, unterarm_nah: 60 },
    { oberarm_fern: 104, unterarm_fern: 30 },
    { oberarm_fern: 40, unterarm_fern: 70, oberarm_nah: 60, unterarm_nah: 50 },
  ],
};
const NICKEN = [-9, 8, -4, 11];
/**
 * Im Film springt jede Figur: Wer spricht, wirft alle HALT Sekunden Arme, Kopf und Körper herum; wer zuhört, zuckt
 * bei jedem Satz zusammen und schaut woandershin. fest: Die Arme behalten ihre Haltung. starr: bleibt ganz stehen.
 */
const Figur = ({ starr, fest, ...angaben }) => {
  const { film, t, spur, saetze, ruhe } = useLage();
  const { n, blick, pose, basis = 620, haelt } = angaben;
  if (!film || starr) return <StilleFigur {...angaben} />;
  const redet = spur(n).length > 0;
  const w = Math.floor(random(`takt-${n}`) * 4);
  const seitlich = blick === 'links' || blick === 'rechts';
  const klein = Math.min(1, 700 / basis);
  if (redet) {
    const eigene = saetze.filter(([, wer]) => wer === n);
    const los = Math.min(...eigene.map((s) => s[3]));
    const bis = Math.max(...eigene.map((s) => s[4]));
    const k = Math.floor((Math.min(t, bis) - los) / HALT);
    // Was die Figur schon in der linken Hand hält, bleibt dort
    const gesten = fest
      ? [{}]
      : FUCHTELN[seitlich ? 'seite' : 'vorn'].map((g) =>
          haelt ? Object.fromEntries(Object.entries(g).filter(([m]) => !m.endsWith('_links'))) : g,
        );
    const haltung = (i) => ({
      ...pose,
      ...gesten[(i + w) % gesten.length],
      kopf: (pose.kopf ?? 0) + NICKEN[(i + w) % 4],
    });
    const folge = [[-1, pose]];
    for (let i = 0; i <= Math.max(0, k); i++)
      if (t >= los) folge.push([los + i * HALT, haltung(i)]);
    return (
      <Zackig
        {...angaben}
        folge={folge}
        kipp={(k >= 0 ? (k % 2 ? 4 : -4) : 0) * klein * klein}
        huepf={k > 0 && k % 2 && t < bis ? 20 * klein : 0}
      />
    );
  }
  // Ruhepause: Alle stehen still, nur die Lider bewegen sich
  if (ruhe) return <Zackig {...angaben} stumm folge={[[0, pose]]} />;
  // Zuhörer: Ein Satzanfang lässt sie hüpfen, dazwischen rucken Kopf und Blick
  const anlass = saetze.map((s) => s[3]).findLast((s) => t >= s) ?? -9;
  const takt = 0.55 + 0.11 * w;
  const k = Math.floor((t + 0.2 * w) / takt);
  const schaut = (i) => ({
    ...pose,
    kopf: (pose.kopf ?? 0) + [0, 5, -4][(i + w) % 3],
    gesicht: {
      ...pose.gesicht,
      blick_x: (pose.gesicht?.blick_x ?? 0) + [0, 0.35, -0.35][(i + w) % 3],
    },
  });
  return (
    <Zackig
      {...angaben}
      stumm
      folge={[
        [-9, schaut(k - 1)],
        [k * takt - 0.2 * w, schaut(k)],
      ]}
      huepf={t - anlass < 0.1 && !fest ? 16 * klein : 0}
    />
  );
};
/** Verschiebt den Inhalt, unabhängig davon, wo er im jeweiligen Format steht */
const Ruck = ({ x = 0, y = 0, children }) => (
  <div style={{ position: 'absolute', inset: 0, transform: `translate(${x}px, ${y}px)` }}>
    {children}
  </div>
);
/** Etwas springt ab Sekunde t0 groß ins Bild, zittert kurz nach */
const sprung = (t, t0) =>
  t < t0 ? 0 : 1 + 0.45 * Math.exp(-(t - t0) * 9) * Math.cos((t - t0) * 24);
/** hoch: Angaben, die nur im Hochformat gelten */
const je = (Teil) =>
  function JeFormat({ hoch, ...mehr }) {
    const istHoch = useFormat() === 'hoch';
    return <Teil {...mehr} {...(istHoch ? hoch : undefined)} />;
  };
const [F, Noten, Fundstueck, Maibaum, Ente, Ruf, Laempchen, StilleAugen] = [
  Figur,
  NotenQuer,
  FundstueckQuer,
  MaibaumQuer,
  EnteQuer,
  R.Ruf,
  R.Laempchen,
  R.Augenpaar,
].map(je);
/** Im Hochformat rückt die ganze Gruppe zusammen, der Raum dahinter bleibt groß. boden: Höhe, die stehen bleibt */
const Gruppe = ({ mitte = 960, boden = 960, mass, children }) => {
  const m = useFormat() === 'hoch' ? mass : 1;
  return (
    <Ort x={mitte * (1 - m)} y={boden * (1 - m)} mass={m}>
      <div style={{ position: 'absolute', width: 1920, height: 1080 }}>{children}</div>
    </Ort>
  );
};
/** Im Querformat das ganze Bild */
const Ganz = ({ hoch, children }) => (
  <Blick x={960} y={540} hoehe={1080} hoch={hoch}>
    {children}
  </Blick>
);

const S = 'dorfgemeinschaftshaus_nacht';
const DORF = 'steiningen_nacht';
const P = ({ basis = 620, ...mehr }) => <F licht={S} basis={basis} {...mehr} />;
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
const TROCKEN = { braue: 0.4, lid: 0.2, winkel: 0.3 };
const REDET = { ...TROCKEN, auf: 0.3 };
const STRAHLT = { braue: 0.5, winkel: 0.8, strahlen: 1, auf: 0.35 };
const BRETT = (mass) => ({
  hand: 'hand_links',
  inhalt: <Klemmbrett mass={mass} y={20 * mass} dreh={6} />,
});
const HAELT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };
const ZEIGT = { oberarm_fern: 64, unterarm_fern: 16, hand_form_fern: 'zeigen' };
const greift = (mehr = {}) => ({
  oberarm_fern: 56,
  unterarm_fern: 26,
  hand_form_fern: 'faust',
  ...mehr,
});

/** Der Tisch mit der Steckdose, davor und dahinter laufen die Kabel in die Welt */
const Tisch = (leiste) => (
  <>
    <Kabelsalat />
    <R.Tisch x={960} y={930} />
    <R.Leiste x={960} y={672} hinten={10} {...leiste} />
  </>
);
const Spiegelbild = ({ pose, basis = 800, x = 0, y = 380 }) => (
  <F
    n="sickelzahn"
    licht={S}
    frei
    x={x}
    y={y}
    basis={basis}
    pose={pose ?? tut({}, STRAHLT, 0.3, -6)}
  />
);
const Schminkplatz = ({ x = 1560, y = 760, mass = 0.72 }) => (
  <R.Spiegel x={x} y={y} b={330} h={470} mass={mass} fuss={150}>
    <Spiegelbild />
  </R.Spiegel>
);

/* Im Dunkeln: nur Augenpaare, Größe und Farbe je Figur */
const AUGEN = {
  saengerin: { farbe: '#3f8f3a', weit: 56 },
  gitarrist: { farbe: '#E9B628', weit: 66 },
  bassistin: { farbe: '#2f9d9d', weit: 54 },
  schlagzeuger: { farbe: '#E42441', weit: 66 },
  oma: { farbe: '#8300E9', weit: 58 },
  sickelzahn: { farbe: '#2b56c4', weit: 62 },
};
/**
 * Augen im Dunkeln. Im Film blinzeln sie, hüpfen leicht mit der eigenen Stimme und wippen im Takt des Konzerts.
 * ab: Sekunde, in der sie aufgehen. wippt: Sekunde, ab der Musik läuft.
 */
const Augenpaar = ({ wer, ab = 0, wippt, ...mehr }) => {
  const { film, t, laut } = useLage();
  if (!film) return <StilleAugen {...mehr} />;
  const w = phase(wer ?? `${mehr.x}`);
  const zu = Math.max(blinzeln(t, w), zug(t, ab, ab + 0.16, 1, 0));
  if (zu > 0.85) return null;
  const lid = Math.max(mehr.lid ?? 0, zu);
  const takt = wippt !== undefined && t > wippt ? 9 * Math.abs(Math.sin((t - wippt) * TAKT)) : 0;
  // Die Muffs behalten ihre ruhigen Bewegungen, alle anderen rucken und hüpfen beim Reden
  const muff = wer === 'klein' || wer === 'breit';
  const ruck = muff
    ? { x: 2.5 * Math.sin(t * 0.9 + w), y: -16 * laut(wer) }
    : { x: [0, 9, -7][Math.floor((t + w) / 0.6) % 3], y: (laut(wer) > 0.35 ? -26 : 0) - takt };
  return (
    <Ruck {...ruck}>
      <StilleAugen {...mehr} froh={mehr.froh && zu < 0.2} lid={mehr.froh && zu < 0.2 ? 0 : lid} />
    </Ruck>
  );
};
/** Die Band spielt 120 Schläge je Minute, die Augen wippen auf jeden Schlag */
const TAKT = Math.PI * 2;
const Auge = ({ n, ...mehr }) => <Augenpaar wer={n} {...AUGEN[n]} {...mehr} />;
const Nacht = ({ children }) => {
  const { kamera } = useLage();
  const hoch = useFormat() === 'hoch';
  const { x, y, hoehe } = (hoch ? kamera?.hoch : kamera) ?? {};
  const [b, h] = hoch ? [1080, 1920] : [1920, 1080];
  const nah = kamera && `scale(${h / hoehe}) translate(${b / 2 - x}px, ${h / 2 - y}px)`;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#04070a', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: nah }}>{children}</div>
    </div>
  );
};

/** Eine Figur so groß, dass nur ein Ausschnitt ins Bild passt; x/y: Mitte des Kopfes */
const Kopf = ({ n, x = 960, y = 470, gross = 1500, sitz = 0.73, ...mehr }) => (
  <P n={n} x={x} y={y + sitz * hoeheVon(n, gross)} basis={gross} {...mehr} />
);
/** So viel tiefer schaut die Kamera, damit der Untertitel bei niedrigen Köpfen nicht auf dem Mund liegt */
const KOPFLAGE = {
  oma: 85,
  bassistin: 70,
  sickelzahn: 75,
  'kind-1': 190,
  buergermeister: 110,
  handwerkerin: 60,
};
/** Nahaufnahme im Bürgerhaus */
const Gross = ({ davor, x = 960, y = 470, hoehe = 440, mitte = x, hoch, ...figur }) => (
  <Blick x={mitte} y={y + (KOPFLAGE[figur.n] ?? 0)} hoehe={hoehe} hoch={hoch}>
    <Saal>
      <Kopf x={x} y={y} {...figur} />
      {davor}
    </Saal>
  </Blick>
);
/** Nur die Hand am Stecker; hub: wie weit sie ihn aus dem Platz gezogen hat */
const Handgriff = ({
  n,
  x,
  y,
  blick = 'rechts',
  mitte = 960,
  leiste,
  platz,
  hub = 40,
  hoehe = 420,
  hoch,
  hinter,
  children,
}) => (
  <Blick x={mitte} y={590} hoehe={hoehe} hoch={hoch}>
    <Saal>
      <R.Tisch x={960} y={960} mass={1.2} />
      <R.Leiste x={960} y={690} mass={1.5} hinten={10} hoch={{ [platz]: hub }} {...leiste} />
      {hinter}
      <P
        n={n}
        fest
        blick={blick}
        x={x}
        y={y - (hub - 40) * 1.5}
        basis={1250}
        pose={seite(greift(), MIES)}
      />
      {children}
    </Saal>
  </Blick>
);

/* Zwischenschnitte: wer gerade spricht oder schaut, groß im Bild */
const MIENEN = {
  STAUNEN: { ...STAUNEN, auf: 0.5 },
  MIES,
  NEUGIER,
  FREUDE,
  TROCKEN,
  STRAHLT,
  SCHRECK: { braue: 0.9, lid: -0.3, auf: 1, rund: 0.4 },
  WUT: { zorn: 1, braue: -0.4, lid: 0.1, winkel: -0.8, auf: 0.4 },
};
const KULISSEN = { saal: [Saal, S], platz: [Kirchplatz, DORF] };
/** wer: Name der Figur. miene: Name aus MIENEN. geste: Name aus GESTE oder [Name, Seite]. ort: Name aus KULISSEN */
const Zwischen = ({
  wer: n,
  blick = 'vorn',
  miene = 'TROCKEN',
  geste = 'frei',
  schaut = 0,
  kopf = 0,
  hoehe = 380,
  ort = 'saal',
}) => {
  const [Raum, licht] = KULISSEN[ort];
  const [name, seite] = [geste].flat();
  const haltung = seite ? GESTE[name](seite) : GESTE[name];
  const nase = { links: -60, rechts: 60 }[blick] ?? 0;
  const { t } = useLage();
  // Die ersten zwei Bilder zeigen das ruhige Gesicht, dann springt die Miene hinein
  const da = t > 0.06;
  return (
    <Blick x={960 + nase} y={470 + (KOPFLAGE[n] ?? 0)} hoehe={hoehe}>
      <Raum>
        <Kopf
          n={n}
          licht={licht}
          blick={blick}
          pose={tut(da ? haltung : {}, da ? MIENEN[miene] : {}, schaut, da ? kopf : 0)}
        />
      </Raum>
    </Blick>
  );
};

/* ---------- 1. Die Steckdose der Welt ---------- */

const Saalbild = () => (
  <Ganz hoch={{ x: 860 }}>
    <Saal>
      <Gruppe mitte={860} boden={940} mass={0.64}>
        <Fundstueck name="code-zettel" x={690} y={1000} mass={0.36} dreh={-8} hell={0.6} />
        <Fundstueck name="gummihuhn" x={1240} y={1020} mass={0.42} dreh={-6} hell={0.6} />
        <P
          n="oma"
          x={960}
          y={890}
          basis={690}
          pose={tut(HAELT, TROCKEN, -0.5)}
          haelt={[BRETT(0.8)]}
        />
        <Tisch />
        <Schminkplatz />
        <P
          n="sickelzahn"
          blick="hinten"
          x={1560}
          y={985}
          basis={600}
          pose={GESTE.huefte('rechts')}
        />
        <P
          n="bassistin"
          blick="rechts"
          x={250}
          y={960}
          hoch={{ x: 700, y: 1060 }}
          pose={seite({}, STAUNEN)}
        />
        <P
          n="gitarrist"
          blick="rechts"
          x={430}
          y={985}
          hoch={{ x: 545 }}
          pose={seite({}, NEUGIER)}
        />
        <Element name="boxenturm" zeit="nacht" x={110} y={1010} mass={1.35} />
      </Gruppe>
    </Saal>
  </Ganz>
);
const Alles = () => {
  const { film, t } = useLage();
  // Der dreizehnte Stecker sucht: hin, her, hin
  const sucht = film ? 150 * Math.sin(t * 2.6 - 1.3) : 0;
  const tippt = film ? 13 * Math.sin(t * 7.8) : 0;
  return (
    <Blick x={960} y={570} hoehe={420}>
      <Saal>
        <Tisch />
        <R.Stecker
          x={950 + sucht}
          y={500 + tippt}
          dreh={9 - sucht * 0.06}
          farbe="#E9B628"
          mass={1.15}
          kabel="Q-10 -90 60 -170T70 -400"
        />
      </Saal>
    </Blick>
  );
};

/* ---------- 2. Der Spiegel ---------- */

const WasHaengt = () => (
  <Gross
    n="gitarrist"
    blick="rechts"
    x={560}
    mitte={640}
    hoehe={480}
    hoch={{ x: 590 }}
    pose={seite({ kopf: 8 }, { ...NEUGIER, auf: 0.3, blick_y: 0.6 })}
  />
);
const Brett = () => (
  <Blick x={960} y={560} hoehe={420}>
    <Saal>
      <Klemmbrett x={960} y={560} mass={3.4} dreh={-5} />
    </Saal>
  </Blick>
);
const OmasAugen = () => (
  <Gross
    n="oma"
    hoehe={330}
    pose={tut({}, { ...TROCKEN, lid: 0.35 }, -0.8, 3)}
    davor={<Klemmbrett x={960} y={895} mass={4} dreh={-3} />}
  />
);

const Links = () => (
  <Blick x={960} y={520} hoehe={900} hoch={{ x: 1000 }}>
    <Saal>
      <R.Spiegel x={1040} y={800} b={620} h={640} fuss={220}>
        <Spiegelbild basis={1500} y={690} pose={tut(GESTE.hand_am_mund, STRAHLT, 0.5, -9)} />
      </R.Spiegel>
      <P
        n="sickelzahn"
        blick="hinten"
        x={480}
        y={1260}
        hoch={{ x: 800, y: 1330 }}
        basis={1080}
        pose={GESTE.huefte('links')}
      />
    </Saal>
  </Blick>
);
const Lebenswichtig = () => (
  <Blick x={980} y={470} hoehe={560}>
    <Saal>
      <Schminkplatz x={1590} y={760} mass={0.95} />
      <P
        n="saengerin"
        blick="rechts"
        x={800}
        y={985}
        basis={760}
        pose={seite(ZEIGT, { ...MIES, auf: 0.35 })}
      />
      <P
        n="sickelzahn"
        blick="links"
        x={1210}
        y={985}
        basis={740}
        pose={seite({ kopf: -6, oberarm_fern: 40, unterarm_fern: 96 }, { ...STRAHLT, lid: 0.35 })}
      />
    </Saal>
  </Blick>
);

/* ---------- 3. Bim ---------- */

/** Sekunde des Glockenschlags */
const BIM = 0.9;

const Lampen = () => (
  <Blick x={1180} y={360} hoehe={440}>
    <Saal>
      <R.Spiegel x={1040} y={900} b={620} h={740} fuss={220}>
        <Spiegelbild basis={2100} x={335} y={990} pose={tut({}, STRAHLT, 0.7, -5)} />
      </R.Spiegel>
    </Saal>
  </Blick>
);
const Raus = () => (
  <Gross
    n="saengerin"
    blick="rechts"
    x={760}
    mitte={810}
    hoehe={380}
    pose={seite({}, { ...MIES, auf: 0.4 })}
  />
);

const Bim = () => {
  const { film, t } = useLage();
  // Einmal ausholen, anschlagen, dann bleibt sie schräg in der Luft stehen
  const schwingt = film && t < BIM;
  const dreh = schwingt ? -26 * Math.cos((t / BIM) * Math.PI) : 26;
  return (
    <Ganz hoch={{ x: 930 }}>
      <Glockenstube>
        <Glocke
          x={900}
          y={290}
          dreh={dreh + (film && !schwingt ? 1.6 * Math.exp(-(t - BIM) * 5) * Math.sin(t * 60) : 0)}
          kloeppel={schwingt ? dreh * -0.35 : -9}
          mass={1.15}
        />
        <Ruf
          text="Bim"
          x={1300}
          y={640}
          groesse={210}
          mass={film ? sprung(t, BIM) : 1}
          hoch={{ x: 930, y: 940, groesse: 190 }}
        />
      </Glockenstube>
    </Ganz>
  );
};
/** Hub beim Herausziehen: erst ruckelt die Hand, bei `ab` gibt der Stecker nach */
const heraus = ({ film, t }, ab, weit = 78) =>
  film ? (t < ab ? 2 + 2 * Math.sin(t * 21) : zug(t, ab, ab + 0.22, 2, weit)) : 40;
/** Hineinstecken bis zur Sekunde `ab`: Die Hand schießt von rechts herein (dx), dann drückt sie nach unten (hub) */
const hinein = ({ film, t }, ab) =>
  film
    ? { hub: zug(t, ab - 0.16, ab, 62, 0), dx: zug(t, ab - 0.5, ab - 0.2, 900, 0) }
    : { hub: 40, dx: 0 };
/** Stecker mit Lampenkette, den Sickelzahn hereinbringt; px: Mitte des Platzes */
const Lampenstecker = ({ px, art, hub, dx, ...kette }) =>
  dx > 890 ? null : (
    <>
      {dx > 0 && <R.Stecker x={px + dx} y={615 - hub * 1.5} mass={1.5} art={art} />}
      <R.Lampenkette von={[px + dx, 534 - hub * 1.5]} mass={1.1} zahl={7} {...kette} />
    </>
  );
const Zieht = () => {
  const lage = useLage();
  return (
    <Handgriff
      n="saengerin"
      x={465}
      y={1240}
      hoch={{ x: 790, hoehe: 900 }}
      platz={3}
      hub={heraus(lage, lage.ende + 0.2)}
    />
  );
};
/* Liegt auf dem Kirchplatz, in jeder Einstellung an derselben Stelle */
const PLATZFUNDE = (
  <>
    <Fundstueck name="klopapier" x={932} y={905} mass={0.34} hell={0.62} />
    <Fundstueck name="kassette" x={1322} y={930} mass={0.3} dreh={8} hell={0.62} />
  </>
);
const Hund = je((ort) => <Element name="dorfhund" zeit="nacht" spiegeln {...ort} />);
const Lauschen = () => (
  <Blick x={1000} y={650} hoehe={860}>
    <Kirchplatz>
      {PLATZFUNDE}
      {[
        ['baecker', 340, 985, GESTE.hoch('rechts'), 0.6, 5, { x: 765, y: 905, basis: 400 }],
        ['feuerwehrfrau', 580, 1000, GESTE.hand_am_mund, 0.4, 4, { x: 905, y: 915, basis: 400 }],
        ['buergermeister', 830, 980, GESTE.spaehen, 0.2, 2, { x: 835, y: 1040, basis: 440 }],
        ['kind-1', 1030, 1020, GESTE.zeigen('rechts'), 0, 0, { x: 1010, y: 1050, basis: 440 }],
        [
          'handwerkerin',
          1240,
          985,
          GESTE.huefte('links'),
          -0.3,
          -3,
          { x: 1090, y: 905, basis: 400 },
        ],
        ['buerger-3', 1470, 1000, GESTE.gruss('links'), -0.7, -6, { x: 1235, y: 915, basis: 400 }],
      ].map(([n, x, y, geste, blick, kopf, hoch]) => (
        <F
          key={n}
          n={n}
          licht={DORF}
          x={x}
          y={y}
          hoch={hoch}
          basis={500}
          pose={tut(geste, { ...STAUNEN, blick_y: -0.9, auf: 0.1 }, blick, kopf)}
        />
      ))}
      <Hund x={1640} y={1030} mass={0.42} hoch={{ x: 1185, y: 1050, mass: 0.34 }} />
    </Kirchplatz>
  </Blick>
);

/* ---------- 4. Das Maar läuft ab ---------- */

const BamFehlt = () => (
  <Gross n="oma" hoehe={360} pose={tut({}, { ...REDET, blick_y: 0.8 }, 0.5, 6)} />
);
const KeinBam = () => (
  <Blick x={1040} y={525} hoehe={270} hoch={{ x: 990, hoehe: 620 }}>
    <Saal>
      <Kopf n="oma" pose={tut({}, { ...REDET, lid: 0.4, blick_x: 0.8 }, 0.7, -4)} />
    </Saal>
  </Blick>
);
/** Das Ungeheuer mit Badekappe; beide bewegen sich als Ganzes, damit die Kappe sitzen bleibt */
const Ungeheuer = ({ x, y, mass, haube: [hx, hy, hm] }) => {
  const { film, t, laut } = useLage();
  const auf = laut('ungeheuer') ?? 0;
  const dreh = film ? 0.9 * Math.sin(t * 1.6) + 2.2 * auf * Math.sin(t * 13) : 0;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `${x}px ${y}px`,
        transform: `translateY(${-9 * auf}px) rotate(${dreh}deg)`,
      }}
    >
      <Element
        name="ungeheuer"
        zeit="nacht"
        x={x}
        y={y}
        mass={mass}
        ruhig={film ? ['kopf', 'hals'] : undefined}
      />
      <Duschhaube x={hx} y={hy} mass={hm} dreh={-6} />
    </div>
  );
};
const Gurgelt = () => {
  const { film, t, u } = useLage();
  return (
    <Blick x={775} y={915} hoehe={400} hoch={{ x: 790, hoehe: 1080 }}>
      <LeeresMaar>
        <Abfluss x={620} y={960} mass={0.9} />
        <Ruck x={film ? 26 * Math.sin(t * 2.4) - 40 * u : 0} y={film ? 9 * Math.sin(t * 4.8) : 0}>
          <Ente
            x={940}
            y={1010}
            mass={2.4}
            dreh={film ? 5 * Math.sin(t * 4.1) : 0}
            hoch={{ x: 950, mass: 2 }}
          />
        </Ruck>
      </LeeresMaar>
    </Blick>
  );
};

const Leergelaufen = () => (
  <Ganz hoch={{ x: 1000 }}>
    <LeeresMaar>
      <Gruppe mitte={1000} boden={880} mass={0.64}>
        <Fundstueck
          name="fischgraete"
          x={205}
          y={1020}
          hoch={{ x: 1180, y: 1020 }}
          mass={0.42}
          dreh={-9}
          hell={0.65}
        />
        <Fundstueck
          name="badelatschen"
          x={1650}
          y={1000}
          hoch={{ x: 1400, y: 1055 }}
          mass={0.42}
          dreh={12}
          hell={0.65}
        />
        <Maibaum x={225} y={790} mass={0.36} dreh={-3} hoch={{ x: 840, y: 1115, mass: 0.58 }} />
        <Ungeheuer x={820} y={850} mass={1.15} haube={[903, 462, 0.8]} />
        <Abfluss x={620} y={960} mass={0.9} />
        <Ente x={1330} y={985} mass={2} />
      </Gruppe>
    </LeeresMaar>
  </Ganz>
);
const Frech = () => (
  <Blick x={1010} y={350} hoehe={330}>
    <LeeresMaar>
      <Ungeheuer x={820} y={850} mass={1.6} haube={[935, 306, 1.1]} />
    </LeeresMaar>
  </Blick>
);

const AmGrund = () => (
  <Blick x={820} y={800} hoehe={540} hoch={{ x: 1070, hoehe: 960 }}>
    <LeeresMaar>
      <Maibaum x={650} y={820} mass={0.9} dreh={-3} />
      <Fundstueck name="fischgraete" x={1130} y={985} mass={0.5} dreh={-9} hell={0.65} />
    </LeeresMaar>
  </Blick>
);

/* ---------- 5. Wettziehen ---------- */

const Wettziehen = () => {
  const { film, t } = useLage();
  // abwechselnd: Sie zieht, er steckt
  const sie = film ? 14 * Math.sin(t * 7) : 0;
  const er = film ? 14 * Math.sin(t * 7 + 2.4) : 0;
  return (
    <Blick x={960} y={560} hoehe={640} hoch={{ hoehe: 1080 }}>
      <Saal>
        <Gruppe boden={930} mass={0.52}>
          <P
            n="oma"
            x={960}
            y={890}
            basis={690}
            pose={tut(HAELT, { ...TROCKEN, lid: 0.35 })}
            haelt={[BRETT(0.8)]}
          />
          <Tisch hoch={{ 0: 26 + sie, 11: 26 + er }} ohneKabel={[3, 8]} />
          <Schminkplatz x={1740} />
          <R.Lampenkette
            von={[810, 574]}
            ueber={[1120, 330]}
            bis={[1560, 480]}
            zahl={13}
            mass={0.6}
          />
          <R.Lampenkette
            von={[1110, 574]}
            ueber={[1300, 420]}
            bis={[1580, 560]}
            zahl={8}
            mass={0.6}
          />
          <P
            fest
            n="saengerin"
            blick="rechts"
            x={480}
            y={985}
            pose={seite(greift({ unterarm_fern: 44 + sie * 0.5 }), { ...MIES, auf: 0.3 })}
          />
          <P
            fest
            n="sickelzahn"
            blick="links"
            x={1450}
            y={985}
            pose={seite(greift({ unterarm_fern: 44 + er * 0.5 }), STRAHLT)}
          />
          <P n="gitarrist" blick="rechts" x={240} y={960} pose={seite({}, STAUNEN)} />
        </Gruppe>
      </Saal>
    </Blick>
  );
};
const War = () => {
  const lage = useLage();
  // Er steckt, bevor sie ausgeredet hat
  const { hub, dx } = hinein(lage, lage.film ? lage.saetze[1][3] + 0.1 : 0);
  return (
    <Handgriff
      n="sickelzahn"
      blick="links"
      x={955 + dx}
      y={1205}
      mitte={830}
      hoehe={380}
      platz={3}
      hub={hub}
      hinter={
        <Lampenstecker
          px={735}
          art={4}
          hub={hub}
          dx={dx}
          ueber={[640 + dx, 300]}
          bis={[330, 520]}
        />
      }
      leiste={dx > 0 ? { ohne: [3] } : { ohneKabel: [3] }}
    />
  );
};
const ZiehtAuch = () => {
  const { hub, dx } = hinein(useLage(), 0.85);
  return (
    <Handgriff
      n="sickelzahn"
      blick="links"
      x={1405 + dx}
      y={1205}
      hoch={{ x: 1090 }}
      platz={8}
      hub={hub}
      hinter={
        <Lampenstecker
          px={1185}
          art={9}
          hub={hub}
          dx={dx}
          ueber={[1060 + dx, 330]}
          bis={[830, 440]}
        />
      }
      leiste={dx > 0 ? { ohne: [8], ohneKabel: [3] } : { ohneKabel: [3, 8] }}
    >
      <R.Lampenkette von={[735, 534]} ueber={[640, 340]} bis={[420, 470]} mass={1.1} zahl={5} />
    </Handgriff>
  );
};
/* Krake, Blume und Schnecke in Paris: nur ihre Augen leuchten noch */
const PARISER_AUGEN = [
  [468, 447, 0.72],
  [826, 318, 0.78],
  [1349, 226, 0.82],
];
const ParisAus = () => {
  const { film, t } = useLage();
  // Erst ist alles an, dann flackert es einmal und ist aus
  const an = film && (t < 0.8 || (t > 0.88 && t < 0.98));
  return (
    <Ganz hoch={{ x: 690 }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: an ? 'none' : 'brightness(0.33) saturate(0.55)',
        }}
      >
        <Stadt />
      </div>
      {PARISER_AUGEN.map(
        ([x, y, mass], i) =>
          !an && <Augenpaar key={x} ab={1.2 + i * 0.22} x={x} y={y} mass={mass} blick={[0, 0.3]} />,
      )}
    </Ganz>
  );
};

/* ---------- 6. Der Schlagzeuger geht aus ---------- */

const Wichtig = () => (
  <Gross
    n="gitarrist"
    blick="rechts"
    x={520}
    mitte={560}
    hoehe={320}
    pose={seite({}, { ...STAUNEN, auf: 0.3 })}
  />
);
const WarIchDrauf = () => (
  <Gross
    n="sickelzahn"
    blick="links"
    x={1420}
    mitte={1350}
    hoehe={480}
    pose={seite({ kopf: -4, oberarm_fern: 40, unterarm_fern: 96 }, { ...STRAHLT, lid: 0.3 })}
  />
);
const KeinNetz = () => {
  const { film, t } = useLage();
  return (
    <Blick x={700} y={480} hoehe={560}>
      <Saal>
        <HandyInHand x={690} y={480} mass={0.86} dreh={film ? -5 + 4 * Math.sin(t * 5.5) : -5} />
      </Saal>
    </Blick>
  );
};
const MerktMan = () => (
  <Blick x={940} y={520} hoehe={560}>
    <Saal>
      <Kopf
        fest
        n="gitarrist"
        gross={1150}
        x={960}
        y={450}
        pose={tut(
          {
            oberarm_links: 14,
            unterarm_links: -104,
            kurz_oberarm_links: 0.86,
            hand_form_links: 'faust',
          },
          { ...TROCKEN, auf: 0.2, blick_y: 0.8 },
          0.4,
          5,
        )}
        haelt={[ding('links', HandyRuecken, 1150, 0.95)]}
      />
    </Saal>
  </Blick>
);
/* Von hinten nach vorn: [x, y, Größe, Deckelspalt] */
const TONNEN = [
  [1700, 800, 0.36, 0],
  [1610, 815, 0.42, 0],
  [1510, 832, 0.49, 5],
  [1398, 852, 0.57, 0],
  [1270, 876, 0.67, 0],
  [1118, 905, 0.79, 9],
  [935, 942, 0.95, 0],
  [710, 988, 1.15, 0],
];
const Tonnen = () => {
  const { film, t } = useLage();
  // Ungeduldig klappern sie der Reihe nach mit den Deckeln
  const klappert = (i) => (film && t > 1 ? 15 * Math.max(0, Math.sin((t - 1) * 5 - i * 0.7)) : 0);
  return (
    <Blick x={1130} y={730} hoehe={640}>
      <Kirchplatz>
        {TONNEN.map(([x, y, mass, offen], i) => (
          <Tonne
            key={x}
            x={x}
            y={y}
            mass={mass}
            // Auf der vorletzten sitzt die Katze
            offen={i === 6 ? 0 : offen + klappert(i)}
            aufkleber="dienstags"
          />
        ))}
        <Element name="dorfkatze-sitzt" zeit="nacht" x={935} y={712} mass={0.3} />
      </Kirchplatz>
    </Blick>
  );
};
const Dienstag = () => {
  const { film, t } = useLage();
  const seit = t - 0.6;
  return (
    <Blick x={1418} y={470} hoehe={330}>
      <Saal>
        <R.Kalender
          weg={film && seit < 0 ? undefined : 'Dienstag'}
          x={1418}
          y={500}
          mass={0.8}
          dreh={-1}
        />
        {film && seit > 0 && seit < 1.2 && (
          <R.Kalendertag
            tag="Dienstag"
            x={1418 + 34 * Math.sin(seit * 6)}
            y={458 + 190 * seit * seit + 40 * seit}
            mass={0.8}
            dreh={-1 + 26 * seit + 9 * Math.sin(seit * 8)}
          />
        )}
      </Saal>
    </Blick>
  );
};
const Geburtstag = () => (
  <Gross
    n="bassistin"
    blick="rechts"
    x={1000}
    y={540}
    mitte={1130}
    hoehe={540}
    pose={seite({ kopf: 8 }, { ...STAUNEN, winkel: -0.6, blick_y: 0.6 })}
    davor={
      <>
        <R.Tisch x={1420} y={1010} b={560} />
        <Element name="kuchen" zeit="nacht" x={1310} y={758} mass={1.7} />
      </>
    }
  />
);
const JetztNicht = () => (
  <Gross
    n="oma"
    blick="links"
    x={1420}
    mitte={1380}
    hoehe={340}
    pose={seite({}, { ...REDET, lid: 0.35 })}
  />
);

const Aus = () => (
  <Blick x={960} y={600} hoehe={800} hoch={{ x: 960 }}>
    <Saal>
      <Gruppe boden={960} mass={0.52}>
        <Flaeche>
          <R.Kabel d="M985 960Q1060 1010 1130 965T1215 985" farbe="#E42441" dicke={11} />
        </Flaeche>
        <P
          n="gitarrist"
          blick="rechts"
          x={470}
          y={985}
          basis={700}
          pose={seite({ oberarm_fern: 34, unterarm_fern: 70 }, { ...STAUNEN, auf: 0.5 })}
        />
        <div style={{ filter: 'grayscale(1) brightness(0.8)' }}>
          <P
            n="schlagzeuger"
            starr
            x={920}
            y={985}
            basis={700}
            pose={tut(
              { ...GESTE.gruss('rechts'), oberkoerper: 5 },
              { lid: 0.62, auf: 0.6, blick_y: -0.9 },
              0,
              13,
            )}
          />
        </div>
        <R.Stecker x={1275} y={990} dreh={-84} mass={1.3} />
        <P
          n="bassistin"
          blick="links"
          x={1440}
          y={965}
          basis={700}
          pose={seite({ oberarm_fern: 30, unterarm_fern: 100 }, { winkel: 0.8, lid: 0.4 })}
        />
      </Gruppe>
    </Saal>
  </Blick>
);

/* ---------- 7. Alles zurück, nur falsch ---------- */

const Redet = () => (
  <Gross
    n="schlagzeuger"
    hoehe={330}
    pose={tut({}, { braue: 0.7, auf: 0.8, strahlen: 0.5 }, 0.3, 6)}
  />
);
const Gezogen = () => {
  const { film, t } = useLage();
  // Er rutscht über den Boden, hüpft einmal und bleibt liegen
  const dx = film ? zug(t, 0, 0.4, -130, 0) : 0;
  const dy = film && t < 0.55 ? -26 * Math.abs(Math.sin((t / 0.55) * Math.PI * 2)) * (1 - t) : 0;
  return (
    <Blick x={1180} y={960} hoehe={230}>
      <Saal>
        <Flaeche>
          <R.Kabel
            d={`M800 900Q${960 + dx / 2} 1010 ${1130 + dx} ${965 + dy}T${1215 + dx} ${985 + dy}`}
            farbe="#E42441"
            dicke={11}
          />
        </Flaeche>
        <R.Stecker x={1275 + dx} y={990 + dy} dreh={-84} mass={1.3} />
      </Saal>
    </Blick>
  );
};
const Gleich = () => (
  <Gross
    n="bassistin"
    blick="links"
    x={1380}
    mitte={1330}
    hoehe={400}
    pose={seite({}, { winkel: 0.8, lid: 0.45, auf: 0.15 })}
  />
);

const TAUSCH = [7, 4, 10, 1, 8, 11, 0, 9, 2, 5, 3, 6];
const Salat = () => {
  const { film, t } = useLage();
  // Einer nach dem anderen fährt in seinen falschen Platz
  const hoch = Object.fromEntries(
    TAUSCH.map((n, i) => [i, film ? zug(t, 0.1 + n * 0.14, 0.32 + n * 0.14, 120, 0) : 0]),
  );
  return (
    <Blick x={960} y={570} hoehe={330}>
      <Saal>
        <Tisch tausch={TAUSCH} hoch={hoch} />
      </Saal>
    </Blick>
  );
};
const Welcher = () => (
  <Gross
    n="gitarrist"
    hoehe={560}
    pose={tut({}, { ...NEUGIER, auf: 0.25, blick_y: 0.9 }, -0.4, -6)}
    davor={<R.Leiste x={960} y={880} mass={1.4} hinten={10} tausch={TAUSCH} />}
  />
);
/** Größe der Hupe: Bei jedem Ton in `ab` (Sekunde) bläht sie sich auf */
const hupt = ({ film, t }, ab) =>
  film
    ? ab.reduce((m, s) => Math.max(m, t > s && t < s + 0.5 ? 1.05 + 0.04 * Math.sin(t * 50) : 1), 1)
    : 1;
/** Sekunden, in denen es auf dem Kirchplatz hupt */
const TROET = [0.15, 0.95, 1.75];
const Hupen = () => (
  <Blick x={900} y={250} hoehe={330}>
    <Kirchplatz>
      <R.Hupe x={930} y={250} mass={0.9 * hupt(useLage(), [0.45])} />
    </Kirchplatz>
  </Blick>
);
/** Der Eiffelturm schlägt bei 0,5 s und dann alle 1,8 s nach rechts aus */
const TURM = { ab: 0.5, runde: 1.8 };
const TurmLaeutet = () => {
  const { film, t } = useLage();
  const seit = (((t - TURM.ab) % TURM.runde) + TURM.runde) % TURM.runde;
  const laeutet = !film || (t > TURM.ab && seit < 1.1);
  return (
    <Blick x={1105} y={330} hoehe={620}>
      <Stadt turm={film ? 13 * Math.cos((seit / TURM.runde) * Math.PI * 2) : 13} />
      {laeutet && (
        <>
          <R.Schwung x={1290} y={130} />
          <R.Schwung x={1040} y={130} seite={-1} />
          <Ruf
            text="Bim"
            x={1480}
            y={150}
            groesse={110}
            mass={film ? sprung(seit, 0) : 1}
            hoch={{ x: 1120, y: 830, groesse: 170 }}
          />
        </>
      )}
    </Blick>
  );
};
const KircheHupt = () => {
  const lage = useLage();
  const { film, t } = lage;
  return (
    <Blick x={930} y={590} hoehe={860}>
      <Kirchplatz>
        {PLATZFUNDE}
        <R.Hupe x={930} y={250} mass={0.9 * hupt(lage, TROET)} />
        <Ruf
          text="Trööt!"
          mass={film ? sprung(t, TROET.findLast((s) => t >= s) ?? 9) : 1}
          x={560}
          y={290}
          groesse={130}
          dreh={-4}
          hoch={{ x: 905, y: 185, groesse: 112 }}
        />
        {[
          ['baecker', 420, 985, GESTE.ohren_zu, 6, { x: 715, y: 925, basis: 400 }],
          ['buergermeister', 700, 975, GESTE.ohren_zu, 4, { x: 845, y: 1040, basis: 430 }],
          ['kind-1', 1150, 1000, GESTE.jubel, -4, { x: 1010, y: 1050, basis: 430 }],
          ['handwerkerin', 1400, 980, GESTE.ohren_zu, -6, { x: 1140, y: 930, basis: 400 }],
        ].map(([n, x, y, geste, kopf, hoch]) => (
          <F
            key={n}
            n={n}
            licht={DORF}
            x={x}
            y={y}
            hoch={hoch}
            basis={500}
            pose={tut(geste, n === 'kind-1' ? FREUDE : { ...MIES, lid: 0.6 }, 0, kopf)}
          />
        ))}
      </Kirchplatz>
    </Blick>
  );
};
const SoGut = () => (
  <Blick x={960} y={520} hoehe={900} hoch={{ x: 1000 }}>
    <Saal>
      <R.Spiegel x={1060} y={800} b={620} h={640} fuss={220}>
        <Ungeheuer x={-120} y={20} mass={1.35} haube={[-22, -436, 0.93]} />
      </R.Spiegel>
      <P
        n="sickelzahn"
        blick="rechts"
        x={450}
        y={1260}
        hoch={{ x: 790, y: 1400 }}
        basis={1080}
        pose={seite({ oberarm_fern: 24, unterarm_fern: 112 }, { ...STAUNEN, winkel: 0.6 })}
      />
    </Saal>
  </Blick>
);

/* ---------- 8. Der letzte Stecker ---------- */

const Navi = () => (
  <Gross
    n="schlagzeuger"
    gross={1200}
    mitte={1100}
    y={520}
    hoehe={600}
    pose={tut(GESTE.zeigen('links'), { braue: 0.6, auf: 0.35, breit: 0.3 })}
  />
);
const Immerhin = () => (
  <Gross
    n="gitarrist"
    x={620}
    hoehe={340}
    pose={tut({}, { ...TROCKEN, lid: 0.4, auf: 0.2 }, 0.9, -4)}
  />
);

const Reicht = () => (
  <Gross n="saengerin" hoehe={170} pose={tut({}, { zorn: 0.9, braue: -0.4, lid: 0.25 }, 0.7)} />
);
const Letzter = () => (
  <Handgriff
    n="saengerin"
    x={1028}
    y={1230}
    mitte={1230}
    platz={9}
    hub={heraus(useLage(), 0.45, 70)}
  />
);
const Schwarz = () => <Nacht />;
const Finster = () => (
  <Nacht>
    <Auge
      n="saengerin"
      ab={1.0}
      hoch={{ x: 300, y: 680, mass: 1.35 }}
      x={420}
      y={520}
      blick={[0.8, 0]}
    />
    <Auge
      n="gitarrist"
      ab={1.25}
      hoch={{ x: 690, y: 480, mass: 1.35 }}
      x={640}
      y={330}
      blick={[0.8, 0.5]}
    />
    <Auge
      n="oma"
      ab={0.5}
      hoch={{ x: 560, y: 880, mass: 1.35 }}
      x={980}
      y={470}
      lid={0.35}
      blick={[0, 0.9]}
    />
    <Auge
      n="bassistin"
      ab={1.6}
      hoch={{ x: 820, y: 1130, mass: 1.35 }}
      x={1230}
      y={600}
      blick={[-0.8, -0.3]}
    />
    <Auge
      n="sickelzahn"
      ab={2.2}
      hoch={{ x: 340, y: 1300, mass: 1.5 }}
      x={1560}
      y={420}
      blick={[-0.9, 0]}
      mass={1.1}
    />
  </Nacht>
);

/* ---------- 9. Konzert im Dunkeln ---------- */

const Konzert = () => {
  const { film, t, ende } = useLage();
  const spielt = film ? ende + 0.45 : undefined;
  return (
    <Nacht>
      <Auge
        wippt={spielt}
        n="saengerin"
        hoch={{ x: 540, y: 800, mass: 1.7 }}
        x={760}
        y={470}
        froh
        mass={1.15}
      />
      <Auge
        wippt={spielt}
        n="gitarrist"
        hoch={{ x: 270, y: 570, mass: 1.45 }}
        x={420}
        y={350}
        lid={0.4}
        blick={[0.2, 0.9]}
      />
      <Auge
        wippt={spielt}
        n="bassistin"
        hoch={{ x: 820, y: 980, mass: 1.45 }}
        x={1130}
        y={530}
        froh
      />
      <Auge
        wippt={spielt}
        n="schlagzeuger"
        hoch={{ x: 770, y: 560, mass: 1.45 }}
        x={1430}
        y={400}
        blick={[-0.6, 0]}
      />
      {(!film || t > spielt) && (
        <Ruck y={film ? -14 * Math.sin(t * 5) : 0}>
          <Noten x={600} y={250} hoch={{ x: 400, y: 340, mass: 1.3 }} mass={1.1} />
          <Noten x={1290} y={260} hoch={{ x: 850, y: 330, mass: 1.1 }} mass={0.9} farbe="#8300E9" />
        </Ruck>
      )}
      {(!film || t > 0.35) && (
        <Laempchen x={210} y={640} mass={1.3} hoch={{ x: 200, y: 1300, mass: 2 }} />
      )}
    </Nacht>
  );
};
const NichtDa = () => (
  <Nacht>
    <Auge
      n="sickelzahn"
      hoch={{ x: 620, y: 720, mass: 3.4 }}
      x={1240}
      y={520}
      mass={3}
      blick={[-0.6, -0.5]}
    />
    <Auge
      n="saengerin"
      hoch={{ x: 330, y: 1240, mass: 2.2 }}
      x={430}
      y={560}
      mass={2}
      blick={[0.9, 0]}
      lid={0.3}
    />
  </Nacht>
);
const Montag = () => (
  <Nacht>
    <Auge
      n="oma"
      hoch={{ x: 590, y: 1180, mass: 3.4 }}
      x={1180}
      y={540}
      mass={3}
      lid={0.4}
      blick={[-0.3, 0.8]}
    />
    <Auge
      n="gitarrist"
      hoch={{ x: 400, y: 640, mass: 2.2 }}
      x={420}
      y={400}
      mass={1.8}
      blick={[0.7, 0.4]}
    />
  </Nacht>
);
/* Das ganze Dorf im Dunkeln, vorn größer */
const volk = (breite, reihen, oben, tiefe) =>
  Array.from({ length: reihen }, (_, reihe) => {
    const vorn = (reihe * 7) / (reihen - 1);
    const abstand = 98 + vorn * 13;
    return Array.from({ length: Math.ceil(breite / abstand) + 1 }, (_, i) => {
      const z = (was) => random(`volk-${reihe}-${i}-${was}`) - 0.5;
      return {
        x: (i + (reihe % 2) / 2) * abstand + z('x') * abstand * 0.34,
        y: oben + vorn * tiefe + z('y') * 28,
        mass: 0.38 + vorn * 0.065 + z('mass') * 0.08,
        farbe: ['#8f7a2c', '#3f8f3a', '#2f9d9d', '#8300E9', '#7a4d28'][
          Math.floor((z('farbe') + 0.5) * 5)
        ],
      };
    });
  }).flat();
const VOLK = {
  bam: { quer: volk(1920, 8, 585, 65), hoch: volk(1080, 14, 900, 138) },
  kommt: { quer: volk(1920, 8, 130, 104), hoch: volk(1080, 20, 130, 205) },
};
/** auf(anteil): Sekunde, in der die Augen aufgehen; anteil 0 ganz hinten, 1 ganz vorn */
const Volk = ({ was, blick, auf = () => -1, froh }) => {
  const { film, t } = useLage();
  const alle = VOLK[was][useFormat()];
  return alle.map((a, i) => {
    const w = phase(`volk-${i}`);
    if (film && (t < auf(i / alle.length) + w * 0.07 || (!froh && blinzeln(t, w) > 0.6)))
      return null;
    return <R.Augenpaar key={`${a.x}-${a.y}`} {...a} blick={blick(a, i)} froh={froh} />;
  });
};
const Bam = () => {
  const { film, t, saetze } = useLage();
  return (
    <Nacht>
      <Ruf
        text="Bam!"
        mass={film ? sprung(t, 0.04) : 1}
        x={960}
        y={440}
        groesse={360}
        hoch={{ x: 540, y: 790, groesse: 330 }}
        dreh={-3}
      />
      <Volk
        was="bam"
        blick={(a) => [(960 - a.x) / 960, -1]}
        froh={film && t > saetze[0][3] - 0.1}
      />
    </Nacht>
  );
};
const Schluss = () => <Terminbild ab={useLage().film ? 0.6 : -6} />;

/* ---------- Die Muffs hinter der Steckdose ---------- */

/** Bild eines Muffs im Film: offener Mund zu jedem Laut, sonst zu. Die Ansicht bleibt. */
const mundbild = (bild, auf) => {
  const [, miene, ansicht] = bild.match(/^(.+?)_((?:halb|seite)_.+|vorn)$/);
  if (auf > 0.3) return `${miene === 'selbstzufrieden' ? 'und_ich' : 'meckert'}_${ansicht}`;
  return `${miene === 'meckert' ? 'beleidigt' : miene}_${ansicht}`;
};
/** zappelt: wie heftig er sich gegen Kabel wehrt, in Grad */
const LebenderMuff = ({ wer, bild, dreh = 0, zappelt = 0, ...ort }) => {
  const { film, t, laut, spur } = useLage();
  if (!film) return <Muff bild={bild} dreh={dreh} {...ort} />;
  const auf = laut(wer) ?? 0;
  const w = wer === 'klein' ? 0 : 2;
  return (
    <Muff
      bild={spur(wer).length ? mundbild(bild, auf) : bild}
      dreh={dreh + zappelt * Math.sin(t * (wer === 'klein' ? 13 : 5) + w) * Math.max(0.35, auf)}
      quetsch={1 + 0.014 * Math.sin(t * 2.2 + w) + 0.05 * auf}
      {...ort}
    />
  );
};
const Klein = je((ort) => <LebenderMuff wer="klein" x={1180} y={890} mass={0.95} {...ort} />);
const Breit = je((ort) => (
  <LebenderMuff wer="breit" figur="breider-muff" x={700} y={900} mass={0.95} {...ort} />
));
const Gebrumm = () => (
  <Ganz hoch={{ x: 960 }}>
    <Dahinter>
      <Breit bild="ratlos_halb_rechts" hoch={{ x: 870, y: 860, mass: 0.8 }} />
      <Klein bild="meckert_halb_links" x={1270} hoch={{ x: 1120, y: 1020, mass: 0.75 }} />
    </Dahinter>
  </Ganz>
);
const Hoerst = () => (
  <Blick x={1250} y={700} hoehe={520} hoch={{ x: 1200 }}>
    <Dahinter ohne={2}>
      <Breit bild="stimmt_zu_halb_rechts" x={820} hoch={{ x: 1110, y: 860, mass: 0.8 }} />
      <Klein bild="selbstzufrieden_halb_links" x={1330} hoch={{ x: 1350, y: 1010, mass: 0.75 }} />
    </Dahinter>
  </Blick>
);
const Nudeltag = () => (
  <Blick x={760} y={690} hoehe={500}>
    <Dahinter ohne={5}>
      <Klein bild="selbstzufrieden_seite_links" x={1360} hoch={{ x: 895, y: 1020, mass: 0.7 }} />
      <Breit bild="ratlos_vorn" x={730} hoch={{ x: 720, y: 860, mass: 0.85 }} />
    </Dahinter>
  </Blick>
);
const Verheddert = () => (
  <Blick x={960} y={700} hoehe={700}>
    <Dahinter wirr>
      <Breit
        bild="ertappt_vorn"
        x={680}
        dreh={-7}
        zappelt={2.5}
        hoch={{ x: 860, y: 870, mass: 0.8 }}
      />
      <Klein
        bild="meckert_vorn"
        zappelt={5}
        x={1290}
        y={860}
        dreh={12}
        hoch={{ x: 1120, y: 1020, mass: 0.75 }}
      />
    </Dahinter>
  </Blick>
);
/* Im Dunkeln erkennt man sie an den Augen: eng und schmal der kleine, weit und müde der breide */
const KLEIN_AUGE = { farbe: '#a3303a', weit: 44 };
const KleinAuge = (ort) => <Augenpaar wer="klein" {...KLEIN_AUGE} lid={0.32} {...ort} />;
const BREIT_AUGE = { farbe: '#8f8a4e', weit: 92 };
const BreitAuge = (ort) => <Augenpaar wer="breit" {...BREIT_AUGE} lid={0.5} {...ort} />;
const Geschafft = () => (
  <Nacht>
    <BreitAuge x={620} hoch={{ x: 400, y: 760, mass: 2.6 }} y={600} mass={2.6} blick={[0.7, 0]} />
    <KleinAuge
      x={1370}
      hoch={{ x: 700, y: 1210, mass: 2.4 }}
      y={690}
      mass={2.3}
      blick={[-0.8, -0.2]}
    />
  </Nacht>
);
const Kommen = () => (
  <Nacht>
    <Volk
      was="kommt"
      auf={(anteil) => 0.1 + 2.1 * anteil}
      blick={(_, i) => [i % 2 ? 0.8 : 0.5, 0.2]}
    />
    <Laempchen x={1730} y={960} mass={1.6} hoch={{ x: 930, y: 1780, mass: 2 }} />
  </Nacht>
);
const Toben = () => {
  const { film, t } = useLage();
  return (
    <Nacht>
      <Ruck x={film ? 9 * Math.sin(t * 27) : 0} y={film ? 7 * Math.sin(t * 19) : 0}>
        <KleinAuge
          x={1180}
          hoch={{ x: 560, y: 760, mass: 4 }}
          y={500}
          mass={4.4}
          lid={0.42}
          zorn={1}
          blick={[-0.7, 0]}
        />
      </Ruck>
      <BreitAuge
        x={330}
        hoch={{ x: 370, y: 1330, mass: 2.2 }}
        y={760}
        mass={2}
        blick={[0.9, -0.4]}
      />
      <Ruck y={film ? -16 * Math.sin(t * 5) : 0}>
        <Noten x={620} hoch={{ x: 560, y: 560, mass: 1.7 }} y={250} mass={1.7} />
      </Ruck>
    </Nacht>
  );
};
const Ruhe = () => (
  <Nacht>
    <KleinAuge x={1060} hoch={{ x: 690, y: 820, mass: 3 }} y={600} mass={3} froh />
    <BreitAuge x={520} hoch={{ x: 400, y: 1180, mass: 2.6 }} y={560} mass={2.4} lid={0.8} />
  </Nacht>
);
/** So lange starren sie ins Licht, dann zerfallen sie */
const ERTAPPT = 0.5;
const Pulverisiert = () => {
  const { film, t } = useLage();
  const hoch = useFormat() === 'hoch';
  const alter = film ? t - ERTAPPT : 0.42;
  // Aus den Häufchen schauen sie noch einmal heraus
  const schaut = film && alter > 1.15 && blinzeln(alter - 1.15 + 3.0) < 0.6;
  const breit = hoch ? { x: 815, y: 880, mass: 0.6 } : { x: 700, y: 910, mass: 0.95 };
  const klein = hoch ? { x: 1120, y: 930, mass: 0.72 } : { x: 1260, y: 900, mass: 0.95 };
  return (
    <Blick x={960} y={690} hoehe={760} hoch={{ x: 960 }}>
      <Dahinter>
        <Pulver figur="breider-muff" bild="panik_vorn" alter={alter} {...breit} />
        <Pulver bild="ertappt_vorn" alter={alter} {...klein} />
        {schaut && (
          <>
            <R.Augenpaar {...BREIT_AUGE} {...breit} y={breit.y - 62} mass={breit.mass} lid={0} />
            <R.Augenpaar
              {...KLEIN_AUGE}
              {...klein}
              y={klein.y - 40}
              mass={klein.mass * 0.9}
              lid={0}
            />
          </>
        )}
      </Dahinter>
    </Blick>
  );
};
/** Sekunde, in der die Oma auf den Schalter drückt */
const KLICK = 0.5;
const Klick = () => {
  const { film, t } = useLage();
  const an = !film || t > KLICK;
  if (!an)
    return (
      <Nacht>
        <Auge
          n="oma"
          x={860}
          y={470}
          mass={2.6}
          hoch={{ x: 400, y: 900, mass: 2.6 }}
          lid={0.35}
          blick={[0.9, 0]}
        />
      </Nacht>
    );
  return (
    <Blick x={1010} y={540} hoehe={640} hoch={{ x: 1040, y: 560, hoehe: 860 }}>
      <Flaeche>
        <path d="M-20 -20H1940V1100H-20Z" fill="#1c4238" />
        {[330, 560, 800, 1050, 1290, 1530].map((x, i) => (
          <path
            key={x}
            d={`M${x} -20Q${x + (i % 2 ? 7 : -6)} 420 ${x + 3} 860`}
            fill="none"
            stroke="#0b1113"
            strokeWidth={6}
          />
        ))}
        <path
          d="M430 260q22 70 6 150M690 180q-16 60 4 110M1180 120q18 60 2 120M1410 520q-18 60 2 130"
          fill="none"
          stroke="#2d5f51"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path d="M1188 -20Q1194 200 1186 500" fill="none" stroke="#0b1113" strokeWidth={16} />
        <path d="M1188 -20Q1194 200 1186 500" fill="none" stroke="#6d7f88" strokeWidth={8} />
      </Flaeche>
      <R.Lichtschalter an x={1186} y={590} mass={0.85} />
      <Kopf
        n="oma"
        x={900}
        y={520}
        gross={1150}
        starr
        blick="rechts"
        pose={seite({ oberarm_fern: 96, unterarm_fern: 8, hand_form_fern: 'zeigen' }, TROCKEN)}
      />
      <Ruf
        text="Klick!"
        mass={film ? sprung(t, KLICK) : 1}
        x={1270}
        y={410}
        groesse={110}
        dreh={5}
        hoch={{ x: 1130, y: 400, groesse: 84 }}
      />
    </Blick>
  );
};
/** So lange wundern sich alle, wo sie auf einmal sind, dann winken sie */
const WO_BIN_ICH = 0.6;
const AUF_DEM_FESTIVAL = [
  ['bauer', 215, 1150],
  ['handwerkerin', 420, 1165],
  ['baecker', 600, 1150],
  ['kind-1', 775, 1130],
  ['oma', 945, 1120],
  ['sickelzahn', 1130, 1190],
  ['buergermeister', 1330, 1165],
  ['feuerwehrfrau', 1525, 1175],
  ['kind-2', 1700, 1130],
];
/** Von der Bühne aus: Das ganze Dorf steht auf einmal vor uns */
const Wiedergefunden = () => {
  const { film, t } = useLage();
  const staunt = film && t < WO_BIN_ICH;
  return (
    <Ganz hoch={{ x: 960 }}>
      <Umgebung name="vulkaneifel_nacht" bewegt ohne="gestirn" />
      <Ort x={0} y={-340} mass={1}>
        <Menge
          ansicht="vorn"
          ruhig={staunt}
          gesicht={staunt ? MIENEN.STAUNEN : FREUDE}
          ohne={AUF_DEM_FESTIVAL.map(([n]) => n)}
        />
      </Ort>
      {AUF_DEM_FESTIVAL.map(([n, x, y], i) => (
        <StilleFigur
          key={n}
          n={n}
          x={x}
          y={y}
          basis={560}
          licht="buehne_nacht"
          pose={
            staunt
              ? tut({}, MIENEN.STAUNEN, i % 2 ? 0.7 : -0.7, i % 2 ? 6 : -6)
              : winkt(n, `vorn-${n}`, t, {
                  ansicht: 'vorn',
                  gesicht: n === 'sickelzahn' ? STRAHLT : FREUDE,
                })
          }
        />
      ))}
    </Ganz>
  );
};
const BamDa = () => (
  <Nacht>
    <Auge
      n="oma"
      x={960}
      y={520}
      mass={4.6}
      hoch={{ x: 540, y: 860, mass: 4.4 }}
      lid={0.35}
      blick={[0, 0.9]}
    />
  </Nacht>
);

/* ---------- Reihenfolge ---------- */

/** Je Bild: Einstellung, Zeichnung, was geschieht, wer was sagt. Omas Sätze stehen noch auf Hochdeutsch. */
export const SZENEN = [
  {
    titel: '1. Genau alles',
    bilder: [
      [
        'Detail',
        Alles,
        'Zwölf Plätze, alle belegt, nichts beschriftet. Ein dreizehnter Stecker sucht seinen Platz.',
      ],
      [
        'Totale',
        Saalbild,
        'Bürgerhaus Steiningen, abends. Die Oma leitet die Steckdose der Welt.',
        [
          ['Gitarrist', 'Wir brauchen einen Platz. Nur für den Verstärker.'],
          ['Oma', 'Alles voll.'],
        ],
      ],
      [
        'Nah',
        WasHaengt,
        'Der Gitarrist beugt sich darüber.',
        [
          ['Gitarrist', 'Was hängt da alles dran?'],
          ['Oma', 'Alles.'],
        ],
      ],
      ['Detail', Brett, 'Das Protokoll der Oma.', [['Gitarrist', 'Und was genau?']]],
      ['Groß', OmasAugen, 'Sie sieht kaum über das Brett.', [['Oma', 'Genau alles.']]],
      [
        'Halbtotale',
        Gebrumm,
        'Unter dem Tisch, hinter der Steckdose: Zwischen den Kabeln wohnen die Muffs. Sie wollen ihre Ruhe.',
        [
          ['De biese Muff', 'Dieses Gebrumm.'],
          ['De breide Muff', 'Welches?'],
          ['De biese Muff', 'Alles.'],
        ],
      ],
    ],
  },
  {
    titel: '2. Der Spiegel',
    bilder: [
      [
        'Groß, im Spiegel',
        Lampen,
        '400 Lampen und ein halbes Gesicht.',
        [['Sickelzahn', 'Links bin ich fertig.']],
      ],
      [
        'Halbnah, von hinten',
        Links,
        'Der Spiegel belegt einen Platz. Sickelzahn will noch einen zweiten.',
        [['Sickelzahn', 'Rechts bin ich noch gar nicht angekommen.']],
      ],
      [
        'Nah',
        Raus,
        'Die Sängerin will genau diesen Platz.',
        [['Sängerin', 'Zieh den Spiegel raus.']],
      ],
      [
        'Halbnah',
        Lebenswichtig,
        'Er bleibt davor stehen.',
        [
          ['Sickelzahn', 'Der ist lebenswichtig.'],
          ['Sängerin', 'Für wen?'],
          ['Sickelzahn', 'Für alle, die mich ansehen.'],
        ],
      ],
    ],
  },
  {
    titel: '3. Bim',
    bilder: [
      [
        'Detail',
        Zieht,
        'Nichts ist beschriftet, also zieht sie auf Verdacht. Erster Stecker.',
        [
          ['Sängerin', 'Welcher ist deiner?'],
          ['Sickelzahn', 'Der schönste.'],
        ],
      ],
      ['Im Turm', Bim, 'St. Mauritius: Die Glocke bleibt mitten im Schlag stehen. Stille.'],
      ['Totale', Lauschen, 'Das ganze Dorf wartet auf das Bam.'],
      ['Groß', BamFehlt, 'Protokoll.', [['Oma', 'Bam fehlt.']]],
      [
        'Nah',
        Hoerst,
        'Hinter der Steckdose hängt ein Kabel weniger.',
        [
          ['De biese Muff', 'Hörst du das?'],
          ['De breide Muff', 'Nee.'],
          ['De biese Muff', 'Schön, ne?'],
        ],
      ],
      [
        'Detail',
        War,
        'Sofort steckt Sickelzahn seine nächste Lampenkette hinein.',
        [
          ['Sängerin', 'Da ist ein Platz frei!'],
          ['Sickelzahn', 'War.'],
        ],
      ],
    ],
  },
  {
    titel: '4. Das Maar',
    bilder: [
      ['Detail', Gurgelt, 'Zweiter Stecker. Es gurgelt.'],
      ['Totale', Leergelaufen, 'Das Maar ist leer, das Ungeheuer nicht angezogen.'],
      [
        'Groß',
        Frech,
        'Es war gerade beim Baden.',
        [['Ungeheuer', 'Kann man hier nicht mal anklopfen?']],
      ],
      [
        'Halbnah',
        AmGrund,
        'Am Grund liegt noch etwas. Omas Stimme kommt aus dem Bürgerhaus.',
        [['Oma', 'Den suchen die in Mehren seit vierundachtzig.']],
      ],
    ],
  },
  {
    titel: '5. Sie zieht, er steckt',
    bilder: [
      ['Detail', ZiehtAuch, 'Auch diesen Platz nimmt sich Sickelzahn.'],
      [
        'Halbtotale',
        Wettziehen,
        'Es wird ein Wettbewerb. Sie zieht, er steckt Lampen nach.',
        [['Sickelzahn', 'Einer für links. Einer für rechts. Einer für oben.']],
      ],
      ['Totale', ParisAus, 'Paris geht aus.'],
      ['Groß', Wichtig, 'Kurzes Innehalten.', [['Gitarrist', 'War das wichtig?']]],
      ['Nah', WarIchDrauf, 'Gegenschuss.', [['Sickelzahn', 'War ich drauf?']]],
      [
        'Detail',
        KeinNetz,
        'Noch ein Stecker. Der Gitarrist schaut aufs Handy.',
        [['Oma', 'Das war das Handynetz.']],
      ],
      ['Halbnah', MerktMan, 'Gegenschuss.', [['Gitarrist', 'Merkt man gar nicht.']]],
      [
        'Detail',
        Dienstag,
        'Nächster Stecker. Im Kalender fehlt ein Tag.',
        [['Oma', 'Das war der Dienstag.']],
      ],
      [
        'Nah',
        Geburtstag,
        'Der Kuchen war schon fertig.',
        [['Bassistin', 'Ich hab Dienstag Geburtstag.']],
      ],
      [
        'Groß',
        JetztNicht,
        'Gegenschuss.',
        [
          ['Oma', 'Jetzt nicht mehr.'],
          ['Bassistin', 'Auch gut. Dann werd ich nicht älter.'],
        ],
      ],
      [
        'Halbtotale',
        Tonnen,
        'Ohne Worte: Alle Restmülltonnen des Dorfs stehen an der Straße und warten auf den Dienstag.',
      ],
      [
        'Nah',
        Nudeltag,
        'Hinter der Steckdose wird es leer.',
        [
          ['De breide Muff', 'War Dienstag net Nudeltag?'],
          ['De biese Muff', 'Weg damit, du Sabberkissen.'],
        ],
      ],
    ],
  },
  {
    titel: '6. Ruhe',
    bilder: [
      [
        'Groß',
        Redet,
        'Der Schlagzeuger redet.',
        [['Schlagzeuger', 'Leute, ich glaub, das ist mei…']],
      ],
      ['Detail', Gezogen, 'Ein Stecker auf dem Boden.'],
      ['Halbtotale', Aus, 'Der Schlagzeuger ist aus.', [['Gitarrist', 'Schnell, wieder rein!']]],
      ['Groß', Gleich, 'Sie genießt es.', [['Bassistin', 'Gleich.']]],
    ],
  },
  {
    titel: '7. Alles zurück, nur falsch',
    bilder: [
      ['Detail', Salat, 'Sie stecken alles wieder ein.'],
      ['Nah', Welcher, 'Hinter den Kabeln.', [['Gitarrist', 'Welcher war welcher?']]],
      ['Halbtotale', TurmLaeutet, 'In Paris läutet der Eiffelturm.'],
      ['Detail', Hupen, 'Auf St. Mauritius sitzt jetzt etwas anderes.'],
      ['Totale', KircheHupt, 'Die Kirche hupt wie der Pariser Feierabendverkehr.'],
      ['Ganz groß', KeinBam, 'Protokoll.', [['Oma', 'Kein Bam.']]],
      [
        'Halbnah',
        Verheddert,
        'Dahinter brummt es wieder, lauter als vorher. Die Muffs hängen fest.',
        [
          ['De biese Muff', 'Wer hat das wieder angemacht?'],
          ['De breide Muff', 'Ich bin gefesselt.'],
          ['De biese Muff', 'Das ist ein Kabel, du Sockenständer!'],
        ],
      ],
      ['Halbnah', Navi, 'Der Schlagzeuger ist wieder an.', [['Schlagzeuger', 'Bitte wenden.']]],
      ['Groß', Immerhin, 'Gegenschuss.', [['Gitarrist', 'Immerhin redet er wieder.']]],
      [
        'Im Spiegel',
        SoGut,
        'Sickelzahn ist ergriffen.',
        [['Sickelzahn', 'So gut sah ich noch nie aus.']],
      ],
    ],
  },
  {
    titel: '8. Der Rest',
    bilder: [
      [
        'Ganz groß',
        Reicht,
        'Der Sängerin reicht es.',
        [['Sängerin', 'Schluss. Der Spiegel geht jetzt aus.']],
      ],
      ['Detail', Letzter, 'Sie zieht Sickelzahns Stecker. Glaubt sie.'],
      [
        'Schwarz',
        Schwarz,
        'Alles weg. Die Stimmen kommen aus dem Dunkeln, danach eine Sekunde Stille.',
        [
          ['Sickelzahn', 'Das war nicht meiner.'],
          ['Oma', 'Der Rest.'],
        ],
      ],
      ['Finsternis', Finster, 'Erst jetzt gehen die Augen auf.'],

      [
        'Nah',
        Geschafft,
        'Hinter der Steckdose: zwei Paar Augen, hochzufrieden.',
        [
          ['De biese Muff', 'Geschafft. Alles weg.'],
          ['De breide Muff', 'Auch die Nudeln?'],
        ],
      ],
    ],
  },
  {
    titel: '9. Konzert im Dunkeln',
    bilder: [
      [
        'Totale',
        Konzert,
        'Der Verstärker brummt, sein Lämpchen leuchtet. Die Band spielt.',
        [
          ['Gitarrist', 'Jetzt ist ein Platz frei.'],
          ['Sängerin', 'Dann spielen wir.'],
        ],
      ],
      [
        'Totale',
        Kommen,
        'Das ganze Dorf kommt dazu, dicht an dicht. Sonst läuft ja nirgends mehr was.',
      ],
      [
        'Groß',
        Toben,
        'Die Muffs toben. Im Dunkeln sieht es keiner.',
        [
          ['De biese Muff', 'Die spielen einfach weiter!'],
          ['De breide Muff', 'Mach doch die Augen zu.'],
        ],
      ],
      [
        'Nah',
        NichtDa,
        'Mitten im Lied.',
        [
          ['Sickelzahn', 'Sieht man mich noch?'],
          ['Sängerin', 'Nein.'],
          ['Sickelzahn', 'Dann bin ich ja gar nicht da.'],
        ],
      ],
      [
        'Nah',
        Montag,
        'Das Lied ist aus.',
        [
          ['Gitarrist', 'Und der Mond?'],
          ['Oma', 'Kommt Montag wieder.'],
        ],
      ],
      ['Nah', Ruhe, 'Lange Stille.', [['De biese Muff', 'Na endlich. Ruhe.']]],
      [
        'Totale',
        Bam,
        'Da kommt, sehr laut, das Bam. Das ganze Dorf hat darauf gewartet.',
        [['Dorf', 'Ah.']],
      ],
      ['Ganz groß', BamDa, 'Protokoll.', [['Oma', 'Bam ist da.']]],
      ['Nah', Klick, 'Die Oma knipst das Licht an.'],
      [
        'Halbtotale',
        Pulverisiert,
        'Ertappt. Die Muffs starren ins Licht und zerfallen zu Pulver, übrig bleiben zwei Häufchen.',
      ],
      [
        'Totale',
        Wiedergefunden,
        'Von der Bühne aus: Plötzlich steht das ganze Dorf auf dem Festival, staunt und winkt.',
      ],
      ['Totale', Schluss, 'Schlussbild aller Clips: Logo, Datum und Ort des Festivals.'],
    ],
  },
];
export const ZWISCHENBILDER = { ...AUSGESTECKT, zwischen: Zwischen };
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
