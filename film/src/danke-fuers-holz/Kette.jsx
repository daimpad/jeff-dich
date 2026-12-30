import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Figur } from '../Figur.jsx';
import { Holz } from '../Holz.jsx';
import { Kamera } from '../Kamera.jsx';
import { Muff } from '../Muff.jsx';
import { useFormat, useSekunde } from '../format.js';
import { Fundstuecke, ORT, Ort, Wiesenteil, blickVon, klemme, mische, stufe } from './helfer.jsx';
import { SCHNITT } from './zeiten.js';

/* Die Bretterkette: Der Muff steht mittendrin und reicht zwei Latten weiter, bevor er es merkt */

const BASIS = 540;
// Abstand der beiden Helferinnen und Helfer vom Muff
const PLATZ = { hoch: 232, quer: 262 };
// Wo eine Latte liegt: auf den Händen links, auf dem Kopf des Muffs, auf den Händen rechts
const orte = (platz) => ({
  links: [90 - platz, -274],
  kopf: [0, -160],
  rechts: [platz - 87, -282],
});
// Ankunft auf dem Kopf, auf den Schlag; die dritte bleibt in den Händen
const AUF_KOPF = [0.5, 1.25];
const DRITTE = 1.75;
const GEMERKT = 2;

const bogen = (a, b, u, hoch) => [
  mische(a[0], b[0], u),
  mische(a[1], b[1], u) - hoch * 4 * u * (1 - u),
];

/** Lage einer Latte: kommt von links geflogen, liegt in den Händen, auf dem Kopf, wieder in Händen und fliegt hinaus. */
function lage(u, auf, { links, kopf, rechts }) {
  const s = u - auf;
  if (s < -0.25) return [bogen([-700, -420], links, klemme((s + 0.5) / 0.25), 60), -14];
  if (s < 0) return [bogen(links, kopf, stufe(s, -0.2, 0), 30), 0];
  if (s < 0.2) return [kopf, 5 * Math.sin(s * 30)];
  if (s < 0.45) return [bogen(kopf, rechts, stufe(s, 0.2, 0.42), 60), 0];
  const fort = klemme((s - 0.45) / 0.3);
  return [bogen(rechts, [760, -480], fort, 90), 40 * fort];
}

function Latte({ ort: [x, y], dreh, form }) {
  return <Holz name={form} mass={0.86} x={x} y={y} dreh={90 + dreh} />;
}

function Helfer({ name, nach, holt, platz }) {
  const links = nach === 'rechts';
  return (
    <Figur
      name={name}
      nach={nach}
      x={links ? -platz : platz}
      y={0}
      hoehe={hoeheVon(name, BASIS)}
      pose={{
        oberkoerper: mische(2, -7, holt),
        kopf: mische(4, -6, holt),
        kiefer: 3,
        oberarm_nah: mische(96, 70, holt),
        unterarm_nah: mische(34, 12, holt),
        oberarm_fern: mische(102, 76, holt),
        unterarm_fern: mische(30, 10, holt),
        oberschenkel_nah: 10,
        oberschenkel_fern: -10,
        hand: 'offen',
        instrument: 'ohne',
      }}
    />
  );
}

const muffBild = (u) => {
  if (u < AUF_KOPF[0]) return 'gelangweilt_halb_links';
  if (u < AUF_KOPF[0] + 0.45) return 'gelangweilt_halb_rechts';
  if (u < AUF_KOPF[1]) return 'selbstzufrieden_halb_links';
  if (u < GEMERKT) return 'selbstzufrieden_halb_rechts';
  // Erst schaut er zur dritten Latte, dann zu uns
  return u < GEMERKT + 0.4 ? 'ertappt_halb_links' : 'ertappt_vorn';
};

export function Kette() {
  const t = useSekunde();
  const u = t - SCHNITT.kette;
  const ende = SCHNITT.watt - 0.001;
  const format = useFormat();
  const ort = ORT[format];
  const platz = PLATZ[format];
  const o = orte(platz);
  const blick = blickVon(ort);
  const fahrt = {
    hoch: [
      blick(SCHNITT.kette, 0, -230, 1050),
      blick(SCHNITT.kette + GEMERKT, 0, -225, 1020),
      blick(SCHNITT.kette + GEMERKT + 0.35, 0, -150, 700),
      blick(ende, 0, -140, 620),
    ],
    quer: [
      blick(SCHNITT.kette, 0, -215, 660),
      blick(SCHNITT.kette + GEMERKT, 0, -205, 630),
      blick(SCHNITT.kette + GEMERKT + 0.35, 0, -160, 400),
      blick(ende, 0, -145, 350),
    ],
  };
  // Er federt unter jeder Latte ein und wirft sie mit einem Hopser weiter
  let druck = 0;
  let hops = 0;
  for (const auf of AUF_KOPF) {
    const s = u - auf;
    if (s < 0) continue;
    druck += 0.2 * Math.exp(-s * 9) * Math.cos(s * 20);
    hops += s > 0.14 && s < 0.4 ? Math.sin(((s - 0.14) / 0.26) * Math.PI) : 0;
  }
  const schreck = 0.16 * stufe(u, GEMERKT, GEMERKT + 0.08) * Math.exp(-(u - GEMERKT) * 2);
  const gibt = Math.max(
    ...AUF_KOPF.map((a) => stufe(u, a - 0.38, a - 0.27) * (1 - stufe(u, a, a + 0.15))),
    stufe(u, DRITTE - 0.13, DRITTE - 0.02),
  );
  const nimmt = Math.max(
    ...AUF_KOPF.map((a) => stufe(u, a + 0.2, a + 0.38) * (1 - stufe(u, a + 0.46, a + 0.6))),
    stufe(u, 2.05, 2.25),
  );
  // Die dritte Latte hält sie ihm hin, sie wippt ungeduldig
  const dritte = bogen([-700, -420], o.links, klemme((u - DRITTE + 0.25) / 0.25), 60);
  return (
    <Kamera hoch={fahrt.hoch} quer={fahrt.quer} breite={ort.breite} hoehe={ort.hoehe}>
      <Wiesenteil name="himmel" />
      <Wiesenteil name="wald" />
      <Wiesenteil name="wiese" />
      <Ort x={ort.x} y={ort.y} mass={ort.mass}>
        <Fundstuecke />
        {/* Die Latten liegen hinter Händen und Fell */}
        {AUF_KOPF.map((auf, i) => {
          if (u < auf - 0.5 || u > auf + 0.75) return null;
          const [[x, y], dreh] = lage(u, auf, o);
          const mit = u > auf && u < auf + 0.2 ? 34 * hops - 145 * druck : 0;
          return (
            <Latte key={auf} ort={[x, y - mit]} dreh={dreh} form={i ? 'zaunlatte3' : 'zaunlatte'} />
          );
        })}
        {u > DRITTE - 0.25 && (
          <Latte
            ort={[dritte[0], dritte[1] + (u > 2.2 ? 5 * Math.sin(u * 12.566) : 0)]}
            dreh={0}
            form="zaunlatte2"
          />
        )}
        <Helfer name="bassistin" nach="rechts" holt={gibt} platz={platz} />
        <Helfer name="tollenfigur" nach="links" holt={nimmt} platz={platz} />
        <Muff
          bild={muffBild(u)}
          x={0}
          y={4 - 34 * hops}
          mass={0.56}
          quetsch={1 - druck + schreck}
        />
      </Ort>
    </Kamera>
  );
}
