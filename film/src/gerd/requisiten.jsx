import { useEffect, useState } from 'react';
import { cancelRender, continueRender, delayRender, random, staticFile } from 'remotion';
import { Element } from '../Element.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { EINHEITEN } from '../Figur.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { useLage } from '../weltstadt/lage.jsx';

/* Requisiten der Geschichte „Gerd“, gezeichnet um ihren Standpunkt oder ihre Mitte */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };
const fein = (b) => ({ ...strich, strokeWidth: b });

const TEPPICH = { rot: '#74233a', tief: '#4b1527', gold: '#b98c2a' };
const ROHR = { hell: '#b9b4a2', tief: '#7f7b6d' };

/** Gezackter Saum von a nach b, Fransen nach unten */
const saum = ([ax, ay], [bx, by], zacken, tief) =>
  Array.from({ length: zacken }, (_, i) => {
    const an = (u) => [ax + (bx - ax) * u, ay + (by - ay) * u];
    const [mx, my] = an((i + 0.5) / zacken);
    const [ex, ey] = an((i + 1) / zacken);
    return `L${mx.toFixed(1)} ${(my + tief * (i % 3 === 1 ? 1.3 : 1)).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }).join('');

/** Muster des Kinoteppichs: goldene Sterne und Punkte, in Einheiten der Fläche */
const Muster = ({ orte, g }) =>
  orte.map(([x, y], i) => (
    <path
      key={i}
      d={`M${x} ${y - 6 * g}L${x + 1.8 * g} ${y - 1.8 * g}L${x + 6 * g} ${y}L${x + 1.8 * g} ${y + 1.8 * g}L${x} ${y + 6 * g}L${x - 1.8 * g} ${y + 1.8 * g}L${x - 6 * g} ${y}L${x - 1.8 * g} ${y - 1.8 * g}Z`}
      fill={TEPPICH.gold}
    />
  ));

/** Geriffelter Schlauch entlang d */
export const Schlauch = ({ d, b = 15 }) => (
  <g fill="none" strokeLinecap="butt" strokeLinejoin="round">
    <path d={d} stroke={L} strokeWidth={b * 1.32} strokeLinecap="round" />
    <path d={d} stroke="#6f7a80" strokeWidth={b} strokeLinecap="round" />
    <path d={d} stroke="#3d464c" strokeWidth={b} strokeDasharray={`${b * 0.16} ${b * 0.3}`} />
  </g>
);
/** Verlauf zwischen zwei gleich aufgebauten Pfaden, u von 0 (erster) bis 1 (zweiter) */
const zwischen = (a, b, u) => {
  const ziel = b.match(/-?[\d.]+/g).map(Number);
  let i = 0;
  return a.replace(/-?[\d.]+/g, (v) => (Number(v) + (ziel[i++] - v) * u).toFixed(1));
};
/** Bodendüse am Ende des Schlauchs */
const Duese = ({ x, y, dreh = 0, g = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${g})`}>
    <path d="M-5 -12L6 -12L9 2L-8 2Z" fill="#23292e" {...fein(2.2)} />
    <path d="M-23 2L24 1L27 11L-25 12Z" fill="#8e2f2a" {...fein(2.2)} />
    <path d="M-25 12H27" stroke="#c9b98a" strokeWidth={2.4} strokeDasharray="2 1.6" />
  </g>
);
/** Der Rüssel, abgefallen, Mitte des Rings am Boden */
export const Schlauchhaufen = (ort) => (
  <Teil {...ort}>
    <Schlauch d="M-62 4C-40 -10 -8 -14 16 -6C44 4 20 20 -6 12C-30 2 10 -18 48 -8" />
    <Duese x={-72} y={-4} dreh={80} />
    <path d="M42 -17L58 -14L56 2L40 -1Z" fill="#aab0b2" {...fein(2.2)} />
  </Teil>
);

/** Kurze, unregelmäßige Striche: So wird aus Teppich Fell */
const Zotteln = () => (
  <path
    d={Array.from({ length: 46 }, (_, i) => {
      const [u, v] = [random(`zottel-x${i}`), random(`zottel-y${i}`)];
      const x = -56 + u * 180;
      const oben = -178 + Math.abs(x) * 0.34;
      const y = oben + v * (-78 - oben);
      return `M${x.toFixed(1)} ${y.toFixed(1)}l${(-2 - 3 * v).toFixed(1)} ${(6 + 7 * u).toFixed(1)}`;
    }).join('')}
    fill="none"
    stroke={TEPPICH.tief}
    strokeWidth={2.4}
    strokeLinecap="round"
  />
);

/* Verwirrte Kuh: pralle Augen, die in zwei Richtungen schauen; das hintere steht über die Stirn hinaus */
const Glubschaugen = () => (
  <g>
    {[
      [-119, -153, 0.8, -4.5, -4],
      [-99, -147, 1, 4.5, 4.5],
    ].map(([x, y, k, px, py]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
        <path
          d="M-14 1C-15 -10 -8 -17 1 -17C10 -16 15 -9 14 2C13 12 7 17 -1 17C-9 16 -14 10 -14 1Z"
          fill="#efe6cf"
          {...fein(2.4)}
        />
        <path d="M-12 7Q-3 14 12 6C9 13 5 16 -1 16C-7 15 -10 12 -12 7Z" fill="#cbbf9f" />
        <path
          d={`M${px - 4.6} ${py}C${px - 4.6} ${py - 6} ${px + 4.8} ${py - 6} ${px + 4.6} ${py + 0.4}C${px + 4.4} ${py + 6} ${px - 4.4} ${py + 5.6} ${px - 4.6} ${py}Z`}
          fill={L}
        />
        <circle cx={px - 1.4} cy={py - 1.8} r={1.3} fill="#efe6cf" />
        <path
          d="M-13 13Q-4 23 11 15M-7 -8L-10 -5M6 -11L9 -8"
          fill="none"
          stroke={L}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>
    ))}
  </g>
);

/**
 * Gerd: Kuh, Kinoteppich, Staubsaugerschlauch, zwei Abflussrohre. Maße der Kuh, Standpunkt zwischen den Beinen, Blick nach links.
 * ruessel: haengt, hoch, ab oder eine Zahl von 0 (hängt) bis 1 (hoch). bau: 0 nur Kuh, 1 Teppich auf dem Rücken, 2 fertig. nach: Blickrichtung.
 */
export const Gerd = ({ x, y, mass = 2, ruessel = 'haengt', bau = 2, nach = 'links' }) => {
  const { film, t } = useLage();
  const gehoben =
    (ruessel === 'hoch' ? 1 : Number(ruessel) || 0) + (film ? 0.05 * Math.sin(t * 1.9) : 0);
  return (
    <Ort x={x} y={y}>
      <div
        style={{
          position: 'absolute',
          transform: `scale(${nach === 'links' ? mass : -mass}, ${mass})`,
        }}
      >
        <Flaeche>
          <path d="M-120 2Q0 -9 128 1Q60 12 -40 11Z" fill="#07100c" />
        </Flaeche>
        <Element name="kuh-fein" x={0} y={0} />
        <Flaeche>
          {bau > 0 && (
            <g>
              <path
                d={`M-72 -122C-70 -160 -52 -196 -20 -198C10 -199 26 -178 58 -168C96 -160 134 -146 137 -112L133 -66${saum([133, -66], [-60, -66], 17, 13)}Q-74 -92 -72 -122Z`}
                fill={TEPPICH.rot}
                {...fein(2.6)}
              />
              <path
                d={`M137 -112L133 -66${saum([133, -66], [40, -66], 8, 13)}Q104 -84 118 -138Q134 -130 137 -112Z`}
                fill={TEPPICH.tief}
              />
              <Muster
                g={1}
                orte={[
                  [-44, -160],
                  [-14, -180],
                  [-46, -112],
                  [-16, -138],
                  [16, -160],
                  [12, -112],
                  [44, -140],
                  [76, -152],
                  [70, -108],
                  [100, -128],
                  [-18, -86],
                  [42, -84],
                  [98, -88],
                ]}
              />
              <Zotteln />
              <g transform="translate(14 -136) rotate(8)">
                <path d="M-10 -8L10 -9L11 8L-9 9Z" fill="#d8c79a" {...fein(1.8)} />
                <text y={5} textAnchor="middle" fontFamily="Alata" fontSize={13} fill={L}>
                  7
                </text>
              </g>
            </g>
          )}
          {bau > 1 && (
            <>
              {/* Stirnlocke und Ohr aus Teppich */}
              <path
                d={`M-122 -160C-132 -206 -112 -242 -82 -241C-50 -240 -36 -206 -44 -166${saum([-44, -166], [-122, -160], 7, 9)}Z`}
                fill={TEPPICH.rot}
                {...fein(2.6)}
              />
              <path
                d="M-60 -178Q-40 -186 -30 -164Q-24 -138 -38 -116Q-50 -122 -58 -142Q-64 -162 -60 -178Z"
                fill={TEPPICH.tief}
                {...fein(2.4)}
              />
              <Muster
                g={1}
                orte={[
                  [-98, -206],
                  [-72, -218],
                  [-78, -184],
                ]}
              />
              <Glubschaugen />
              {/* Stoßzähne: Abflussrohre mit Muffe */}
              {[
                ['M-112 -104C-118 -62 -160 -56 -176 -92', 9],
                ['M-122 -102C-132 -52 -180 -52 -196 -98', 11],
              ].map(([d, b], i) => (
                <g key={i} fill="none" strokeLinecap="round">
                  <path d={d} stroke={L} strokeWidth={b + 5} />
                  <path d={d} stroke={i ? ROHR.hell : ROHR.tief} strokeWidth={b} />
                  <path
                    d={d}
                    stroke={ROHR.tief}
                    strokeWidth={b + 3}
                    strokeDasharray="7 200"
                    strokeDashoffset={-38}
                    strokeLinecap="butt"
                  />
                </g>
              ))}
              {ruessel !== 'ab' && (
                <>
                  <Schlauch
                    d={zwischen(
                      'M-139 -101C-164 -88 -160 -50 -160 -32C-160 -10 -190 -4 -208 -20',
                      'M-139 -101C-176 -84 -206 -112 -198 -150C-192 -178 -212 -192 -232 -184',
                      gehoben,
                    )}
                  />
                  <Duese
                    x={-214 - 24 * gehoben}
                    y={-26 - 156 * gehoben}
                    dreh={130 - 30 * gehoben}
                  />
                </>
              )}
              <path d="M-150 -116L-127 -122L-120 -96L-143 -86Z" fill="#aab0b2" {...fein(2.2)} />
              <path
                d="M-146 -106L-124 -111M-144 -97L-122 -102"
                stroke="#6f7a80"
                strokeWidth={1.8}
              />
            </>
          )}
        </Flaeche>
      </div>
    </Ort>
  );
};

/* Gerds Familie: Element, Teppich und kleiner Rüssel in den Einheiten der Tiere */
const KIND = {
  hund: {
    name: 'dorfhund',
    decke: `M-62 -330C-50 -390 20 -400 90 -380C160 -372 200 -340 196 -300L186 -226${saum([186, -226], [-60, -226], 8, 34)}Q-76 -280 -62 -330Z`,
    sterne: [
      [-10, -330],
      [60, -350],
      [130, -320],
      [30, -270],
      [110, -262],
    ],
    g: 2.6,
    schlauch: ['M-250 -440C-310 -420 -290 -330 -296 -290C-300 -250 -340 -246 -366 -270', 34],
    band: 'M-262 -476L-222 -486L-210 -424L-250 -412Z',
  },
  katze: {
    name: 'dorfkatze',
    decke: `M-54 -178C-46 -218 10 -222 56 -212C100 -210 122 -186 118 -160L112 -110${saum([112, -110], [-52, -110], 7, 22)}Q-62 -146 -54 -178Z`,
    sterne: [
      [-20, -176],
      [30, -192],
      [76, -172],
      [10, -138],
      [66, -132],
    ],
    g: 1.8,
    schlauch: ['M-106 -210C-140 -190 -150 -150 -146 -120C-142 -90 -170 -84 -188 -100', 22],
    band: 'M-122 -226L-90 -228L-88 -196L-118 -192Z',
  },
  maeher: {
    name: 'aufsitzmaeher',
    // Der Mäher blickt nach rechts, daher gespiegelt eingesetzt
    spiegeln: true,
    decke: `M-62 -56C-62 -80 -40 -84 -24 -78C-6 -96 4 -128 34 -120C62 -112 66 -78 58 -52${saum([58, -52], [-62, -46], 9, 10)}Z`,
    sterne: [
      [-40, -66],
      [-12, -72],
      [20, -96],
      [40, -74],
    ],
    g: 0.8,
    schlauch: ['M-68 -40C-88 -38 -90 -20 -92 -14C-96 -2 -108 -4 -114 -12', 9],
    band: 'M-74 -48L-60 -50L-58 -34L-72 -32Z',
  },
};
export const Kind = ({ art, x, y, mass = 1 }) => {
  const k = KIND[art];
  const [d, b] = k.schlauch;
  return (
    <Ort x={x} y={y} mass={mass}>
      <Element name={k.name} x={0} y={0} spiegeln={k.spiegeln} />
      <Flaeche>
        <path d={k.decke} fill={TEPPICH.rot} {...fein(3 * k.g)} />
        <Muster g={k.g} orte={k.sterne} />
        <Schlauch d={d} b={b} />
        <path d={k.band} fill="#aab0b2" {...fein(2.4 * k.g)} />
      </Flaeche>
    </Ort>
  );
};

/** Der Bauplan auf Packpapier, 760 × 470, Mitte im Nullpunkt */
export const Bauplan = (ort) => (
  <Teil {...ort}>
    <path
      d="M-380 -226L372 -238L384 222L-120 236L-374 228Z"
      fill="#c9a878"
      {...strich}
      strokeWidth={6}
    />
    <path d="M-374 228L-300 230L-368 168Z" fill="#8d7148" {...strich} />
    <g transform="translate(-86 0) scale(0.8)">
      <g fill="none" stroke="#1d2b3a" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M-330 60L-330 -10Q-300 -36 -190 -26L-184 60M-300 60V26M-214 60V26M-330 -10L-352 -40L-346 -66L-324 -60L-312 -26" />
        <path d="M-150 -6H-110M-130 -26V14" />
        <path d="M-80 -56L10 -66L18 52L-72 60ZM-62 -30L-6 -36M-60 -4L0 -8M-58 26L4 20" />
        <path d="M44 -6H84M64 -26V14" />
        <path d="M116 40C126 -40 176 -50 178 0C180 40 216 30 214 -30M200 -30H230L238 -52H192Z" />
      </g>
      <g fontFamily="Alata" fill="#1d2b3a" textAnchor="middle">
        <text x={-256} y={112} fontSize={34}>
          Kuh
        </text>
        <text x={-30} y={112} fontSize={34}>
          Teppich
        </text>
        <text x={172} y={112} fontSize={34}>
          Schlauch
        </text>
        <text x={272} y={20} fontSize={64}>
          =
        </text>
      </g>
    </g>
    <g transform="translate(52 6) scale(0.86)">
      <path
        d="M214 58V10Q196 14 192 -14Q194 -58 232 -56Q250 -78 284 -62Q340 -56 346 -8L342 58H318L314 20H250L246 58ZM196 -10Q170 8 184 40Q176 58 160 46M206 12Q180 28 170 0"
        fill="none"
        stroke="#1d2b3a"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={218} cy={-20} r={5} fill="#1d2b3a" />
    </g>
    <g fontFamily="Alata" fill="#1d2b3a" textAnchor="middle">
      <text x={0} y={-140} fontSize={62}>
        Projekt Gerd
      </text>
      <text x={286} y={96} fontSize={32}>
        Gerd
      </text>
      <text x={0} y={186} fontSize={32}>
        fertig bis acht
      </text>
    </g>
    <path
      d="M-180 -118Q0 -106 184 -122"
      fill="none"
      stroke="#E42441"
      strokeWidth={8}
      strokeLinecap="round"
    />
  </Teil>
);

/** Derselbe Plan fürs Hochformat, 460 × 780: Kuh plus Teppich plus Schlauch untereinander */
export const BauplanHoch = (ort) => (
  <Teil {...ort}>
    <path
      d="M-230 -386L222 -392L234 372L-90 390L-224 380Z"
      fill="#c9a878"
      {...strich}
      strokeWidth={6}
    />
    <path d="M-224 380L-150 384L-218 318Z" fill="#8d7148" {...strich} />
    <g fill="none" stroke="#1d2b3a" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M-330 60L-330 -10Q-300 -36 -190 -26L-184 60M-300 60V26M-214 60V26M-330 -10L-352 -40L-346 -66L-324 -60L-312 -26"
        transform="translate(172 -206)"
      />
      <path d="M-114 -122H-74M-94 -142V-102" />
      <path
        d="M-80 -56L10 -66L18 52L-72 60ZM-62 -30L-6 -36M-60 -4L0 -8M-58 26L4 20"
        transform="translate(-62 -34)"
      />
      <path d="M-114 50H-74M-94 30V70" />
      <path
        d="M116 40C126 -40 176 -50 178 0C180 40 216 30 214 -30M200 -30H230L238 -52H192Z"
        transform="translate(-266 126)"
      />
      <path
        d="M214 58V10Q196 14 192 -14Q194 -58 232 -56Q250 -78 284 -62Q340 -56 346 -8L342 58H318L314 20H250L246 58ZM196 -10Q170 8 184 40Q176 58 160 46M206 12Q180 28 170 0"
        transform="translate(-216 262)"
      />
      <path d="M-128 252H-88M-128 270H-88" />
    </g>
    <circle cx={2} cy={242} r={5} fill="#1d2b3a" />
    <g fontFamily="Alata" fill="#1d2b3a" textAnchor="middle">
      <text x={0} y={-308} fontSize={62}>
        Projekt Gerd
      </text>
      {[
        ['Kuh', -194],
        ['Teppich', -22],
        ['Schlauch', 132],
      ].map(([text, y]) => (
        <text key={text} x={104} y={y} fontSize={40}>
          {text}
        </text>
      ))}
      <text x={172} y={268} fontSize={40}>
        Gerd
      </text>
      <text x={0} y={358} fontSize={32}>
        fertig bis acht
      </text>
    </g>
    <path
      d="M-180 -286Q0 -274 184 -290"
      fill="none"
      stroke="#E42441"
      strokeWidth={8}
      strokeLinecap="round"
    />
  </Teil>
);

/** Kabel am Boden oder in der Hand, frei geführt */
export const Kabel = ({ d }) => (
  <Flaeche>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={L} strokeWidth={13} />
      <path d={d} stroke="#E9B628" strokeWidth={7} />
    </g>
  </Flaeche>
);

/** Ein Fischstäbchen auf der Gabel, Griff nach unten; Nullpunkt im Griff. `gabel={false}`: nur das Stäbchen */
export const Fischstaebchen = ({ gabel = true, ...ort }) => (
  <Teil {...ort}>
    {gabel && (
      <path
        d="M-4 40L-3 -50L-16 -66L-15 -96L-9 -96L-8 -72L-3 -72V-98H3V-72L8 -72L9 -96H15L16 -66L3 -50L4 40Z"
        fill="#b8bfc0"
        {...fein(3)}
      />
    )}
    <path
      d="M-56 -132Q-60 -96 -52 -88L50 -92Q60 -104 54 -136Q0 -146 -56 -132Z"
      fill="#c97f2c"
      {...strich}
    />
    <path
      d="M-36 -120l10 4M-6 -124l12 3M26 -118l10 4M-22 -102l12 -2M12 -104l10 3M38 -104l6 -3"
      stroke="#f0c070"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </Teil>
);

/** Der Bass der Bassistin in fremden Händen, quer vor dem Bauch. x, y: Standpunkt der Person, hoehe: ihre Größe */
export function Beute({ x, y, hoehe }) {
  const [bass, setBass] = useState(null);
  const [warten] = useState(() => delayRender('Bass'));
  useEffect(() => {
    fetch(staticFile('figuren/rigs/bassistin_front.svg'))
      .then((a) => a.text())
      .then((text) => {
        const svg = new DOMParser().parseFromString(text, 'image/svg+xml');
        const lage = svg.querySelector('[data-name="bass"] [data-lage]');
        // Ihre Finger bleiben bei ihr
        for (const f of lage.querySelectorAll('[data-griffstelle], [data-finger]')) f.remove();
        setBass(lage.innerHTML);
      })
      .catch(cancelRender);
  }, []);
  useEffect(() => {
    if (bass) continueRender(warten);
  }, [bass, warten]);
  return (
    <Flaeche>
      <g
        transform={`translate(${x} ${y}) scale(${hoehe / EINHEITEN}) translate(-22 -498) rotate(-9)`}
        dangerouslySetInnerHTML={{ __html: bass ?? '' }}
      />
    </Flaeche>
  );
}

/** Sprudelflasche aus grünem Glas, halb voll, um die Stelle gezeichnet, an der die Hand sie am Hals hält */
export const Sprudel = (ort) => (
  <Teil {...ort}>
    <path
      d="M-9 -34C-8 -14 -11 4 -20 20C-29 36 -30 48 -29 62L-27 128C-26 137 -18 139 1 139C19 139 27 137 28 127L30 60C30 46 28 34 20 19C12 4 9 -14 10 -34Z"
      fill="#2f6b52"
      {...strich}
    />
    <path
      d="M-26 44C-14 50 12 40 27 45L28 60L26 127C25 134 18 136 1 136C-17 136 -24 135 -25 127L-27 62Z"
      fill="#4d9a7c"
    />
    <path d="M14 48L28 45L28 60L26 127C25 134 20 136 10 136Z" fill="#3a7d63" />
    <path
      d="M-28 66C-10 71 12 70 29 65L28 108C12 113 -10 113 -27 109Z"
      fill="#e6dcc0"
      {...fein(3)}
    />
    <path d="M-19 95L-6 78L-1 83L4 77L19 94Q0 99 -19 95Z" fill="#5a3b8c" {...fein(2.5)} />
    <path d="M-20 102Q-10 98 0 102T20 101" fill="none" stroke="#2f6b52" strokeWidth={3} />
    <path
      d="M-14 56a3 3 0 1 0 .1 0M-3 51a2.4 2.4 0 1 0 .1 0M8 57a2.8 2.8 0 1 0 .1 0M-10 122a2.6 2.6 0 1 0 .1 0M4 119a3 3 0 1 0 .1 0"
      fill="#d6efe2"
    />
    <path
      d="M-20 36Q-16 28 -11 22"
      fill="none"
      stroke="#a8d8c2"
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path d="M-12 -52L13 -53L13 -32Q0 -29 -12 -32Z" fill="#c9cfcd" {...fein(3)} />
    <path d="M-6 -50L-6 -34M1 -51L1 -33M7 -51L7 -34" stroke="#87908e" strokeWidth={2} />
  </Teil>
);

/** Zähe Spritzer, die beim Auswürgen mitfliegen, um die Mitte verteilt */
export const Schleim = (ort) => (
  <Teil {...ort}>
    <path
      d="M-120 38C-132 20 -122 2 -102 -8C-92 10 -90 32 -102 44C-110 50 -116 46 -120 38ZM96 6C84 -12 92 -36 110 -46C122 -28 126 -4 114 8C108 14 101 13 96 6ZM-30 -40C-38 -54 -30 -68 -18 -76C-10 -62 -10 -46 -18 -38C-23 -34 -28 -36 -30 -40Z"
      fill="#E9B628"
      {...strich}
    />
    <path
      d="M-112 32C-116 22 -112 14 -106 8M103 0C99 -12 102 -22 108 -30M-24 -46C-27 -54 -24 -60 -20 -65"
      fill="none"
      stroke="#F6CF73"
      strokeWidth={5}
      strokeLinecap="round"
    />
  </Teil>
);
