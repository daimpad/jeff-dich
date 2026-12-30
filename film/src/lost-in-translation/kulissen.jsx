import { random } from 'remotion';
import { Element } from '../Element.jsx';
import { Kamera } from '../Kamera.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Menge } from '../Menge.jsx';
import { Fundstueck } from '../fundstuecke.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { KonzertFern } from '../der-reifen/kulissen.jsx';
import { Striche } from '../der-reifen/requisiten.jsx';
import { BuehneFern, Kabine, Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Strichliste } from '../klo-vier/requisiten.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';
import { useLage } from '../weltstadt/lage.jsx';
import * as R from './requisiten.jsx';

/* Orte der Geschichte „Lost in Translation“: Einlass mit Acker, Versandhalle, Sonnenfinsternis */

const z = (n) => random(`lit-${n}`);

/** Einstellung mit eigenem Ausschnitt je Format: [Bildmitte x, y, sichtbare Höhe] */
export const Blick = ({ quer, hoch, zoom = 0.95, von, beben, children }) => {
  const { film, t, dauer } = useLage();
  // Im Film fährt die Kamera langsam auf den Ausschnitt zu oder kommt von einem anderen (von)
  const fahrt = ([x, y, hoehe], start) =>
    film
      ? [
          { sek: 0, x: start?.[0] ?? x, y: start?.[1] ?? y, hoehe: start?.[2] ?? hoehe },
          { sek: dauer, x, y, hoehe: start ? hoehe : hoehe * zoom },
        ]
      : [{ sek: 0, x, y, hoehe }];
  // beben: [ab, Dauer, Ausschlag in Einheiten der Szene]
  const stark =
    film && beben && t > beben[0] ? beben[2] * Math.max(0, 1 - (t - beben[0]) / beben[1]) : 0;
  return (
    <Kamera quer={fahrt(quer, von?.quer)} hoch={fahrt(hoch, von?.hoch)}>
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          transform: `translate(${stark * Math.sin(t * 67)}px, ${stark * Math.sin(t * 53 + 1)}px) scale(${1 + stark / 450})`,
        }}
      >
        {children}
      </div>
    </Kamera>
  );
};

/* ---------- Acker: jede Runde des Traktors lässt eine Furche zurück ---------- */

const ACKER = { x: 300, y: 625, rx: 290, ry: 62 };
const ring = (u) => {
  const [rx, ry] = [ACKER.rx * u, ACKER.ry * u];
  return `M${ACKER.x - rx} ${ACKER.y}Q${ACKER.x - rx * 1.02} ${ACKER.y - ry} ${ACKER.x} ${ACKER.y - ry}Q${ACKER.x + rx * 1.02} ${ACKER.y - ry} ${ACKER.x + rx} ${ACKER.y}Q${ACKER.x + rx * 1.02} ${ACKER.y + ry} ${ACKER.x} ${ACKER.y + ry}Q${ACKER.x - rx * 1.02} ${ACKER.y + ry} ${ACKER.x - rx} ${ACKER.y}Z`;
};
/** Stelle auf der Runde: 0 links, 0.25 hinten, 0.5 rechts, 0.75 vorn */
const aufRunde = (runde, stelle) => {
  const u = 1 - (runde - 1) * 0.115;
  const w = Math.PI * (1 + 2 * stelle);
  return [ACKER.x + Math.cos(w) * ACKER.rx * u * 0.94, ACKER.y + Math.sin(w) * ACKER.ry * u * 0.94];
};
export const Acker = ({ runde = 1, stelle: steht = 0.72, ohneTrecker }) => {
  const { m } = useLage();
  const stelle = (steht + m * 0.022 + 1) % 1;
  const [tx, ty] = aufRunde(runde, stelle);
  return (
    <>
      <Flaeche>
        <path d={ring(1.1)} fill="#5a4322" {...strich} strokeWidth={4} />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={ring(1 - i * 0.115)}
            fill={i < runde ? '#3a2b18' : 'none'}
            stroke={i < runde ? '#8b6a3a' : '#6a5029'}
            strokeWidth={i < runde ? 5 : 2}
          />
        ))}
        {runde < 7 && <path d={ring(1 - runde * 0.115)} fill="#5a4322" />}
        {Array.from({ length: 46 }, (_, i) => {
          const [w, r] = [z(`aw${i}`) * 6.28, Math.sqrt(z(`ar${i}`))];
          const [x, y] = [
            ACKER.x + Math.cos(w) * ACKER.rx * r,
            ACKER.y + Math.sin(w) * ACKER.ry * r,
          ];
          return <path key={i} d={`M${x} ${y}l9 -3l8 4Z`} fill={i % 2 ? '#7d5d31' : '#2b2013'} />;
        })}
      </Flaeche>
      {!ohneTrecker && (
        <Element name="traktor" zeit="tag" x={tx} y={ty + 8} mass={0.44} spiegeln={stelle < 0.5} />
      )}
    </>
  );
};

/* ---------- Zaun und Tor ---------- */

const Zaun = ({ von, bis, y = 772 }) => {
  const zahl = Math.round((bis - von) / 62);
  const weit = (bis - von) / zahl;
  return (
    <Flaeche>
      {[-82, -36].map((h) => (
        <g key={h}>
          <path
            d={`M${von} ${y + h}Q${(von + bis) / 2} ${y + h + 7} ${bis} ${y + h - 2}V${y + h + 14}Q${(von + bis) / 2} ${y + h + 21} ${von} ${y + h + 16}Z`}
            fill="#6b4a2c"
            {...duenn}
          />
          <path
            d={`M${von} ${y + h + 10}Q${(von + bis) / 2} ${y + h + 17} ${bis} ${y + h + 9}V${y + h + 14}Q${(von + bis) / 2} ${y + h + 21} ${von} ${y + h + 16}Z`}
            fill="#40291a"
          />
        </g>
      ))}
      {Array.from({ length: zahl + 1 }, (_, i) => {
        const x = von + i * weit + (z(`zx${von}${i}`) - 0.5) * 9;
        const h = 104 + z(`zh${von}${i}`) * 18;
        const n = (z(`zn${von}${i}`) - 0.5) * 9;
        return (
          <g key={i}>
            <path
              d={`M${x - 11} ${y + 4}L${x - 10 + n} ${y - h}L${x + n} ${y - h - 12}L${x + 11 + n} ${y - h + 3}L${x + 12} ${y + 5}Z`}
              fill={i % 3 ? '#7d5732' : '#8d673e'}
              {...duenn}
            />
            <path
              d={`M${x + 4} ${y + 2}L${x + 4 + n} ${y - h + 2}L${x + 11 + n} ${y - h + 6}L${x + 12} ${y + 4}Z`}
              fill="#4f341f"
            />
          </g>
        );
      })}
    </Flaeche>
  );
};
export const TOR = { links: 770, rechts: 1150, y: 790 };
/** Tor aus rohen Stämmen mit Balken und Schild */
const Tor = () => {
  const stamm = (x, s) => (
    <g key={x} transform={`translate(${x} ${TOR.y})`}>
      <path d="M-34 6Q0 -8 40 4Q22 15 -10 14Z" fill="#12180f" />
      <path d={`M-20 6L${-17 + s * 3} -366L${14 + s * 3} -370L20 4Z`} fill="#7d5732" {...strich} />
      <path d={`M6 4L${5 + s * 3} -366L${14 + s * 3} -370L20 4Z`} fill="#4f341f" />
      <Striche
        farbe="#4f341f"
        liste={[
          [[-10, -30], [-8, -120], 2.4, 0.03],
          [[-8, -160], [-10, -250], 2.4, -0.03],
          [[-4, -280], [-6, -340], 2.4, 0.03],
        ]}
      />
      <path d="M-24 -46L24 -50L24 -36L-24 -32Z" fill="#b08d55" {...duenn} />
    </g>
  );
  const m = (TOR.links + TOR.rechts) / 2;
  return (
    <>
      <Flaeche>
        {stamm(TOR.links, 1)}
        {stamm(TOR.rechts, -1)}
        <path
          d={`M${TOR.links - 46} 432L${TOR.rechts + 50} 424L${TOR.rechts + 46} 454L${TOR.links - 42} 460Z`}
          fill="#8d673e"
          {...strich}
        />
        <path
          d={`M${TOR.links - 42} 450L${TOR.rechts + 46} 443L${TOR.rechts + 46} 454L${TOR.links - 42} 460Z`}
          fill="#4f341f"
        />
        <path
          d={`M${m - 90} 456L${m - 92} 486M${m + 90} 453L${m + 92} 484`}
          {...strich}
          strokeWidth={7}
        />
        <path
          d={`M${m - 128} 486L${m + 126} 480L${m + 130} 566L${m - 124} 572Z`}
          fill="#002808"
          {...strich}
        />
        <path
          d={`M${m - 118} 495L${m + 117} 489L${m + 120} 557L${m - 115} 562Z`}
          fill="none"
          stroke="#E9B628"
          strokeWidth={3}
        />
        <text
          x={m + 1}
          y={546}
          textAnchor="middle"
          fontFamily="Alata"
          fontSize={52}
          fill="#E9B628"
          transform={`rotate(-1.4 ${m} 540)`}
        >
          Einlass
        </text>
      </Flaeche>
    </>
  );
};

/** Festgetretener Weg vom Tor nach vorn */
const Weg = () => (
  <Flaeche>
    <path
      d="M806 700Q770 800 610 900Q470 990 380 1100H1560Q1420 960 1290 890Q1130 800 1112 700Z"
      fill="#7d6a46"
      {...strich}
    />
    <path
      d="M806 700Q770 800 610 900Q470 990 380 1100H560Q640 980 760 890Q850 800 850 700Z"
      fill="#6a5938"
    />
    {Array.from({ length: 40 }, (_, i) => {
      const y = 740 + z(`wy${i}`) * 330;
      const breit = 160 + (y - 700) * 1.1;
      const x = 960 + (z(`wx${i}`) - 0.5) * 2 * breit;
      return (
        <path
          key={i}
          d={`M${x} ${y}q${14 + 20 * z(`wl${i}`)} -4 ${30 + 30 * z(`wl${i}`)} 1`}
          fill="none"
          stroke={i % 3 ? '#5a4a2c' : '#a08a5e'}
          strokeWidth={3}
          strokeLinecap="round"
        />
      );
    })}
  </Flaeche>
);

/** Wo die Klos stehen: hinter dem Zaun, rechts */
export const KLO = { x: 1810, y: 742, mass: 0.72 };
/** Dieselbe Bühne ohne Band, die Menge wartet */
const Wartende = () => (
  <>
    <BuehneFern x={1330} y={655} mass={0.4} band={false} />
    <Ort x={1330 - 960 * 0.4} y={655 - 960 * 0.4} mass={0.4}>
      <Menge licht="steiningen_tag" reihen={[0, 1, 2]} ruhig />
    </Ort>
  </>
);
/**
 * Der Einlass. runde, stelle: Stand des Traktors. hinten: Zeichnung hinter dem Zaun, children stehen davor.
 * klo: { rot, auf, darin } für die vordere Kabine, { umriss } für das, was am Ende von ihr übrig ist. funde: sinnlose Dinge am Weg, nur für Totalen.
 */
export const Einlass = ({
  runde = 1,
  stelle,
  ohneTrecker,
  hinten,
  klo = {},
  funde,
  konzert = true,
  still,
  uhu,
  children,
}) => (
  <Wiesenblick>
    <Acker runde={runde} stelle={stelle} ohneTrecker={ohneTrecker} />
    {konzert &&
      (still ? <Wartende /> : <KonzertFern x={1330} y={655} mass={0.4} reihen={[0, 1, 2]} />)}
    <Weg />
    <Flaeche>
      <Kabine n={2} x={KLO.x - 176} y={KLO.y - 4} mass={KLO.mass} dreh={-0.7} />
      {!klo.umriss && <Kabine n={1} x={KLO.x} y={KLO.y} mass={KLO.mass} dreh={0.6} {...klo} />}
    </Flaeche>
    {klo.umriss && <R.Umriss {...KLO} />}
    {hinten}
    <Zaun von={-14} bis={TOR.links - 18} />
    <Zaun von={TOR.rechts + 18} bis={1934} />
    <Tor />
    {uhu && <Element name="uhu" zeit="tag" x={598} y={668} mass={0.62} />}
    <Teil x={712} y={712} mass={0.92}>
      <path d="M-62 -72L60 -76L63 24L-60 26Z" fill="#8d673e" {...strich} />
      <path d="M-54 -64L53 -68L55 17L-53 19Z" fill="#1c2421" {...duenn} />
      <Kreide zahl={runde} />
    </Teil>
    {funde && (
      <>
        <Fundstueck name="fischgraete" x={330} y={985} dreh={-9} mass={0.42} hell={0.85} />
        <Fundstueck name="klopapier" x={1590} y={935} mass={0.42} hell={0.85} />
        <Fundstueck name="ente" x={1700} y={1015} mass={0.36} hell={0.85} />
      </>
    )}
    {children}
  </Wiesenblick>
);
/** Runden als Kreidestriche, der fünfte quer */
export const Kreide = ({ zahl }) => (
  <g stroke="#efe9d8" strokeWidth={6} strokeLinecap="round" fill="none">
    {Array.from({ length: zahl }, (_, i) => {
      const x = -40 + i * 13 + (i > 4 ? 6 : 0);
      return i === 4 ? (
        <path key={i} d="M-47 4Q-20 -14 6 -34" />
      ) : (
        <path key={i} d={`M${x} ${4 - (i % 2) * 3}Q${x + 3} -14 ${x + 1} -36`} />
      );
    })}
  </g>
);
export { Strichliste };

/* ---------- Musikhaus Klomann ---------- */

const PAPPE = ['#a87b48', '#8f6538', '#c99d64', '#b88a52'];
/** Kartons, Heu und Trommeln dicht an dicht in einem Fach, von x bis x + b, Boden bei y */
const Fach = ({ x, y, b, h, n }) => {
  const dick = Math.max(1.5, b / 95);
  return (
    <g>
      {Array.from({ length: 3 }, (_, i) => {
        const [fx, w] = [x + b * (0.02 + i * 0.33), b * 0.31];
        const hoch = h * (0.55 + 0.35 * z(`fh${n}${i}`));
        const art = z(`fa${n}${i}`);
        if (art < 0.22)
          return (
            <g key={i}>
              <path
                d={`M${fx} ${y}L${fx + 2} ${y - hoch * 0.8}L${fx + w} ${y - hoch * 0.78}L${fx + w - 2} ${y}Z`}
                fill="#c49a3a"
                {...duenn}
                strokeWidth={dick}
              />
              <path
                d={`M${fx + w * 0.1} ${y - hoch * 0.6}h${w * 0.5}M${fx + w * 0.3} ${y - hoch * 0.4}h${w * 0.6}M${fx + w * 0.1} ${y - hoch * 0.2}h${w * 0.5}`}
                stroke="#8a6a1f"
                strokeWidth={dick * 1.2}
                strokeLinecap="round"
              />
              <path
                d={`M${fx + w * 0.3} ${y}V${y - hoch * 0.8}M${fx + w * 0.72} ${y}V${y - hoch * 0.8}`}
                stroke="#7a1a2a"
                strokeWidth={dick * 1.3}
              />
            </g>
          );
        if (art < 0.4)
          return (
            <g key={i}>
              <path
                d={`M${fx} ${y}V${y - hoch * 0.7}Q${fx + w / 2} ${y - hoch * 0.82} ${fx + w} ${y - hoch * 0.7}V${y}Q${fx + w / 2} ${y + dick * 2} ${fx} ${y}Z`}
                fill={art < 0.31 ? '#a8263a' : '#5b3a8a'}
                {...duenn}
                strokeWidth={dick}
              />
              <path
                d={`M${fx} ${y - hoch * 0.7}Q${fx + w / 2} ${y - hoch * 0.58} ${fx + w} ${y - hoch * 0.7}Q${fx + w / 2} ${y - hoch * 0.86} ${fx} ${y - hoch * 0.7}Z`}
                fill="#efe3c0"
                {...duenn}
                strokeWidth={dick}
              />
            </g>
          );
        return (
          <g key={i}>
            <path
              d={`M${fx} ${y}L${fx + 2} ${y - hoch}L${fx + w} ${y - hoch * 0.98}L${fx + w - 1} ${y}Z`}
              fill={PAPPE[Math.floor(z(`ff${n}${i}`) * 4)]}
              {...duenn}
              strokeWidth={dick}
            />
            <path
              d={`M${fx + w * 0.42} ${y - hoch}h${w * 0.16}v${hoch * 0.3}h${-w * 0.16}Z`}
              fill="#dcb780"
            />
            <path
              d={`M${fx + w * 0.62} ${y - hoch * 0.34}h${w * 0.26}v${hoch * 0.18}h${-w * 0.26}Z`}
              fill="#0f4a46"
            />
          </g>
        );
      })}
    </g>
  );
};
/** Riesige Halle: Regale laufen auf den Fluchtpunkt zu. children stehen vorn am Band. */
export const Halle = ({ children }) => {
  const [fx, fy] = [960, 430];
  const tiefe = [1, 0.72, 0.52, 0.38, 0.28, 0.2, 0.145, 0.1, 0.07];
  const ort = (x, y, u) => [fx + (x - fx) * u, fy + (y - fy) * u];
  const [OBEN, UNTEN, GANG] = [-330, 960, 520];
  return (
    <>
      <Flaeche>
        <path d="M-20 -20H1940V1100H-20Z" fill="#1c3532" />
        <path d={`M-20 -20H1940L${fx} ${fy}Z`} fill="#12211f" />
        <path d={`M-900 1100H2820L${fx} ${fy}Z`} fill="#5b5344" />
        <path d={`M700 1100H1220L${fx} ${fy}Z`} fill="#74694f" />
        {tiefe.map((u) => {
          const [[a, b], [c]] = [ort(690, -150, u), ort(1230, -150, u)];
          return (
            <path
              key={u}
              d={`M${a} ${b}L${c} ${b}L${c - 30 * u} ${b + 34 * u}L${a + 30 * u} ${b + 34 * u}Z`}
              fill="#f0d98a"
              {...strich}
              strokeWidth={Math.max(1.5, 6 * u)}
            />
          );
        })}
        {tiefe
          .slice(0, -1)
          .map((u, i) => [u, tiefe[i + 1], i])
          .reverse()
          .map(([u, v, i]) =>
            [-1, 1].map((s) => {
              const x = fx + s * GANG;
              const p = (hoehe, w) => ort(x, OBEN + (UNTEN - OBEN) * hoehe, w);
              const viereck = (h1, h2, a, b) => `M${p(h1, a)}L${p(h1, b)}L${p(h2, b)}L${p(h2, a)}Z`;
              const w = u - (u - v) * 0.86;
              return (
                <g key={`${i}${s}`}>
                  <path d={viereck(0, 1, u, v)} fill="#101a19" />
                  {[0, 1, 2, 3].map((k) => {
                    const [o, b] = [k / 4, (k + 1) / 4];
                    return [0, 1, 2].map((q) => {
                      const [a1, a2] = [
                        u - (u - w) * (q / 3 + 0.03),
                        u - (u - w) * ((q + 1) / 3 - 0.02),
                      ];
                      const hoch = o + (b - o) * (0.2 + 0.4 * z(`g${i}${s}${k}${q}`));
                      const art = Math.floor(z(`ga${i}${s}${k}${q}`) * 6);
                      return (
                        <path
                          key={`${k}${q}`}
                          d={viereck(hoch, b - 0.012, a1, a2)}
                          fill={[...PAPPE, '#c49a3a', '#a8263a'][art]}
                          {...duenn}
                          strokeWidth={Math.max(1.4, 4 * u)}
                        />
                      );
                    });
                  })}
                  {[1, 2, 3, 4].map((k) => (
                    <path
                      key={k}
                      d={viereck(k / 4 - 0.013, k / 4 + 0.013, u, v)}
                      fill="#b5851a"
                      {...duenn}
                      strokeWidth={Math.max(1.2, 3 * u)}
                    />
                  ))}
                  <path
                    d={viereck(-0.02, 1.02, u, u - (u - v) * 0.09)}
                    fill="#0f4a46"
                    {...strich}
                    strokeWidth={Math.max(2, 5 * u)}
                  />
                </g>
              );
            }),
          )}
        {/* Stirnseiten ganz vorn */}
        {[-1, 1].map((s) => {
          const [li, re] = s < 0 ? [-20, fx - GANG] : [fx + GANG, 1940];
          return (
            <g key={s}>
              <path d={`M${li} -20H${re}V960H${li}Z`} fill="#16211f" {...strich} />
              {[250, 600, 950].map((y, k) => (
                <g key={y}>
                  <Fach x={li} y={y} b={re - li} h={300} n={`${s}${k}v`} />
                  <path d={`M${li} ${y}H${re}V${y + 22}H${li}Z`} fill="#b5851a" {...duenn} />
                </g>
              ))}
              <path d={`M${s < 0 ? re - 22 : li} -20h22V965h-22Z`} fill="#0f4a46" {...strich} />
            </g>
          );
        })}
      </Flaeche>
      {children}
    </>
  );
};
/** Ware, die in jedes Musikhaus gehört: Gitarre am Haken */
export const Gitarre = ({ farbe = '#8c1f30', tief = '#5f1420', ...ort }) => (
  <Teil {...ort}>
    <path d="M-7 -330L7 -330L8 -120L-8 -120Z" fill="#4f341f" {...strich} strokeWidth={4} />
    <path d="M-12 -376L12 -380L10 -328L-10 -328Z" fill="#7d5732" {...strich} strokeWidth={4} />
    {[-368, -354, -340].map((y) => (
      <path key={y} d={`M-20 ${y}H-12M12 ${y}H20`} {...strich} strokeWidth={6} />
    ))}
    <path
      d="M-38 -150Q-62 -138 -50 -104Q-44 -88 -60 -68Q-84 -14 -30 0Q0 6 30 0Q84 -14 60 -68Q44 -88 50 -104Q62 -138 38 -150Q14 -126 0 -128Q-14 -126 -38 -150Z"
      fill={farbe}
      {...strich}
    />
    <path
      d="M38 -150Q62 -138 50 -104Q44 -88 60 -68Q84 -14 30 0Q0 6 -20 2Q36 -10 34 -54Q18 -92 38 -150Z"
      fill={tief}
    />
    <path d="M-20 -30H20V-20H-20ZM-18 -74H18V-62H-18Z" fill="#14191d" />
    <path
      d="M-5 -372L-5 -26M-3 -366L-3 -26M-1 -372L-1 -26M1 -366L1 -26M3 -372L3 -26M5 -366L5 -26"
      stroke="#d8d2be"
      strokeWidth={1}
    />
  </Teil>
);
/** Förderband quer durchs Bild, Oberkante bei y */
export const Band = ({ y = 860, von = -20, bis = 1940 }) => (
  <Flaeche>
    <path d={`M${von} ${y - 34}H${bis}V${y + 6}H${von}Z`} fill="#2b3234" {...strich} />
    <path d={`M${von} ${y + 6}H${bis}V${y + 62}H${von}Z`} fill="#b5851a" {...strich} />
    <path d={`M${von} ${y + 40}H${bis}V${y + 62}H${von}Z`} fill="#7d5a12" />
    {Array.from({ length: Math.round((bis - von) / 120) }, (_, i) => {
      const x = von + 60 + i * 120;
      return (
        <g key={i}>
          <path d={`M${x - 40} ${y - 32}L${x - 52} ${y + 4}`} stroke="#465154" strokeWidth={5} />
          <circle cx={x} cy={y + 32} r={17} fill="#8d9698" {...duenn} />
          <circle cx={x} cy={y + 32} r={5} fill={L} />
          {i % 4 === 1 && (
            <path
              d={`M${x + 46} ${y + 62}L${x + 40} ${y + 250}H${x + 70}L${x + 72} ${y + 62}Z`}
              fill="#3b4447"
              {...strich}
            />
          )}
        </g>
      );
    })}
  </Flaeche>
);

/* ---------- Sonne und Mond ---------- */

/** Der Kuss: Mond (dunkel, Profil) schiebt sich vor die Sonne. nah 0 bis 1: wie weit. Mitte der Sonne im Nullpunkt, Radius 100 */
export const Kuss = ({ nah = 1, ...ort }) => {
  const mx = -210 + 118 * nah;
  return (
    <Teil {...ort}>
      {Array.from({ length: 22 }, (_, i) => {
        const l = i % 2 ? 176 : 146;
        return (
          <path
            key={i}
            transform={`rotate(${i * 16.36})`}
            d={`M-9 -108Q-3 -128 0 -${l}Q7 -128 10 -107Z`}
            fill={i % 2 ? '#E9B628' : '#ef8b2c'}
            {...duenn}
            strokeWidth={2.4}
          />
        );
      })}
      <path
        d="M-100 0Q-102 -98 0 -101Q100 -98 101 0Q99 100 0 101Q-100 99 -100 0Z"
        fill="#E9B628"
        {...strich}
      />
      <path d="M96 -26Q104 60 30 96Q-20 106 -50 88Q40 80 70 24Q84 -4 96 -26Z" fill="#c48a1c" />
      <path
        d="M10 -84Q44 -78 62 -52"
        fill="none"
        stroke="#f7dc85"
        strokeWidth={9}
        strokeLinecap="round"
      />
      {/* Gesicht der Sonne: Augen zu, rote Wange, gespitzter Mund */}
      <path d="M-22 -24Q-6 -10 12 -26M38 -28Q54 -14 70 -30" fill="none" {...strich} />
      <path d="M-20 -20L-26 -12M-6 -15L-8 -6M42 -22L38 -14M58 -20L60 -11" fill="none" {...duenn} />
      <path d="M46 2Q62 -4 74 6Q76 20 60 22Q46 18 46 2Z" fill="#E42441" />
      <path d="M22 -12Q32 6 20 14" fill="none" {...strich} strokeWidth={4} />
      <path
        d="M-34 18Q-24 14 -22 24Q-30 28 -22 32Q-22 42 -36 38Z"
        fill="#E42441"
        {...strich}
        strokeWidth={4}
      />
      {/* Mond im Profil, Blick nach rechts */}
      <g transform={`translate(${mx} 6)`}>
        <path
          d="M-96 0Q-98 -94 0 -97Q30 -96 44 -78Q46 -62 44 -48Q50 -32 64 -22Q66 -10 48 -8Q48 0 60 8Q66 16 54 21Q64 28 56 36Q46 38 48 50Q50 66 32 82Q14 97 -12 96Q-94 92 -96 0Z"
          fill="#233c46"
          {...strich}
        />
        <path d="M-96 0Q-98 -94 0 -97Q-60 -70 -60 0Q-58 66 -4 96Q-94 92 -96 0Z" fill="#132429" />
        <path d="M8 -36Q22 -24 34 -34" fill="none" {...strich} />
        <path d="M12 -31L6 -24M24 -29L24 -20" {...duenn} />
        <path d="M-10 -2Q8 -8 16 4Q12 18 -4 16Z" fill="#8300E9" />
        <path d="M46 8Q60 6 60 14Q54 19 48 21Q60 24 56 34Q46 38 40 28Z" fill="#8c1f30" {...duenn} />
        <path
          d="M-40 -46Q-28 -56 -18 -44Q-24 -32 -36 -34ZM-46 40Q-30 30 -20 44Q-28 58 -42 54ZM-70 -10Q-62 -16 -56 -8Q-60 2 -68 0Z"
          fill="#132429"
          {...duenn}
          strokeWidth={2}
        />
      </g>
      {nah > 0.9 && (
        <path
          d="M-28 -64Q-46 -84 -34 -96Q-26 -100 -22 -90Q-16 -100 -7 -95Q0 -82 -28 -64Z"
          fill="#E42441"
          {...duenn}
        />
      )}
    </Teil>
  );
};
/** Alles wird dunkelgrün und gold: Helligkeit läuft über die beiden CI-Töne, ein Rest Eigenfarbe bleibt. */
export const Finster = ({ anteil = 0.72, children }) => {
  const [r, g, b] = [0.3 * anteil, 0.59 * anteil, 0.11 * anteil];
  // Unter 0.4 blendet die Färbung ins Tageslicht über
  const an = Math.min(1, anteil / 0.4);
  const tafel = (werte) => werte.map((w, i) => (w * an + (i / 4) * (1 - an)).toFixed(3)).join(' ');
  const zeile = (k) => [0, 1, 2].map((i) => [r, g, b][i] + (i === k ? 1 - anteil : 0)).join(' ');
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        filter: 'url(#lit-finster)',
      }}
    >
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter
          id="lit-finster"
          filterUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={1920}
          height={1080}
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix values={`${zeile(0)} 0 0 ${zeile(1)} 0 0 ${zeile(2)} 0 0 0 0 0 1 0`} />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={tafel([0, 0.02, 0.2, 0.8, 1])} />
            <feFuncG type="table" tableValues={tafel([0.03, 0.16, 0.38, 0.68, 0.95])} />
            <feFuncB type="table" tableValues={tafel([0.02, 0.05, 0.12, 0.16, 0.62])} />
          </feComponentTransfer>
        </filter>
      </svg>
      {children}
    </div>
  );
};

/** Bühne bei Tag, children stehen auf der Bühne oder davor */
export const Buehne = ({ band = true, ohne, children }) => (
  <Umgebung name="buehne_tag" bewegt band={band} ohne={ohne}>
    {children}
  </Umgebung>
);
export { Ort, R };
