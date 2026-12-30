import { random } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { BuehneFern, Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Menge } from '../Menge.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Rau } from '../weltstadt/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';
import { Striche, dunkler, heller, keil } from './requisiten.jsx';

/* Orte der Geschichte „Der Reifen“: Kornfeld am Boden und von oben, Hügel, Rückseite der Bühne */

const z = (n) => random(`der-reifen-${n}`);
const KORN = {
  tag: { grund: '#b98a34', tief: '#7f5a22', hell: '#dcb45a', platt: '#cfa24a', erde: '#5a4322' },
  nacht: { grund: '#4c4a2a', tief: '#26301f', hell: '#716a3c', platt: '#615c36', erde: '#1a2219' },
};

/**
 * Ein Halm mit Knoten, Blatt und nickender Ähre aus einzelnen Körnern, Fuß bei x/y. w: Zufall 0 bis 1 je Halm,
 * reich: Zahl der Kornpaare, weniger für ferne Halme.
 */
const Halm = ({ x, y, h, neige, w, farbe, reich }) => {
  const g = h / 120;
  const s = neige < 0 ? -1 : 1;
  const [ax, ay] = [x + neige, y - h];
  const stiel = `M${x} ${y}Q${x + neige * 0.15} ${y - h * 0.62} ${ax} ${ay}`;
  // Die Ähre neigt sich weiter als der Halm, je nach Reife
  const start = Math.atan2(-h * 0.5, neige * 0.9);
  const nick = s * (0.2 + 0.75 * w * w);
  const laenge = (30 + 9 * w) * g;
  const punkte = [[ax, ay, start]];
  for (let i = 1; i <= reich; i++) {
    const [px, py] = punkte[i - 1];
    const r = start + (nick * i) / reich;
    punkte.push([px + (Math.cos(r) * laenge) / reich, py + (Math.sin(r) * laenge) / reich, r]);
  }
  const [korn, schatten, granne] = [[], [], []];
  punkte.forEach(([px, py, r], i) => {
    const dick = (0.75 + 0.5 * Math.sin((Math.PI * (i + 0.6)) / (reich + 1))) * g;
    for (const seite of [-1, 1]) {
      const v = r + seite * 0.5;
      const lang = (laenge / reich) * 1.75;
      const [kx, ky] = [
        px + Math.cos(r + (seite * Math.PI) / 2) * 2.2 * g,
        py + Math.sin(r + (seite * Math.PI) / 2) * 2.2 * g,
      ];
      const [ex, ey] = [kx + Math.cos(v) * lang, ky + Math.sin(v) * lang];
      const [qx, qy] = [-Math.sin(v) * 5.2 * dick, Math.cos(v) * 5.2 * dick];
      const [mx, my] = [(kx + ex) / 2, (ky + ey) / 2];
      (seite === s ? schatten : korn).push(
        `M${kx} ${ky}Q${mx + qx} ${my + qy} ${ex} ${ey}Q${mx - qx} ${my - qy} ${kx} ${ky}Z`,
      );
      if (reich > 3 || i % 2 === 0) {
        const weit = (15 + 9 * ((i * 7 + seite * 3 + 10) % 5) * 0.25) * g;
        granne.push(
          `M${ex} ${ey}Q${ex + Math.cos(v) * weit * 0.6} ${ey + Math.sin(v) * weit * 0.6} ${ex + Math.cos(r + seite * 0.24) * weit} ${ey + Math.sin(r + seite * 0.24) * weit}`,
        );
      }
    }
  });
  const alles = [...korn, ...schatten].join('');
  const [bx, by] = [x + neige * 0.16, y - h * (0.34 + 0.2 * w)];
  const zu = w > 0.5 ? 1 : -1;
  const blatt = `M${bx} ${by}Q${bx + zu * 16 * g} ${by - 30 * g} ${bx + zu * 34 * g} ${by - 12 * g}Q${bx + zu * 17 * g} ${by - 19 * g} ${bx} ${by + 7 * g}Z`;
  return (
    <g>
      <path d={granne.join('')} stroke={L} strokeWidth={2.6 * g} />
      <path d={stiel} stroke={L} strokeWidth={5.6 * g} />
      {w > 0.3 && reich > 3 && (
        <path d={blatt} fill={farbe.tief} stroke={L} strokeWidth={2 * g} strokeLinejoin="round" />
      )}
      <path d={alles} fill={L} stroke={L} strokeWidth={3 * g} strokeLinejoin="round" />
      <path d={stiel} stroke={farbe.halm} strokeWidth={2.7 * g} />
      {reich > 3 && (
        <path
          d={`M${bx - 2.6 * g} ${by + 3 * g}L${bx + 2.8 * g} ${by + 2 * g}`}
          stroke={L}
          strokeWidth={2 * g}
        />
      )}
      <path d={granne.join('')} stroke={farbe.hell} strokeWidth={1.1 * g} />
      <path d={schatten.join('')} fill={farbe.tief} />
      <path d={korn.join('')} fill={farbe.halm} />
    </g>
  );
};
const Halme = ({ von, bis, y, hoehe, dichte = 13, farbe, name }) => (
  <g strokeLinecap="round" fill="none">
    {Array.from({ length: Math.round((bis - von) / dichte) }, (_, i) => (
      <Halm
        key={i}
        x={von + i * dichte + (z(`${name}x${i}`) - 0.5) * dichte * 1.5}
        y={y}
        h={hoehe * (0.68 + 0.5 * z(`${name}h${i}`))}
        neige={(z(`${name}n${i}`) - 0.38) * hoehe * 0.42}
        w={z(`${name}w${i}`)}
        farbe={{
          ...farbe,
          halm: i % 3 ? farbe.grund : farbe.hell,
          hell: i % 3 ? farbe.hell : heller(farbe.hell, 0.3),
        }}
        reich={hoehe < 90 ? 3 : hoehe < 260 ? 6 : 11}
      />
    ))}
  </g>
);

/** Kornwand quer durchs Bild, etwa als Vordergrund */
export const Kornrand = ({
  y = 1100,
  hoehe = 190,
  von = -20,
  bis = 1940,
  zeit = 'tag',
  name = 'r',
  dichte = 19,
}) => (
  <Flaeche>
    <Halme von={von} bis={bis} y={y} hoehe={hoehe} dichte={dichte} farbe={KORN[zeit]} name={name} />
  </Flaeche>
);

/** Die Bühne in der Ferne mit dichter Menge davor. ohne: Figuren, die vorne groß im Bild stehen */
export const KonzertFern = ({ x, y, mass, reihen = [0, 1, 2, 3], ohne }) => (
  <>
    <BuehneFern x={x} y={y} mass={mass} />
    <Ort x={x - 960 * mass} y={y - 960 * mass} mass={mass}>
      <Menge licht="steiningen_tag" reihen={reihen} ohne={ohne} />
    </Ort>
  </>
);
/** Dichte Menge von nah, die Füße stehen auf dem Korn; davor ist Platz für die Figuren der Geschichte */
const FUSS = [-160, -170, -200];
export const Publikum = ({ ohne }) =>
  FUSS.map((dy, r) => (
    <Ort key={r} y={dy}>
      <Menge licht="buehne_tag" reihen={[r]} ohne={ohne} />
    </Ort>
  ));

/** Menschenmenge von oben: Köpfe und Schultern vor der Bühne */
export const KoepfeOben = () => (
  <g transform="rotate(-6 960 540)">
    {Array.from({ length: 96 }, (_, i) => {
      const reihe = Math.floor(i / 16);
      const x = 960 + ((i % 16) - 7.5) * 17 + (reihe % 2) * 8 + 20 * (z(`kx${i}`) - 0.5);
      const y = 646 + reihe * 17 + 19 * (z(`ky${i}`) - 0.5);
      const farbe = ['#8300E9', '#E42441', '#2f6f73', '#c8772c', '#5b6f3a', '#e6dcc0', '#3c4f8a'];
      const haar = ['#2b1d18', '#d9c08a', '#b5552a', '#4a3a6a', '#e9e4d6', '#1f4a33'];
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${40 * (z(`kd${i}`) - 0.5)})`}>
          <path
            d="M-9 3Q-9 -4 0 -4Q9 -4 9 3Q5 7 0 6Q-6 7 -9 3Z"
            fill={farbe[Math.floor(z(`kf${i}`) * farbe.length)]}
            {...duenn}
            strokeWidth={2}
          />
          <circle
            r={4.8}
            fill={haar[Math.floor(z(`kh${i}`) * haar.length)]}
            {...duenn}
            strokeWidth={2}
          />
        </g>
      );
    })}
  </g>
);

/** Kornfeld vom Boden aus; der Kreis liegt als plattgewalzte Fläche darin, hinten Steiningen. buehne: steht in der Mitte. */
export const Kornfeld = ({ zeit = 'tag', buehne = true, band = true, stehend, children }) => {
  const f = KORN[zeit];
  return (
    <Wiesenblick zeit={zeit}>
      <Flaeche>
        <path d="M-20 560Q500 536 960 542T1940 552V1100H-20Z" fill={f.tief} {...strich} />
        <Halme von={-20} bis={1940} y={606} hoehe={56} dichte={9} farbe={f} name="fern" />
        <path d="M-20 640Q300 596 960 592T1940 636V1100H-20Z" fill={f.platt} {...strich} />
        {Array.from({ length: 8 }, (_, i) => {
          const u = i / 7;
          const [rx, ry, cy] = [420 + 1050 * u, 26 + 330 * u, 650 + 130 * u];
          return (
            <path
              key={i}
              d={`M${960 - rx} ${cy}A${rx} ${ry} 0 0 0 ${960 + rx} ${cy}`}
              fill="none"
              stroke={i % 2 ? f.tief : f.grund}
              strokeWidth={4 + 7 * u}
            />
          );
        })}
        {Array.from({ length: 170 }, (_, i) => {
          const [x, u] = [z(`lx${i}`) * 1920, z(`ly${i}`)];
          const y = 618 + u * 450;
          const l = 14 + 50 * u;
          return (
            <path
              key={i}
              d={`M${x} ${y}q${l / 2} ${((x - 960) / 960) * -6} ${l} ${((960 - x) / 960) * 9 * u}`}
              fill="none"
              stroke={i % 3 ? f.hell : f.tief}
              strokeWidth={2 + 2.4 * u}
              strokeLinecap="round"
            />
          );
        })}
      </Flaeche>
      {buehne && <BuehneFern x={960} y={690} mass={0.36} band={band} />}
      {children}
      {stehend && <Kornrand zeit={zeit} />}
    </Wiesenblick>
  );
};

/** Bühne groß im Kornkreis: dieselbe Bühne wie überall, nur steht sie auf plattgewalztem Korn statt auf der Wiese */
export const BuehneImKorn = ({ ohne = '', children }) => (
  <>
    <Kornfeld buehne={false} />
    <Umgebung
      name="buehne_tag"
      bewegt
      band
      ohne={`himmel gestirn milane wolken huegel-fern wald acker feld ${ohne}`}
    >
      {children}
    </Umgebung>
  </>
);

/** Die Bühne zugeklappt auf ihrem Anhänger, von der Seite, Deichsel links; Mitte unten 0/0 */
export const Buehnenwagen = ({ zeit = 'nacht', ...ort }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a1c', 0.4));
  const rad = (a) => (
    <g key={a} transform={`translate(${a} -40)`}>
      <path
        d="M-41 2Q-42 -40 0 -41Q41 -40 41 1Q40 40 -1 40Q-40 40 -41 2Z"
        fill={f('#1e2426')}
        {...strich}
      />
      <path
        d="M-22 1Q-22 -22 1 -22Q22 -21 22 1Q21 22 0 22Q-22 21 -22 1Z"
        fill={f('#8d9698')}
        {...duenn}
      />
      <path d="M-20 7Q-8 20 20 6Q17 21 0 21Q-17 20 -20 7Z" fill={f('#59646a')} />
      <circle r={6} fill={L} />
      <path
        d="M-33 -14L-26 -10M-20 -31L-16 -24M4 -36L4 -28M26 -25L20 -19M35 -4L28 -3"
        stroke={f('#5c6663')}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <Ort {...ort}>
      <Flaeche>
        {/* Deichsel mit Kette */}
        <path d="M-300 -66L-392 -52M-300 -84L-392 -56" {...strich} strokeWidth={17} />
        <path d="M-300 -66L-392 -52M-300 -84L-392 -56" stroke={f('#8d9698')} strokeWidth={8} />
        <path d="M-376 -46Q-344 -22 -306 -58" fill="none" stroke={L} strokeWidth={5} />
        {/* Ladefläche: Bretter, Schattenkante, Rückstrahler */}
        <path d="M-312 -106L308 -108L311 -66L-309 -62Z" fill={f('#8a6540')} {...strich} />
        <path d="M-310 -78L310 -81L311 -66L-309 -62Z" fill={f('#5a3f25')} />
        {[-232, -150, -64, 22, 104, 190, 262].map((a) => (
          <path key={a} d={`M${a} -104L${a + 2} -66`} stroke={f('#4a331d')} strokeWidth={4} />
        ))}
        <path d="M284 -98L302 -98L302 -80L284 -79Z" fill={f('#E42441')} {...duenn} />
        {/* Plane über den Bögen, rechts im Schatten */}
        <path
          d="M-318 -108Q-322 -250 -304 -316Q-160 -352 0 -350Q170 -352 302 -318Q322 -240 316 -110Q0 -98 -318 -108Z"
          fill={f('#1f4a33')}
          {...strich}
        />
        <path
          d="M214 -336Q262 -330 302 -318Q322 -240 316 -110L226 -105Q236 -220 214 -336ZM-318 -140Q0 -128 317 -142L316 -110Q0 -98 -318 -108Z"
          fill={f('#143423')}
        />
        <path
          d="M-300 -312Q-160 -346 0 -344Q120 -345 206 -334L208 -318Q0 -334 -302 -296Z"
          fill={f('#336b4b')}
        />
        <path
          d="M-206 -336Q-214 -220 -204 -106M-2 -350Q4 -330 0 -322M212 -336Q234 -220 224 -106"
          fill="none"
          {...duenn}
          strokeWidth={4}
        />
        <Striche
          farbe={f('#0d2417')}
          liste={[
            [[-280, -270], [-262, -180], 5, 0.1],
            [[-186, -300], [-172, -262], 5, -0.1],
            [[178, -296], [190, -240], 5, 0.1],
            [[266, -280], [282, -190], 5, 0.1],
            [[-150, -146], [-60, -142], 5, 0],
          ]}
        />
        {/* Spannseile und Ösen */}
        {[-270, -150, -30, 90, 180, 276].map((a) => (
          <g key={a}>
            <path d={`M${a} -124L${a + 12} -92`} {...strich} strokeWidth={8} />
            <path d={`M${a} -124L${a + 12} -92`} stroke={f('#d9c08a')} strokeWidth={3.4} />
            <circle cx={a} cy={-126} r={6} fill={f('#c9d0cb')} {...duenn} />
          </g>
        ))}
        <text
          transform="translate(4 -192) rotate(-1)"
          textAnchor="middle"
          fontFamily="Blaka"
          fontSize={98}
          fill={f('#f3ead2')}
        >
          Jeff Dich
        </text>
        {[-176, 128, 222].map(rad)}
      </Flaeche>
    </Ort>
  );
};

/* ---------- Von oben ---------- */

/** Dächer: Mitte, Breite, Tiefe, Winkel, Farbe (Schiefer oder Ziegel), Anbau */
const DAECHER = [
  [0, 0, 98, 62, -8, 0, 1],
  [122, -34, 84, 56, 12, 1, 0],
  [232, 14, 100, 60, -4, 1, 1],
  [48, 104, 92, 58, 20, 1, 0],
  [186, 118, 116, 64, 4, 0, 1],
  [336, 92, 84, 56, -14, 1, 0],
  [372, -40, 80, 54, 8, 0, 0],
];
const Haus = ({ b, h, ziegel, anbau, f, nacht, name }) => {
  const [hell, tief] = ziegel ? ['#a34a35', '#742f22'] : ['#4b525a', '#2d3239'];
  const [x, y] = [b / 2, h / 2];
  return (
    <g>
      {/* Schlagschatten, Wandstreifen */}
      <path
        d={`M${-x + 10} ${y}L${-x + 16} ${y + 16}L${x + 14} ${y + 14}L${x + 14} ${-y + 14}L${x} ${-y}Z`}
        fill={L}
      />
      {anbau ? (
        <g>
          <path
            d={`M${x - 26} ${y - 6}L${x - 25} ${y + 26}L${x + 10} ${y + 25}L${x + 9} ${y - 8}Z`}
            fill={f(tief)}
            {...duenn}
          />
          <path
            d={`M${x - 14} ${y}V${y + 25}M${x - 3} ${y}V${y + 25}`}
            stroke={f(dunkler(tief, 0.4))}
            strokeWidth={2.4}
          />
        </g>
      ) : null}
      <path
        d={`M${-x} ${-y + 2}Q0 ${-y - 2} ${x} ${-y}L${x + 1} 0L${-x - 1} 1Z`}
        fill={f(hell)}
        {...duenn}
      />
      <path
        d={`M${-x - 1} 1L${x + 1} 0L${x} ${y}Q0 ${y + 3} ${-x} ${y - 1}Z`}
        fill={f(tief)}
        {...duenn}
      />
      {/* Ziegelreihen */}
      {[0.3, 0.62].map((u) => (
        <g key={u} fill="none" strokeWidth={2.2} strokeLinecap="round">
          <path
            d={`M${-x + 4} ${-y * (1 - u)}L${x - 22} ${-y * (1 - u) - 1}`}
            strokeDasharray="13 4 7 5"
            stroke={f(dunkler(hell, 0.35))}
          />
          <path
            d={`M${-x + 4} ${y * u}L${x - 6} ${y * u}`}
            strokeDasharray="9 4 15 5"
            stroke={f(dunkler(tief, 0.4))}
          />
        </g>
      ))}
      <path d={keil([-x + 5, -y + 5], [x * 0.3, -y + 3], 2)} fill={f(heller(hell, 0.35))} />
      <path d={`M${-x - 1} 1L${x + 1} 0`} {...strich} strokeWidth={5} />
      {/* Schornstein mit Schatten, Dachfenster */}
      <path d={`M${x * 0.4 + 9} ${-y * 0.5 + 9}l12 7l-10 5z`} fill={L} />
      <path d={`M${x * 0.4} ${-y * 0.5}h12v12h-12z`} fill={f('#8a7358')} {...duenn} />
      <path d={`M${x * 0.4 + 3} ${-y * 0.5 + 3}h6v6h-6z`} fill={L} />
      <path
        d={`M${-x * 0.55} ${y * 0.3}l13 0l0 11l-13 0z`}
        fill={nacht && z(`${name}licht`) > 0.4 ? '#E9B628' : f('#8fa5a4')}
        {...duenn}
        strokeWidth={2.4}
      />
    </g>
  );
};
/** Baumkrone von oben: unregelmäßig, mit Licht oben links und Schatten unten rechts */
const Krone = ({ x, y, r, name, f }) => {
  const rand = (m, dx = 0, dy = 0) => {
    const p = Array.from({ length: 9 }, (_, i) => {
      const w = (i / 9) * Math.PI * 2;
      const q = r * m * (0.82 + 0.34 * z(`${name}${i}`));
      return [dx + Math.cos(w) * q, dy + Math.sin(w) * q, w, q];
    });
    return p
      .map(([a, b], i) => {
        const [c, d, w, q] = p[(i + 1) % 9];
        const m2 = w - Math.PI / 9;
        return `${i ? '' : `M${a} ${b}`}Q${dx + Math.cos(m2) * q * 1.36} ${dy + Math.sin(m2) * q * 1.36} ${c} ${d}`;
      })
      .join('');
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={rand(1, r * 0.3, r * 0.34)} fill={L} />
      <path d={rand(1)} fill={f('#2f4326')} {...duenn} />
      <path d={rand(0.72, -r * 0.16, -r * 0.18)} fill={f('#4a6334')} />
      <path d={rand(0.36, -r * 0.3, -r * 0.34)} fill={f('#6b8443')} />
      <Striche
        farbe={f('#1b2a19')}
        liste={[
          [[-r * 0.1, r * 0.3], [r * 0.3, r * 0.2], 3, 0.2],
          [[r * 0.1, -r * 0.2], [r * 0.4, -r * 0.1], 2.4, 0.2],
          [[-r * 0.5, r * 0.1], [-r * 0.2, r * 0.05], 2.4, 0.2],
        ]}
      />
    </g>
  );
};
/** Steiningen von oben, am Bildrand: Straße, Gärten, Dächer, Kirche */
const DorfOben = ({ x, y, zeit, mass = 1 }) => {
  const nacht = zeit === 'nacht';
  const f = (farbe) => (nacht ? ton(farbe, '#0b1a1c', 0.5) : farbe);
  const strasse = 'M-90 62Q40 40 130 46T300 62T470 24M130 46Q120 120 118 240';
  return (
    <g transform={`translate(${x} ${y}) scale(${mass})`}>
      <path d={strasse} fill="none" stroke={L} strokeWidth={31} />
      <path d={strasse} fill="none" stroke={f('#6a6a62')} strokeWidth={24} />
      <path
        d={strasse}
        fill="none"
        stroke={f('#8d8b7c')}
        strokeWidth={2.6}
        strokeDasharray="15 13"
      />
      {/* Gemüsebeete */}
      {[
        [288, -46, 10],
        [262, 122, -6],
      ].map(([a, b, d]) => (
        <g key={a} transform={`translate(${a} ${b}) rotate(${d})`}>
          <path d="M-26 -20L24 -22L27 18L-24 21Z" fill={f('#4b3821')} {...duenn} />
          <path
            d="M-18 -12L18 -14M-18 0L20 -2M-17 12L20 10"
            stroke={f('#6f8a45')}
            strokeWidth={5}
            strokeDasharray="5 4"
          />
        </g>
      ))}
      {DAECHER.map(([a, b, w, h, d, ziegel, anbau], i) => (
        <g key={i} transform={`translate(${a} ${b}) rotate(${d})`}>
          <Haus b={w} h={h} {...{ ziegel, anbau, f, nacht }} name={`haus${i}`} />
        </g>
      ))}
      {/* Kirche mit spitzem Turm */}
      <g transform="translate(126 38) rotate(8)">
        <path d="M-60 26L-54 46L112 40L110 -12L100 -24Z" fill={L} />
        <path d="M-20 -25Q40 -28 90 -25L102 -14L103 0L-20 1Z" fill={f('#454b53')} {...duenn} />
        <path d="M-20 1L103 0L102 15L90 26Q40 28 -20 25Z" fill={f('#272b31')} {...duenn} />
        <path d="M90 -25L103 0L90 26" fill="none" {...duenn} />
        <path
          d="M-14 -13H86M-14 13H86"
          strokeDasharray="12 5 7 4"
          stroke={f('#16191d')}
          strokeWidth={2.4}
        />
        <path d="M-66 -25L-15 -26L-14 25L-65 26Z" fill={f('#2f343b')} {...strich} />
        <path d="M-66 -25L-15 -26L-40 0Z" fill={f('#59616a')} />
        <path d="M-66 -25L-40 0L-65 26Z" fill={f('#454b53')} />
        <path d="M-65 26L-14 25L-40 0Z" fill={f('#1b1f24')} />
        <path d="M-66 -25L-14 25M-15 -26L-65 26" {...duenn} />
        <path d="M-47 0H-33M-40 -7V7" stroke={f('#E9B628')} strokeWidth={4} strokeLinecap="round" />
      </g>
      {[
        [-52, 6, 20],
        [66, -58, 24],
        [178, -66, 17],
        [300, 40, 19],
        [-26, 116, 23],
        [118, 172, 26],
        [282, 158, 20],
      ].map(([a, b, r], i) => (
        <Krone key={i} x={a} y={b} r={r} name={`dorf${i}`} f={f} />
      ))}
    </g>
  );
};
/** Bühne auf dem Anhänger von oben, Mitte 0/0: Plane über Bögen, vorn Bretter und Boxen, seitlich die Flügel */
export const BuehneOben = ({ zeit }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a1c', 0.42));
  return (
    <g transform="rotate(-6)">
      <path d="M-106 -48L114 -50L176 0L178 40L126 44L124 80L-96 84Z" fill={L} />
      {/* Deichsel und Räder des Anhängers */}
      <path d="M-116 -20L-150 -44M-116 -44L-150 -44" {...strich} strokeWidth={9} />
      <path d="M-116 -20L-150 -44M-116 -44L-150 -44" stroke={f('#8d9698')} strokeWidth={4} />
      {/* Bretter mit Fugen, Monitorboxen, Kabel */}
      <path d="M-109 32L109 31L111 67L-108 70Z" fill={f('#8a6540')} {...strich} />
      <path d="M-109 58L110 56L111 67L-108 70Z" fill={f('#5a3f25')} />
      {[-86, -62, -38, -12, 14, 38, 64, 88].map((a) => (
        <path key={a} d={`M${a} 34L${a + 1} 68`} stroke={f('#4a331d')} strokeWidth={2.4} />
      ))}
      <Striche
        farbe={f('#b98a52')}
        liste={[
          [[-100, 40], [-90, 54], 2, 0],
          [[-30, 40], [-18, 42], 2, 0],
          [[46, 42], [60, 41], 2, 0],
        ]}
      />
      {[-74, -26, 24, 72].map((a) => (
        <g key={a} transform={`translate(${a} 54)`}>
          <path d="M-13 -7L13 -8L15 7L-14 8Z" fill={f('#22282b')} {...duenn} />
          <path d="M-9 1L10 0" stroke={f('#59646a')} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      <path d="M-60 60Q-40 78 -14 64T34 66T96 60" fill="none" stroke={L} strokeWidth={3} />
      {/* Plane: Bahnen mit Falten zwischen den Bögen */}
      <path
        d="M-117 -56Q-114 -64 -106 -63Q0 -68 106 -62Q114 -62 116 -55L117 28Q116 36 108 36Q0 40 -108 37Q-116 36 -117 29Z"
        fill={f('#1f4a33')}
        {...strich}
      />
      <path
        d="M-117 -16Q0 -20 117 -17L117 28Q116 36 108 36Q0 40 -108 37Q-116 36 -117 29Z"
        fill={f('#143423')}
      />
      <path d="M-112 -57Q0 -63 111 -56L110 -45Q0 -52 -111 -46Z" fill={f('#336b4b')} />
      <Striche
        farbe={f('#0d2417')}
        liste={[
          [[-96, -44], [-84, -18], 3, 0.1],
          [[-30, -50], [-38, -20], 3, -0.1],
          [[36, -48], [28, -20], 3, -0.1],
          [[88, -44], [98, -20], 3, 0.1],
          [[-98, 28], [-72, 32], 3, 0],
          [[70, 30], [100, 24], 3, 0],
        ]}
      />
      <path
        d="M-58 -65Q-61 -14 -58 38M0 -67Q-2 -14 0 39M58 -65Q61 -14 58 37"
        fill="none"
        {...duenn}
      />
      <path d="M-117 -16Q0 -20 117 -17" fill="none" {...strich} strokeWidth={4} />
      {[-110, -58, 0, 58, 110].flatMap((a) =>
        [-60, 34].map((b) => <circle key={`${a}${b}`} cx={a} cy={b} r={2.8} fill={f('#c9d0cb')} />),
      )}
      <text x={0} y={20} textAnchor="middle" fontFamily="Blaka" fontSize={36} fill={f('#f3ead2')}>
        Jeff Dich
      </text>
      {/* Seitenflügel: schmale Oberkante der Bilder, dahinter Stützen */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d="M120 -10L148 -30M146 -4L166 -26" {...strich} strokeWidth={6} />
          <path d="M120 -10L148 -30M146 -4L166 -26" stroke={f('#8d9698')} strokeWidth={2.6} />
          <path d="M118 -14L170 -5L171 9L119 4Z" fill={f('#c8502c')} {...strich} />
          <path d="M118 -14L170 -5L170 -1L119 -9Z" fill={f('#E9B628')} />
          <path d="M126 12L154 16L152 36L124 34Z" fill={f('#22282b')} {...duenn} />
          <path
            d="M130 19L149 22M130 27L148 29"
            stroke={f('#59646a')}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};

const RadOben = ({ x, y, b, h, f, n = 5 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M${-b / 2 + 2} ${-h / 2}Q0 ${-h / 2 - 1.5} ${b / 2 - 2} ${-h / 2}Q${b / 2 + 1} 0 ${b / 2 - 2} ${h / 2}Q0 ${h / 2 + 1.5} ${-b / 2 + 2} ${h / 2}Q${-b / 2 - 1} 0 ${-b / 2 + 2} ${-h / 2}Z`}
      fill={f('#1e2426')}
      {...duenn}
      strokeWidth={4}
    />
    {Array.from({ length: n }, (_, i) => {
      const a = -b / 2 + ((i + 0.6) * b) / n;
      return (
        <path
          key={i}
          d={`M${a} ${-h / 2 + 1}L${a + 3} ${-1}M${a + 3} ${1}L${a} ${h / 2 - 1}`}
          stroke={f('#5c6663')}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);
/** Trecker von oben, fährt nach rechts, Mitte 0/0; rad: das vierte Rad ist dran, sonst schleift dort die Achse */
export const TreckerOben = ({ zeit = 'tag', rad, x = 0, y = 0, dreh = 0, mass = 1 }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a1c', 0.3));
  return (
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>
      <path d="M-58 -34L-52 52L20 52L56 42L78 22L72 -10Z" fill={dunkler(f('#5a4322'), 0.55)} />
      <path
        d={rad ? 'M-34 -40V40M40 -30V30' : 'M-34 -40V48M40 -30V30'}
        {...strich}
        strokeWidth={11}
      />
      <path
        d={rad ? 'M-34 -40V40M40 -30V30' : 'M-34 -40V48M40 -30V30'}
        stroke={f('#737d7d')}
        strokeWidth={4.6}
      />
      <RadOben x={-34} y={-35} b={48} h={19} f={f} n={6} />
      {rad ? (
        <RadOben x={-34} y={35} b={48} h={19} f={f} n={6} />
      ) : (
        <g>
          {/* Bremstrommel, davor aufgeschobene Erde */}
          <path d="M-46 38L-23 37L-22 50L-45 51Z" fill={f('#7a3326')} {...duenn} />
          <path d="M-43 41L-26 40" stroke={f('#c4604a')} strokeWidth={3} strokeLinecap="round" />
          <path
            d="M-24 34Q-10 34 -8 44Q-10 56 -24 55Q-16 45 -24 34Z"
            fill={f('#5a4322')}
            {...duenn}
          />
          <path
            d="M-4 38l5 3l-3 5l-5 -3zM-8 56l5 1l-1 5l-6 -1z"
            fill={f('#5a4322')}
            {...duenn}
            strokeWidth={2}
          />
        </g>
      )}
      <RadOben x={40} y={-27} b={29} h={13} f={f} n={4} />
      <RadOben x={40} y={27} b={29} h={13} f={f} n={4} />
      {/* Kotflügel, Trittbretter */}
      <path
        d="M-60 -28Q-34 -34 -10 -28L-9 -19L-60 -19ZM-60 28Q-34 34 -10 28L-9 19L-60 19Z"
        fill={f('#4a5c2d')}
        {...duenn}
      />
      <path
        d={`${keil([-56, -28], [-16, -28], 2)}${keil([-56, 23], [-14, 23], 2)}`}
        fill={f('#869a55')}
      />
      <path d="M-60 -20L-6 -19L-6 19L-60 20Q-63 0 -60 -20Z" fill={f('#2b3132')} {...strich} />
      <path
        d="M-55 -13L-13 -13M-55 13L-13 13"
        stroke={f('#59646a')}
        strokeWidth={2.4}
        strokeDasharray="6 4"
      />
      {/* Haube: Mittelfalz, Licht, Flammen, Rost */}
      <path
        d="M-8 -17Q20 -20 56 -14Q63 -12 65 0Q63 12 56 14Q20 20 -8 17Z"
        fill={f('#586b36')}
        {...strich}
      />
      <path d="M-8 6Q24 8 64 4Q62 12 56 14Q20 20 -8 17Z" fill={f('#354322')} />
      <path d={keil([-4, -12], [40, -13], 3)} fill={f('#869a55')} />
      <path
        d="M64 -7Q60 -14 50 -14.6Q34 -16 22 -12L36 -9L24 -5L42 -3L28 1L42 4L25 7L36 10L22 13Q38 16 54 14Q62 11 64 6Z"
        fill={f('#d8431f')}
        {...duenn}
        strokeWidth={2.2}
      />
      <path
        d="M64 -5Q58 -11 48 -10L38 -9L46 -5L36 -3L48 0L37 4L47 6L40 10Q54 11 63 5Z"
        fill={f('#f2932e')}
      />
      <path d="M64 -3Q58 -6 52 -5L56 -1L50 2L57 5Q62 4 64 3Z" fill={f('#ffd25a')} />
      <path d="M-6 0L20 0" stroke={f('#222e1a')} strokeWidth={3} />
      <path d="M2 11l5 -3l6 2l-2 4l-7 0z" fill={f('#a1562a')} />
      {/* Auspuff mit Flamme, Hörner, Kühler */}
      <circle cx={13} cy={-9} r={6.4} fill={f('#737d7d')} {...duenn} />
      <path
        d="M8 -9Q2 -16 -6 -11Q-3 -9 -8 -6Q0 -6 2 -3Q9 -3 13 -5Q17 -10 12 -13Q9 -12 8 -9Z"
        fill="#d8431f"
        {...duenn}
        strokeWidth={2}
      />
      <path d="M8 -8Q3 -12 -1 -9Q3 -6 9 -6Z" fill="#ffd25a" />
      <path d="M63 -10L70 -9L70 9L63 10Z" fill={f('#3b4344')} {...duenn} />
      <path
        d="M62 -8Q64 -24 82 -27Q74 -19 72 -8ZM62 8Q64 24 82 27Q74 19 72 8Z"
        fill={f('#d8c79c')}
        {...duenn}
      />
      {/* Überrollbügel, Lenkrad, der Bauer mit Schultern, Armen und grüner Kappe */}
      <path
        d="M-15 0Q-15 -9 -10 -9Q-5 -8 -5 0Q-5 8 -10 9Q-15 9 -15 0Z"
        fill="none"
        {...duenn}
        strokeWidth={5}
      />
      <path
        d="M-44 -15Q-34 -19 -28 -14L-11 -8L-13 -3L-30 -6ZM-44 15Q-34 19 -28 14L-11 8L-13 3L-30 6Z"
        fill={f('#b23a2c')}
        {...duenn}
      />
      <circle cx={-11} cy={-6} r={3.6} fill={f('#e0a184')} {...duenn} strokeWidth={2} />
      <circle cx={-11} cy={6} r={3.6} fill={f('#e0a184')} {...duenn} strokeWidth={2} />
      <path
        d="M-50 -10Q-50 -17 -40 -17Q-30 -15 -30 0Q-30 15 -40 17Q-50 17 -50 10Q-53 0 -50 -10Z"
        fill={f('#3f6b8c')}
        {...duenn}
      />
      <path d="M-34 -8Q-22 -10 -19 0Q-22 10 -34 8Z" fill={f('#2f6b34')} {...duenn} />
      <circle cx={-37} cy={0} r={10.5} fill={f('#3f8a45')} {...duenn} />
      <path d="M-45 -5Q-38 -11 -31 -6Q-38 -7 -43 -1Z" fill={f('#7ab565')} />
      <circle cx={-37} cy={0} r={2} fill={L} />
      <path d="M-57 -18Q-59 0 -57 18" fill="none" {...strich} strokeWidth={9} />
      <path d="M-57 -18Q-59 0 -57 18" fill="none" stroke={f('#a9b4b1')} strokeWidth={4} />
    </g>
  );
};

/** Flach gewalzte Halme entlang des Kreises, r0 bis r1 um 960/540, bis zum Anteil u der Runde */
const Gewalzt = ({ r0, r1, zahl, u = 1, farbe, name }) => {
  const bahnen = [[], [], []];
  for (let i = 0; i < zahl; i++) {
    const v = z(`${name}w${i}`) * u;
    const w = v * Math.PI * 2 - Math.PI / 2;
    const r = r0 + (r1 - r0) * z(`${name}r${i}`);
    const lang = (0.05 + 0.09 * z(`${name}l${i}`)) * (300 / r);
    if (v * Math.PI * 2 + lang > u * Math.PI * 2 && u < 1) continue;
    const p = (q, k) => [960 + Math.cos(w + q) * (r + k), 540 + Math.sin(w + q) * (r + k)];
    const aus = (z(`${name}a${i}`) - 0.5) * 12;
    bahnen[i % 3].push(keil(p(0, 0), p(lang, aus), 2.6, -lang / 8));
  }
  return [farbe.tief, farbe.hell, farbe.grund].map((f, i) => (
    <path key={i} d={bahnen[i].join('')} fill={f} />
  ));
};
/** Zerfranster Rand stehender Halme rund um den Kreis */
const Halmrand = ({ r, farbe, nach = 1, von = 0, bis = 1 }) => (
  <path
    d={Array.from({ length: Math.round(r * 0.95) }, (_, i) => {
      const v = i / Math.round(r * 0.95);
      if (v < von || v > bis) return '';
      const w = v * Math.PI * 2 - Math.PI / 2;
      const l = (9 + 13 * z(`rand${r}${i}`)) * nach;
      const schief = (z(`schief${r}${i}`) - 0.3) * 0.05;
      return keil(
        [960 + Math.cos(w) * (r + 5 * nach), 540 + Math.sin(w) * (r + 5 * nach)],
        [960 + Math.cos(w + schief) * (r - l), 540 + Math.sin(w + schief) * (r - l)],
        2.7,
      );
    }).join('')}
    fill={farbe}
  />
);
const FELD =
  'M250 -30L1960 -30L1960 780Q1780 800 1690 870Q1590 950 1560 1110L330 1110Q250 900 190 700Q240 380 250 -30Z';

/** Feld von oben: kreis 0 bis 1 ist der Anteil der gefahrenen Runde. buehne steht in der Mitte 960/540. */
export const FeldOben = ({
  zeit = 'tag',
  kreis = 1,
  buehne = true,
  dach = 1,
  zweiter,
  children,
}) => {
  const f = KORN[zeit];
  const nacht = zeit === 'nacht';
  const g = (farbe) => (nacht ? ton(farbe, '#0b1a1c', 0.5) : farbe);
  const voll = kreis >= 1;
  const gras = nacht ? '#16291f' : '#4d5630';
  const bogen = (r, u) => {
    const w = u * Math.PI * 2 - Math.PI / 2;
    return u >= 1
      ? `M960 ${540 - r}A${r} ${r} 0 1 1 959 ${540 - r}`
      : `M960 ${540 - r}A${r} ${r} 0 ${u > 0.5 ? 1 : 0} 1 ${960 + r * Math.cos(w)} ${540 + r * Math.sin(w)}`;
  };
  const weg = 'M-30 880Q120 810 172 700T226 -40';
  const reihen = [[], [], []];
  for (let i = 0; i < 1500; i++) {
    const x = 236 + z(`ox${i}`) * 1700;
    const y = z(`oy${i}`) * 1100 - 20;
    if (y > 740 && x > 1500 && x - 1500 > (1110 - y) * 0.45) continue;
    if (x < 330 && y > 560) continue;
    const l = 13 + 25 * z(`ol${i}`);
    // Drillreihen laufen leicht schräg, die Ähren liegen im Wind
    reihen[i % 3].push(keil([x, y], [x + l * 0.34 + 3, y + l], 2.4, 0.08));
  }
  return (
    <>
      <Flaeche>
        <rect x={-20} y={-20} width={1960} height={1120} fill={gras} />
        <Rau kasten={[-40, -40, 2000, 1160]} fein={6}>
          {/* Wiese am Rand */}
          <path
            d={Array.from({ length: 150 }, (_, i) => {
              const links = i % 2;
              const x = links ? z(`wx${i}`) * 260 : 1560 + z(`wx${i}`) * 380;
              const y = links ? z(`wy${i}`) * 1100 : 800 + z(`wy${i}`) * 300;
              return keil([x, y], [x + 5, y - 10 - 8 * z(`wl${i}`)], 2.4, 0.1);
            }).join('')}
            fill={nacht ? '#28402d' : '#6f7a43'}
          />
          <path d={FELD} fill={f.tief} transform="translate(5 9)" />
          <path d={FELD} fill={f.grund} {...strich} />
          {/* Drillreihen, Fahrgassen */}
          {reihen.map((d, i) => (
            <path
              key={i}
              d={d.join('')}
              fill={[f.hell, ton(f.grund, f.tief, 0.55), ton(f.grund, f.hell, 0.55)][i]}
            />
          ))}
          <path
            d="M392 -30Q400 500 470 1110M418 -30Q426 500 496 1110M1700 -30Q1712 400 1716 850M1726 -30Q1738 400 1742 825"
            fill="none"
            stroke={ton(f.tief, f.erde, 0.4)}
            strokeWidth={6}
            strokeDasharray="40 5 23 7"
          />
          <path
            d={Array.from({ length: 210 }, (_, i) => {
              const y = i * 5.4 - 20;
              const x = y < 690 ? 250 - 60 * (y / 690) ** 2 : 190 + (y - 700) * 0.34;
              return keil([x + 8, y], [x - 7 - 11 * z(`fr${i}`), y + 5 * z(`fs${i}`)], 3);
            }).join('')}
            fill={f.hell}
          />
          {/* Feldweg mit Fahrspuren und Grasstreifen */}
          <path d={weg} fill="none" stroke={L} strokeWidth={60} />
          <path d={weg} fill="none" stroke={g('#8b7448')} strokeWidth={51} />
          <path d={weg} fill="none" stroke={g('#6b5733')} strokeWidth={35} />
          <path d={weg} fill="none" stroke={g('#a48b58')} strokeWidth={15} />
          <path
            d={weg}
            fill="none"
            stroke={g('#5f6e38')}
            strokeWidth={11}
            strokeDasharray="28 6 13 9 40 5"
          />
          <path
            d={weg}
            fill="none"
            stroke={g('#7f8c4a')}
            strokeWidth={4}
            strokeDasharray="9 21 5 30"
          />
          {[
            [34, 640],
            [70, 330],
            [92, 60],
            [120, 1010],
            [40, 1040],
          ].map(([a, b], i) => (
            <Krone key={i} x={a} y={b} r={i % 2 ? 40 : 54} name={`weg${i}`} f={g} />
          ))}
          {/* der Kreis: gewalztes Korn, Schatten des stehenden Rands, Reifenspuren */}
          {voll ? (
            <>
              <circle cx={960} cy={540} r={354} fill={f.platt} stroke={L} strokeWidth={5} />
              <path d="M626 420A354 354 0 0 1 1200 279A372 372 0 0 0 626 420Z" fill={f.tief} />
              {[322, 262, 202].map((r) => (
                <circle
                  key={r}
                  cx={960}
                  cy={540}
                  r={r}
                  fill="none"
                  stroke={ton(f.platt, f.hell, 0.45)}
                  strokeWidth={26}
                />
              ))}
              <Gewalzt r0={150} r1={344} zahl={900} farbe={f} name="g" />
              {[292, 232, 172].map((r) => (
                <g key={r} fill="none">
                  <circle cx={960} cy={540} r={r} stroke={f.tief} strokeWidth={13} />
                  <circle
                    cx={960}
                    cy={540}
                    r={r}
                    stroke={f.erde}
                    strokeWidth={10}
                    strokeDasharray="6 7"
                  />
                </g>
              ))}
              <Halmrand r={352} farbe={f.hell} />
              <circle cx={960} cy={540} r={146} fill={gras} stroke={L} strokeWidth={4} />
              <path
                d="M834 500A134 134 0 0 1 1040 432A146 146 0 0 0 834 500Z"
                fill={ton(gras, L, 0.45)}
              />
              <Halmrand r={143} farbe={f.hell} nach={-0.8} />
              <path
                d={Array.from({ length: 70 }, (_, i) => {
                  const w = z(`iw${i}`) * 6.28;
                  const r = 118 * Math.sqrt(z(`ir${i}`));
                  const [x, y] = [960 + Math.cos(w) * r, 540 + Math.sin(w) * r];
                  return keil([x, y], [x + 4, y - 12], 2.3, 0.1);
                }).join('')}
                fill={nacht ? '#28402d' : '#6f7a43'}
              />
            </>
          ) : kreis === null ? null : (
            <>
              <path d={bogen(310, kreis)} fill="none" stroke={L} strokeWidth={96} />
              <path d={bogen(310, kreis)} fill="none" stroke={f.platt} strokeWidth={88} />
              <Gewalzt r0={270} r1={350} zahl={620} u={kreis} farbe={f} name="g" />
              {/* zwei Räder außen, innen nur die Furche der Achse */}
              {[344, 338].map((r, i) => (
                <path
                  key={r}
                  d={bogen(r, kreis)}
                  fill="none"
                  stroke={i ? f.erde : f.tief}
                  strokeWidth={i ? 11 : 17}
                  strokeDasharray={i ? '7 7' : undefined}
                />
              ))}
              <path d={bogen(262, kreis)} fill="none" stroke={L} strokeWidth={17} />
              <path
                d={bogen(262, kreis)}
                fill="none"
                stroke={ton(f.erde, L, 0.3)}
                strokeWidth={11}
              />
              <path
                d={bogen(270, kreis)}
                fill="none"
                stroke={ton(f.erde, '#a48b58', 0.4)}
                strokeWidth={5}
                strokeDasharray="19 6 9 8"
              />
              <Halmrand r={356} farbe={f.hell} bis={kreis} />
            </>
          )}
          {zweiter}
        </Rau>
        {buehne && dach > 0 && (
          <g transform={`translate(960 540) translate(0 84) scale(1 ${dach}) translate(0 -84)`}>
            <BuehneOben zeit={zeit} />
          </g>
        )}
        <DorfOben x={1560} y={900} zeit={zeit} mass={0.92} />
      </Flaeche>
      {children}
    </>
  );
};
/** Der nächste Kreis, Mitte x/y; u: gefahrener Anteil */
export const KleinerKreis = ({ x = 1500, y = 250, r = 150, zeit = 'tag' }) => {
  const f = KORN[zeit];
  const k = r / 310;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(-960 -540)`}>
      <circle cx={960} cy={540} r={310} fill="none" stroke={L} strokeWidth={132} />
      <circle cx={960} cy={540} r={310} fill="none" stroke={f.platt} strokeWidth={120} />
      <Gewalzt r0={258} r1={362} zahl={420} farbe={f} name="k" />
      {[352, 268].map((q) => (
        <g key={q} fill="none">
          <circle cx={960} cy={540} r={q} stroke={f.tief} strokeWidth={26} />
          <circle
            cx={960}
            cy={540}
            r={q}
            stroke={f.erde}
            strokeWidth={19}
            strokeDasharray="13 13"
          />
        </g>
      ))}
      <Halmrand r={370} farbe={f.hell} nach={1.5} />
    </g>
  );
};

/* ---------- Hügel und Bühnenrückwand ---------- */

/** Kuppe über dem Konzert: Kante links oben, der Hang fällt nach rechts zur Bühne hin ab */
export const Huegel = ({ children }) => (
  <Wiesenblick>
    {/* Das Kornfeld im Tal, die Bühne steht im Kreis */}
    <Flaeche>
      <path d="M560 742Q1000 700 1400 706T1940 728V1100H560Z" fill={KORN.tag.tief} {...strich} />
      <Halme von={600} bis={1940} y={764} hoehe={44} dichte={9} farbe={KORN.tag} name="tal" />
      <path d="M620 850Q900 766 1400 764T1940 800V1100H620Z" fill={KORN.tag.platt} {...strich} />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${860 - i * 60} ${850 + i * 46}Q1400 ${900 + i * 56} 1940 ${846 + i * 50}`}
          fill="none"
          stroke={i % 2 ? KORN.tag.tief : KORN.tag.grund}
          strokeWidth={5 + i}
        />
      ))}
    </Flaeche>
    <KonzertFern x={1400} y={800} mass={0.52} />
    <Flaeche>
      <Rau kasten={[-40, 300, 2000, 820]}>
        <path
          d="M-20 520Q260 470 520 500Q700 530 820 700T1180 940T1940 1010V1100H-20Z"
          fill="#3d4326"
          {...strich}
        />
        <path d="M-20 700Q260 640 500 680T900 960T1180 1100H-20Z" fill="#2f351f" />
        {Array.from({ length: 60 }, (_, i) => {
          const x = z(`hx${i}`) * 780;
          const y = 540 + z(`hy${i}`) * 500 + (x > 520 ? (x - 520) * 0.9 : 0);
          return (
            <path
              key={i}
              d={`M${x} ${y}q14 -5 34 2`}
              fill="none"
              stroke={i % 3 ? '#5d6434' : '#191f14'}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
      </Rau>
    </Flaeche>
    {children}
  </Wiesenblick>
);

/** Rückseite der Bühne: Plane, Gerüst, Kabel. Standlinie etwa 900 */
export const BuehneHinten = ({ x = 1450, y = 900, mass = 1 }) => (
  <Ort x={x} y={y} mass={mass}>
    <Flaeche>
      <Rau kasten={[-560, -720, 1120, 760]}>
        <path d="M-520 -470Q0 -720 520 -470L500 -430L-500 -430Z" fill="#1f3a2c" {...strich} />
        <path d="M-480 -440L480 -440L480 -90L-480 -90Z" fill="#2a3138" {...strich} />
        {[-400, -290, -170, -60, 60, 180, 290, 400].map((a, i) => (
          <path
            key={a}
            d={`M${a} -436Q${a + (i % 2 ? 14 : -14)} -260 ${a} -94`}
            fill="none"
            {...duenn}
            stroke="#14191d"
            strokeWidth={9}
          />
        ))}
        <path d="M-500 -100L500 -100L500 -52L-500 -52Z" fill="#6b4a2c" {...strich} />
        <path d="M-500 -52L500 -52L490 0L-490 0Z" fill="#14181a" {...strich} />
        {[-490, -245, 0, 245, 490].map((a) => (
          <g key={a}>
            <path d={`M${a} 4V-452`} {...strich} strokeWidth={19} />
            <path d={`M${a} 4V-452`} stroke="#8d9698" strokeWidth={9} />
          </g>
        ))}
        {[-490, 245].map((a) => (
          <g key={a}>
            <path
              d={`M${a} -100L${a + 245} -440M${a + 245} -100L${a} -440`}
              {...strich}
              strokeWidth={14}
            />
            <path
              d={`M${a} -100L${a + 245} -440M${a + 245} -100L${a} -440`}
              stroke="#6f7a7d"
              strokeWidth={6}
            />
          </g>
        ))}
        <path d="M-120 -4Q-60 -40 20 -14T190 -6" fill="none" {...strich} strokeWidth={9} />
      </Rau>
    </Flaeche>
  </Ort>
);

/** Fahrspur, die sich ins Korn hineindreht: punkte ist die bisher gefahrene Strecke [[x, y], …] */
export const Schneise = ({ punkte, zeit = 'nacht' }) => {
  const f = KORN[zeit];
  if (punkte.length < 2) return null;
  const d = `M${punkte.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;
  const neben = (weit) =>
    `M${punkte
      .map(([x, y], i) => {
        const [[ax, ay], [bx, by]] = [
          punkte[Math.max(0, i - 1)],
          punkte[Math.min(punkte.length - 1, i + 1)],
        ];
        const l = Math.hypot(bx - ax, by - ay) || 1;
        return `${(x - ((by - ay) / l) * weit).toFixed(1)} ${(y + ((bx - ax) / l) * weit).toFixed(1)}`;
      })
      .join('L')}`;
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={L} strokeWidth={104} />
      <path d={d} stroke={f.hell} strokeWidth={97} strokeDasharray="4 11" strokeLinecap="butt" />
      <path d={d} stroke={f.platt} strokeWidth={84} />
      <path d={neben(17)} stroke={f.hell} strokeWidth={3.4} strokeDasharray="24 17 9 13" />
      <path d={neben(-9)} stroke={f.tief} strokeWidth={3.4} strokeDasharray="15 21 30 11" />
      {[-31, 31].map((w) => (
        <g key={w} strokeLinecap="butt">
          <path d={neben(w)} stroke={f.tief} strokeWidth={15} />
          <path d={neben(w)} stroke={f.erde} strokeWidth={10} strokeDasharray="6 7" />
        </g>
      ))}
    </g>
  );
};
