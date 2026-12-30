import {
  gehenFrontal,
  poseFuerFrontal,
} from '../../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { beinmasse, schreiten, GANGARTEN } from '../../../shared/brand/figuren/rigs/gangarten.js';
import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Element } from '../Element.jsx';
import { EINHEITEN, Figur } from '../Figur.jsx';
import { Brett } from '../Holz.jsx';
import { Kamera } from '../Kamera.jsx';
import { Muff, Zerstieben } from '../Muff.jsx';
import { useFormat, useSekunde } from '../format.js';
import {
  Flaeche,
  Fundstuecke,
  ORT,
  Ort,
  Schild,
  Wiesenteil,
  blickVon,
  feder,
  klemme,
  mische,
  mund,
  stufe,
} from './helfer.jsx';
import { GRIFFHOEHE } from './Traeger.jsx';
import { SATZ, SCHLAG, SCHNITT } from './zeiten.js';

/* Aus Latten, Badewanne, Strohballen und Treckerreifen wird die erste kleine Bühne */

const BASIS = 400;
const B = SCHNITT.bauen;
// Wann welches Teil steht, auf den Schlag
export const BAU = {
  wanne: B,
  reifen: B + 0.25,
  ballen: B + 0.5,
  boden: B + 0.75,
  pfosten: B + 1.25,
  traverse: B + 1.75,
  flagge: B + 2.25,
  kugel: B + 2.5,
  wimpel: SCHNITT.fertig - 1,
  schild: SCHNITT.fertig,
};
const boden = (x) => -132 - x * 0.1;
const MUFF = { x: 60, y: 74 };

/** Teil fällt von oben an seinen Platz und staucht sich kurz. */
function Faellt({ ab, x, y, children, von = 420 }) {
  const t = useSekunde();
  const alter = t - ab + 0.14;
  if (alter < 0) return null;
  const fall = klemme(alter / 0.14) ** 2;
  const nach = Math.max(0, alter - 0.14);
  const ruck = 0.14 * Math.exp(-nach * 11) * Math.cos(nach * 30) * (alter > 0.14 ? 1 : 0);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y - von * (1 - fall),
        transformOrigin: '0 0',
        transform: `scale(${1 + ruck}, ${1 - ruck})`,
      }}
    >
      {children}
    </div>
  );
}

const Splitter = ({ x, y, alter }) => {
  if (alter < 0 || alter > 0.2) return null;
  const u = alter / 0.2;
  return (
    <g stroke="#e8dfc4" strokeWidth={5 * (1 - u)} strokeLinecap="round">
      {[-150, -120, -90, -60, -30].map((g) => {
        const w = (g * Math.PI) / 180;
        const [a, b] = [12 + 24 * u, 22 + 46 * u];
        return (
          <line
            key={g}
            x1={x + Math.cos(w) * a}
            y1={y + Math.sin(w) * a}
            x2={x + Math.cos(w) * b}
            y2={y + Math.sin(w) * b}
          />
        );
      })}
    </g>
  );
};

/** Hinterer Teil: Pfosten, Traverse und was daran hängt. */
function Aufbau({ t }) {
  const stoss = t > SCHLAG ? Math.exp(-(t - SCHLAG) * 3) * Math.sin((t - SCHLAG) * 17) : 0;
  return (
    <>
      <Faellt ab={BAU.pfosten} x={-232} y={boden(-232) + 6}>
        <Brett name="bohle" x={-12} y={-245} lang={490} dicke={32} dreh={87} />
      </Faellt>
      <Faellt ab={BAU.pfosten + 0.25} x={232} y={boden(232) + 6}>
        <Brett name="bohle" x={16} y={-236} lang={472} dicke={34} dreh={-86} />
      </Faellt>
      <Faellt ab={BAU.traverse} x={0} y={-585}>
        <Brett name="balken" x={0} y={0} lang={575} dicke={30} dreh={-5} />
      </Faellt>
      <Faellt ab={BAU.kugel} x={120} y={-585}>
        <Element name="spiegelkugel" x={0} y={0} mass={0.62} />
      </Faellt>
      <Faellt ab={BAU.wimpel} x={2} y={-345}>
        {/* Nur Seil und Wimpel: Statt an den eigenen Pfählen hängt die Kette an den Pfosten der Bühne */}
        <div
          style={{
            position: 'absolute',
            left: -246,
            top: -270,
            width: 492,
            height: 200,
            overflow: 'hidden',
          }}
        >
          <Element name="wimpelkette" x={246} y={270} mass={1.22} />
        </div>
      </Faellt>
      <Faellt ab={BAU.schild} x={-40} y={-572}>
        <Ort dreh={-7 + 9 * stoss} y={0}>
          <Flaeche>
            <path d="M-80 0L-80 60M80 0L80 60" stroke="#131211" strokeWidth={5} />
            <g transform="translate(0 84) scale(.74)">
              <Schild neu={stufe(t, BAU.schild + 0.15, BAU.schild + 0.3)} />
            </g>
          </Flaeche>
        </Ort>
      </Faellt>
    </>
  );
}

/** Vorderer Teil: Bretterboden auf dem, was gerade da war. */
const Unterbau = () => (
  <>
    <Faellt ab={BAU.ballen} x={0} y={2}>
      <Element name="strohballen" x={-4} y={0} mass={0.98} />
    </Faellt>
    <Faellt ab={BAU.wanne} x={-178} y={4}>
      <Element name="badewanne" x={0} y={0} mass={1.02} spiegeln />
    </Faellt>
    <Faellt ab={BAU.reifen} x={182} y={6}>
      <Element name="treckerreifen" x={0} y={0} mass={0.98} />
    </Faellt>
    {[0, 1, 2].map((n) => (
      <Faellt key={n} ab={BAU.boden + n * 0.125} x={0} y={boden(0) + 8 + n * 11}>
        <Brett
          name={n % 2 ? 'balken' : 'bohle'}
          x={2 + n}
          y={0}
          lang={588 - 16 * n}
          dicke={28}
          dreh={-5.7 + (n - 1) * 0.7}
        />
      </Faellt>
    ))}
  </>
);

/** Hämmert zweimal je Schlag mit dem, was in der Hand liegt. */
function Hammerwerk({ name, x, y, nach, mit, ziel, versatz = 0, ab = 0 }) {
  const t = useSekunde();
  const u = (((t * 4 + versatz) % 1) + 1) % 1;
  // Ausholen langsam, Schlag schnell
  const hub = u < 0.65 ? Math.sin((u / 0.65) * (Math.PI / 2)) : 1 - (u - 0.65) / 0.35;
  return (
    <>
      <Figur
        name={name}
        nach={nach}
        x={x}
        y={y}
        hoehe={hoeheVon(name, BASIS)}
        pose={{
          oberkoerper: -9 + 6 * hub,
          kopf: -8 + 5 * hub,
          kiefer: 5 * hub,
          oberarm_nah: 44 + 72 * hub,
          unterarm_nah: 40 + 44 * hub,
          oberarm_fern: 48,
          unterarm_fern: 24,
          oberschenkel_nah: 12,
          oberschenkel_fern: -12,
          y: 6,
          hand: 'faust',
          instrument: mit,
        }}
      />
      <Flaeche>
        <Splitter x={ziel[0]} y={ziel[1]} alter={t < ab ? -1 : u / 4} />
      </Flaeche>
    </>
  );
}

/** Läuft im Hintergrund mit einem Brett durchs Bild, immer wieder. */
function Bote({ name, start, tempo, y = -40 }) {
  const hoehe = hoeheVon(name, BASIS);
  const t = useSekunde();
  const breite = 1700;
  const roh = start + tempo * (t - B);
  const x = ((((roh + breite / 2) % breite) + breite) % breite) - breite / 2;
  const weite = GANGARTEN.fest.weite * (hoehe / EINHEITEN);
  return (
    <>
      <Figur
        name={name}
        nach={tempo > 0 ? 'rechts' : 'links'}
        x={x}
        y={y}
        hoehe={hoehe}
        pose={(svg) => ({
          ...schreiten(beinmasse(svg), 'fest', Math.abs(roh) / weite),
          oberarm_nah: 168,
          unterarm_nah: 14,
          oberarm_fern: 160,
          unterarm_fern: 18,
        })}
      />
      <Brett
        x={x}
        y={y - hoehe * GRIFFHOEHE[name] - 14 - 6 * Math.abs(Math.sin(roh / 40))}
        lang={340}
        dicke={42}
        dreh={-2}
      />
    </>
  );
}

function Kuh({ t }) {
  // Im Hochformat reicht der Platz neben der Bühne nur für eine kleinere Kuh, danach macht sie der Band Platz
  const hoch = useFormat() === 'hoch';
  const mass = hoch ? 0.8 : 1;
  if (hoch && t >= SCHNITT.fertig) return null;
  const u = 1 - (1 - klemme((t - SCHNITT.kuh + 0.5) / 1.4)) ** 2;
  const x = mische(760, hoch ? 268 : 395, u) / mass;
  const wippen = 3 * Math.sin(t * 9) * (1 - u) + 1.5 * Math.sin(t * 3);
  return (
    <Ort y={18} mass={mass}>
      {/* Das Brett liegt quer auf dem Rücken, der Rücken verdeckt seine Unterkante */}
      <Element name="uhu" x={x + 130} y={-157 + 2.2 * wippen} mass={0.6} />
      <Brett x={x + 44} y={-141} lang={330} dicke={42} dreh={wippen} />
      <Element name="kuh" x={x} y={26} mass={0.95} />
    </Ort>
  );
}

/** Die Sängerin klettert von vorn auf die Bühne und dreht sich um. */
function Klettern({ t }) {
  const u = t - SCHNITT.fertig;
  const x = -118;
  if (u < 0.95) {
    const tritt = klemme(u / 0.8) * 3;
    const stand = Math.floor(tritt) + stufe(tritt % 1, 0.35, 1);
    const seite = Math.floor(tritt) % 2;
    const a = Math.sin((tritt % 1) * Math.PI);
    return (
      <Figur
        name="saengerin"
        ansicht="hinten"
        x={x}
        y={mische(46, boden(x) + 12, klemme(stand / 3))}
        hoehe={hoeheVon('saengerin', BASIS)}
        pose={{
          oberkoerper: seite ? 5 * a : -5 * a,
          oberarm_links: seite ? 150 : 110,
          unterarm_links: 20,
          oberarm_rechts: seite ? 110 : 150,
          unterarm_rechts: 20,
          [seite ? 'oberschenkel_links' : 'oberschenkel_rechts']: 40 * a,
          [seite ? 'unterschenkel_links' : 'unterschenkel_rechts']: -50 * a,
        }}
      />
    );
  }
  const da = feder(u - 0.95);
  const huepf =
    t > SCHLAG ? 26 * Math.max(0, Math.sin((t - SCHLAG) * 12)) * Math.exp(-(t - SCHLAG) * 5) : 0;
  return (
    <Figur
      name="saengerin"
      ansicht="vorn"
      x={x}
      y={boden(x) + 12 - huepf}
      hoehe={hoeheVon('saengerin', BASIS)}
      pose={{
        ...poseFuerFrontal('saengerin', 'breit'),
        oberarm_links: mische(120, 42, da),
        unterarm_links: mische(20, -96, da),
        oberarm_rechts: mische(120, 42, da),
        unterarm_rechts: mische(20, -96, da),
        hand_form: 'faust',
        kopf: -6 * stufe(t, SCHNITT.fertig + 1.2, SCHNITT.fertig + 1.4),
        mimik: t > SCHLAG + 0.05 ? 'lachen' : 'schmunzeln',
      }}
    />
  );
}

export const TROMMEL = { x: 92, ab: SCHNITT.fertig + 1 };
/** Der Schlagzeuger bringt die Bassdrum, setzt sie ab und schlägt einmal zu. */
function Trommler({ t }) {
  const an = SCHNITT.fertig + 0.1;
  const u = stufe(t, an, TROMMEL.ab - 0.15);
  const x = mische(620, TROMMEL.x, u);
  const y = mische(-30, boden(TROMMEL.x) + 4, stufe(t, an + 0.45, TROMMEL.ab - 0.15));
  const geht = u > 0 && u < 1;
  const ab = klemme((t - TROMMEL.ab + 0.12) / 0.12) ** 2;
  const nach = Math.max(0, t - TROMMEL.ab);
  const alter = t - SCHLAG;
  const fell = alter > 0 ? 0.11 * Math.exp(-alter * 9) * Math.cos(alter * 40) : 0;
  const plumps = nach > 0 ? 0.1 * Math.exp(-nach * 10) * Math.cos(nach * 28) : 0;
  const holt = stufe(t, SCHLAG - 0.45, SCHLAG - 0.12) * (1 - stufe(t, SCHLAG - 0.07, SCHLAG));
  const traegt = 1 - ab;
  return (
    <>
      <Figur
        name="schlagzeuger"
        ansicht="vorn"
        x={x}
        y={y}
        hoehe={hoeheVon('schlagzeuger', BASIS)}
        pose={{
          ...(geht ? gehenFrontal((x / 110) % 1) : {}),
          oberarm_links: mische(30, 38, traegt),
          unterarm_links: mische(-20, -34, traegt),
          oberarm_rechts: mische(mische(24, 38, traegt), 128, holt),
          unterarm_rechts: mische(mische(-30, -34, traegt), 40, holt),
          kopf: t > TROMMEL.ab && t < SCHLAG ? 6 : 0,
          mimik: alter > 0 && alter < 0.35 ? 'schreien' : alter >= 0.35 ? 'lachen' : 'neutral',
          instrument: t > TROMMEL.ab + 0.15 ? 'stick' : undefined,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y + 10 - 120 * traegt,
          transformOrigin: '0 0',
          transform: `rotate(${-5.7 * ab}deg) scale(${1 + fell + plumps}, ${1 + fell - plumps})`,
        }}
      >
        <Element name="bassdrum" x={0} y={0} mass={0.95} />
      </div>
    </>
  );
}

const muffBild = (t) => {
  const { watt } = SATZ;
  if (t < watt.von) return 'ertappt_vorn';
  if (t < watt.bis) {
    const n = Math.floor(((t - watt.von) / (watt.bis - watt.von)) * watt.formen.length);
    return `mund_${watt.formen[n]}`;
  }
  if (t < SCHNITT.fertig + 1.1) return 'selbstzufrieden_halb_rechts';
  if (t < SATZ.holz.von) return 'gelangweilt_halb_rechts';
  // Er nimmt den Dank ernst, bis der zweite Satz kommt
  return t < SATZ.jeff.von + 0.3 ? 'selbstzufrieden_vorn' : 'ertappt_vorn';
};

export function Baustelle() {
  const t = useSekunde();
  const format = useFormat();
  const ort = ORT[format];
  const blick = blickVon(ort);
  const { bauen, hammer, banane, kuh, watt, fertig, dank, stolz, jeff, schlag, finale } = SCHNITT;
  const nah = (sek, bis, ...rest) => [blick(sek, ...rest), blick(bis - 0.001, ...rest)];
  const fahrt = {
    hoch: [
      blick(bauen, 0, -330, 1210),
      blick(hammer - 0.001, 0, -330, 1150),
      ...nah(hammer, banane, -210, -250, 730),
      ...nah(banane, kuh, -60, -240, 640),
      ...nah(kuh, watt, 150, -270, 850),
      blick(watt, 60, -160, 800),
      blick(fertig - 0.001, 60, -90, 520),
      blick(fertig, -20, -330, 1200),
      blick(dank - 0.001, -30, -310, 1110),
      ...nah(dank, stolz, -228, -245, 620),
      blick(stolz, 60, -45, 500),
      blick(jeff - 0.001, 60, -30, 400),
      ...nah(jeff, schlag, -235, -170, 480),
      ...nah(schlag, finale, -20, -320, 1150),
    ],
    quer: [
      blick(bauen, 0, -270, 800),
      blick(hammer - 0.001, 0, -275, 760),
      ...nah(hammer, banane, -250, -230, 420),
      ...nah(banane, kuh, 20, -200, 330),
      ...nah(kuh, watt, 300, -230, 600),
      blick(watt, 60, -170, 560),
      blick(fertig - 0.001, 60, -80, 340),
      blick(fertig, 0, -285, 800),
      blick(dank - 0.001, 0, -280, 770),
      ...nah(dank, stolz, -285, -225, 450),
      blick(stolz, 60, -45, 300),
      blick(jeff - 0.001, 60, -30, 240),
      ...nah(jeff, schlag, -255, -185, 300),
      ...nah(schlag, finale, 0, -285, 790),
    ],
  };
  const alter = t - SCHLAG;
  const stoss = alter > 0 ? 9 * Math.exp(-alter * 9) * Math.cos(alter * 60) : 0;
  // Bei jedem Teil, das landet, zittert das Bild
  const letzte = Math.max(-9, ...Object.values(BAU).filter((ab) => t >= ab));
  const beben = t < fertig ? 5 * Math.exp(-(t - letzte) * 14) * Math.cos((t - letzte) * 70) : 0;
  const wackeln = (weg) => weg.map((p) => ({ ...p, y: p.y + (stoss + beben) * ort.mass }));
  // Die ganze Bühne schwankt, wenn jemand aufsteigt oder zuschlägt
  const schwank = [fertig + 0.8, TROMMEL.ab, SCHLAG].reduce((s, ab) => {
    const a = t - ab;
    return a < 0 ? s : s + 1.3 * Math.exp(-a * 5) * Math.sin(a * 20);
  }, 0);
  const chaos = t < fertig;
  const vorn = t >= watt && t < fertig;
  const rede = Math.max(mund(SATZ.holz, t), mund(SATZ.jeff, t));
  const quetsch = 1 + 0.012 * Math.sin(t * 3) + 0.12 * stufe(t, SCHLAG - 0.3, SCHLAG - 0.15);
  return (
    <Kamera
      hoch={wackeln(fahrt.hoch)}
      quer={wackeln(fahrt.quer)}
      breite={ort.breite}
      hoehe={ort.hoehe}
    >
      <Wiesenteil name="himmel" />
      <Wiesenteil name="wald" />
      <Wiesenteil name="wiese" />
      <Ort x={ort.x} y={ort.y} mass={ort.mass}>
        <Fundstuecke />
        {chaos && (
          <>
            <Bote name="tollenfigur" start={-500} tempo={520} />
            <Bote name="wuschelfigur" start={250} tempo={-460} y={-26} />
            <Bote name="rapfigur" start={700} tempo={430} y={-34} />
          </>
        )}
        <Ort dreh={schwank}>
          <Aufbau t={t} />
          <Faellt ab={BAU.flagge} x={-262} y={-550}>
            <Element name="fahne" x={0} y={0} mass={0.5} />
          </Faellt>
          {t >= BAU.pfosten && t < watt && (
            <Figur
              name="bassistin"
              ansicht="vorn"
              x={150}
              y={boden(150) + 10 - 22 * Math.abs(Math.sin(t * 6.283))}
              hoehe={hoeheVon('bassistin', BASIS)}
              pose={poseFuerFrontal('bassistin', 'jubel')}
            />
          )}
          {!chaos && <Trommler t={t} />}
          <Unterbau />
          {!chaos && t >= fertig + 0.8 && <Klettern t={t} />}
          {t >= banane - 0.1 && t < fertig && (
            // Die Banane als Wasserwaage: liegt schief, also passt es
            <Faellt ab={banane} x={-10} y={boden(-10) - 4} von={120}>
              <Ort dreh={-5.7 + 7 * Math.exp(-(t - banane) * 4) * Math.sin((t - banane) * 16)}>
                <Element name="banane" x={0} y={0} mass={0.95} />
              </Ort>
            </Faellt>
          )}
          {chaos && t >= banane && (
            <Figur
              name="brillenfigur"
              nach="rechts"
              x={-140}
              y={boden(-140) + 10}
              hoehe={hoeheVon('brillenfigur', BASIS)}
              pose={{
                oberkoerper: -12,
                kopf: -14 + 3 * Math.sin(t * 8),
                oberarm_nah: 62,
                unterarm_nah: 24,
                oberschenkel_nah: 8,
                oberschenkel_fern: -8,
              }}
            />
          )}
        </Ort>
        {!chaos && t < fertig + 0.8 && <Klettern t={t} />}

        {t >= kuh - 0.5 && <Kuh t={t} />}
        {chaos && (
          <>
            <Hammerwerk
              name="schlagzeuger"
              x={-365}
              y={24}
              nach="rechts"
              mit="stick"
              ziel={[-282, -116]}
            />
            {t < kuh && (
              <Hammerwerk
                name="saengerin"
                x={322}
                y={8}
                nach="links"
                mit="mikro"
                ziel={[262, -168]}
                versatz={0.5}
                ab={BAU.boden + 0.25}
              />
            )}
          </>
        )}
        {t >= fertig && (
          <Figur
            name="elfe"
            nach="rechts"
            x={-300}
            y={62}
            hoehe={hoeheVon('elfe', BASIS)}
            pose={{
              kiefer: 9 * rede,
              kopf: -5 * stufe(t, SCHLAG + 0.1, SCHLAG + 0.4) + 2 * rede,
            }}
          />
        )}
        {alter > 0 && alter < 0.4 && (
          <Flaeche>
            <circle
              cx={TROMMEL.x}
              cy={boden(TROMMEL.x) - 76}
              r={50 + 900 * alter}
              fill="none"
              stroke="#f4e6b8"
              strokeWidth={18 * (1 - alter / 0.4)}
            />
          </Flaeche>
        )}
        {t >= watt && alter < 0 && (
          <Muff
            bild={muffBild(t)}
            {...MUFF}
            mass={0.5}
            quetsch={quetsch}
            dreh={vorn ? 2 * Math.sin(t * 5) : 0}
          />
        )}
        <Zerstieben {...MUFF} mass={0.5} alter={alter} richtung={[850, -420]} />
      </Ort>
    </Kamera>
  );
}
