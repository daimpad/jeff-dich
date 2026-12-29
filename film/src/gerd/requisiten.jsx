import { useEffect, useState } from 'react';
import { cancelRender, continueRender, delayRender, random, staticFile } from 'remotion';
import { Element } from '../Element.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { EINHEITEN } from '../Figur.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';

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

/**
 * Gerd: Kuh, Kinoteppich, Staubsaugerschlauch, zwei Abflussrohre. Maße der Kuh, Standpunkt zwischen den Beinen, Blick nach links.
 * ruessel: haengt, hoch oder ab. bau: 0 nur Kuh, 1 Teppich auf dem Rücken, 2 fertig. nach: Blickrichtung.
 */
export const Gerd = ({ x, y, mass = 2, ruessel = 'haengt', bau = 2, nach = 'links' }) => (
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
                  d={
                    ruessel === 'hoch'
                      ? 'M-139 -101C-176 -84 -206 -112 -198 -150C-192 -178 -212 -192 -232 -184'
                      : 'M-139 -101C-164 -88 -160 -50 -160 -32C-160 -10 -190 -4 -208 -20'
                  }
                />
                <Duese
                  {...(ruessel === 'hoch'
                    ? { x: -238, y: -182, dreh: 100 }
                    : { x: -214, y: -26, dreh: 130 })}
                />
              </>
            )}
            <path d="M-150 -116L-127 -122L-120 -96L-143 -86Z" fill="#aab0b2" {...fein(2.2)} />
            <path d="M-146 -106L-124 -111M-144 -97L-122 -102" stroke="#6f7a80" strokeWidth={1.8} />
          </>
        )}
      </Flaeche>
    </div>
  </Ort>
);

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

/** Felsen mit altem Bild: Vulkan und Mammut nebeneinander. Standpunkt unten Mitte, 760 breit */
export const Felsbild = (ort) => (
  <Teil {...ort}>
    <path
      d="M-380 10L-352 -190L-300 -330L-190 -430L-20 -468L150 -446L290 -372L352 -230L388 12Q0 34 -380 10Z"
      fill="#4a5250"
      {...strich}
      strokeWidth={6}
    />
    <path d="M150 -446L290 -372L352 -230L388 12L300 16L282 -200L230 -330Z" fill="#363d3d" />
    <path
      d="M-290 -90L-238 -128M-330 -40L-262 -30M190 -60L262 -92M-120 -420L-60 -436"
      fill="none"
      {...strich}
    />
    {/* Moos, frisch zur Seite gewischt */}
    <path
      d="M-352 -190L-300 -330L-190 -430L-20 -468L150 -446L236 -400L196 -384L170 -412L120 -396L60 -420L0 -404L-70 -420L-120 -388L-180 -376L-210 -322L-262 -290L-280 -222L-318 -204Z"
      fill="#3b6a3c"
      {...strich}
    />
    <g fill="none" stroke="#c2683a" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-268 -84L-196 -196L-164 -280L-112 -282L-82 -200L-18 -86" />
      <path d="M-138 -300C-160 -330 -120 -340 -134 -366" strokeWidth={10} />
    </g>
    <path
      d="M44 -96L50 -180Q42 -236 86 -262Q112 -290 144 -262Q196 -256 226 -216L236 -96L210 -96L204 -146L112 -142L106 -96L80 -96L74 -146Q46 -144 36 -170Q22 -140 30 -110Q14 -100 10 -124Q8 -190 48 -214Q58 -258 100 -262L96 -96Z"
      fill="#c2683a"
    />
    <path
      d="M58 -168Q20 -150 6 -182"
      fill="none"
      stroke="#e8d9b0"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <circle cx={72} cy={-212} r={6} fill="#3a2018" />
  </Teil>
);

/** Weißer Gartenstuhl mit Lavaloch in der Sitzfläche; Standpunkt unten Mitte */
export const Gartenstuhl = (ort) => (
  <Teil {...ort}>
    <path
      d="M-92 0L-78 -150L-60 -150L-66 0ZM66 0L62 -150L80 -150L94 0Z"
      fill="#a9a897"
      {...strich}
    />
    <path d="M-86 -150L-104 -372Q0 -404 104 -372L86 -150Z" fill="#cfcdb9" {...strich} />
    <path
      d="M-62 -178L-72 -344M-22 -178L-26 -356M20 -178L24 -356M60 -178L70 -344"
      stroke={L}
      strokeWidth={9}
      strokeLinecap="round"
    />
    <path
      d="M-112 -262L-126 -250L-116 -140L-100 -140ZM112 -262L126 -250L116 -140L100 -140Z"
      fill="#cfcdb9"
      {...strich}
    />
    <path d="M-104 -160Q0 -186 104 -160L118 -116Q0 -92 -118 -116Z" fill="#dedcc8" {...strich} />
    <path
      d="M-34 -140Q-20 -158 6 -152Q38 -152 36 -134Q28 -118 -2 -120Q-34 -120 -34 -140Z"
      fill="#17110f"
      stroke="#F28A1D"
      strokeWidth={6}
    />
    <path d="M-14 -122Q-4 -106 -8 -84Q0 -64 8 -84Q6 -108 16 -122Z" fill="#F28A1D" {...strich} />
    <ellipse cx={0} cy={4} rx={44} ry={12} fill="#D8431A" {...strich} />
    <ellipse cx={-2} cy={2} rx={24} ry={6} fill="#F6CF73" />
  </Teil>
);
/** Ein einzelner Lavatropfen auf dem Weg den Hang hinunter; Spitze oben */
export const Lavatropfen = (ort) => (
  <Teil {...ort}>
    <path d="M0 -120Q-12 -60 -8 -20L10 -20Q12 -66 0 -120Z" fill="#D8431A" {...strich} />
    <path d="M0 -40Q-34 2 -28 26Q-20 50 2 50Q28 48 30 24Q30 0 0 -40Z" fill="#F28A1D" {...strich} />
    <path
      d="M-12 14Q-14 32 2 36"
      fill="none"
      stroke="#F6CF73"
      strokeWidth={7}
      strokeLinecap="round"
    />
  </Teil>
);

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

/** Kabel am Boden oder in der Hand, frei geführt */
export const Kabel = ({ d }) => (
  <Flaeche>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={L} strokeWidth={13} />
      <path d={d} stroke="#E9B628" strokeWidth={7} />
    </g>
  </Flaeche>
);

/** Ein Fischstäbchen auf der Gabel, Griff nach unten; Nullpunkt im Griff */
export const Fischstaebchen = (ort) => (
  <Teil {...ort}>
    <path
      d="M-4 40L-3 -50L-16 -66L-15 -96L-9 -96L-8 -72L-3 -72V-98H3V-72L8 -72L9 -96H15L16 -66L3 -50L4 40Z"
      fill="#b8bfc0"
      {...fein(3)}
    />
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
