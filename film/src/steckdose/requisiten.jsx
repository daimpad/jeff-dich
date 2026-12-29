import { Fragment } from 'react';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';

/* Dinge der Geschichte „Eine Steckdose“. Nirgends ein Blitzzeichen: Am Stecker sieht man nur Stifte und Kabel. */

export const KABEL = [
  '#E42441',
  '#e6ddc4',
  '#8300E9',
  '#2f7d6d',
  '#E9B628',
  '#6d7f88',
  '#c2622c',
  '#8300E9',
  '#4f8a3a',
  '#e6ddc4',
  '#E42441',
  '#2c5f94',
];

/** Kabel entlang d: dunkler Rand, Farbe, schmaler heller Ton oben */
export const Kabel = ({ d, farbe, dicke = 9 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={L} strokeWidth={dicke + 6} />
    <path d={d} stroke={ton(farbe, L, 0.3)} strokeWidth={dicke} />
    <path
      d={d}
      stroke={farbe}
      strokeWidth={dicke * 0.5}
      transform={`translate(${-dicke * 0.12} ${-dicke * 0.16})`}
    />
  </g>
);

/** Stecker von der Seite, Kabel nach oben, Stifte nach unten; Ansatz (Unterkante des Gehäuses) auf 0/0 */
const Gehaeuse = ({ stifte }) => (
  <g>
    {stifte && <path d="M-9 -2V17M9 -2V17" stroke={L} strokeWidth={10} strokeLinecap="round" />}
    {stifte && <path d="M-9 0V16M9 0V16" stroke="#c9c2ab" strokeWidth={5} strokeLinecap="round" />}
    <path
      d="M-20 1Q-23 -20 -18 -27Q-10 -33 -7 -50H7Q10 -34 18 -27Q23 -19 20 1Q0 4 -20 1Z"
      fill="#2a3238"
      {...strich}
      strokeWidth={4}
    />
    <path d="M8 -44Q11 -33 18 -27Q22 -18 19 0L9 1Q12 -18 5 -30Z" fill="#171d21" />
    <path
      d="M-13 -20Q-14 -12 -13 -6"
      fill="none"
      stroke="#59666d"
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path d="M-7 -41H7M-7 -36H7" {...duenn} strokeWidth={2.5} />
  </g>
);

/** Loser Stecker mit einem Stück Kabel; kabel: Verlauf ab 0/-48 */
export const Stecker = ({ farbe = '#E9B628', kabel, dicke = 8, ...ort }) => (
  <Teil {...ort}>
    {kabel && <Kabel d={`M0 -46${kabel}`} farbe={farbe} dicke={dicke} />}
    <Gehaeuse stifte />
  </Teil>
);

const PLATZ = (i) => -330 + i * 60;
/**
 * Die Mehrfachsteckdose: 12 Plätze, Mitte 0, Unterkante auf y. ohne: leere Plätze (Nummern ab 0).
 * hoch: { Platz: Hub } zieht einzelne Stecker halb heraus. tausch: Farben in anderer Reihenfolge (falsch gesteckt).
 * Die Kabel laufen in einem Bogen hinter den Tisch.
 */
export const Leiste = ({ ohne = [], hoch = {}, tausch, hinten = 60, ...ort }) => (
  <Teil {...ort}>
    {KABEL.map((_, i) => {
      if (ohne.includes(i)) return null;
      const n = tausch?.[i] ?? i;
      const x = PLATZ(i);
      const hub = hoch[i] ?? 0;
      const y = -96 - hub;
      const bogen = (tausch ? 110 : 62) + ((i * 29) % 44);
      const ziel = tausch ? PLATZ(n) * 0.9 + 30 : x + (i < 6 ? -1 : 1) * (42 + ((i * 29) % 20));
      return (
        <Kabel
          key={i}
          farbe={KABEL[n]}
          dicke={8}
          d={`M${x} ${y}C${x} ${y - bogen} ${ziel} ${y - bogen} ${ziel} ${-hinten}`}
        />
      );
    })}
    <path
      d="M-388 -44Q-392 -52 -380 -54L374 -56Q392 -56 391 -44L388 -4Q388 4 372 3L-374 4Q-390 4 -389 -8Z"
      fill="#d8cfb4"
      {...strich}
    />
    <path d="M-386 -18Q0 -12 389 -20L387 -4Q386 2 372 2L-374 3Q-388 2 -387 -8Z" fill="#a89f84" />
    {KABEL.map((_, i) => (
      <path
        key={i}
        d={`M${PLATZ(i) - 24} -53Q${PLATZ(i)} -45 ${PLATZ(i) + 24} -54L${PLATZ(i) + 20} -46Q${PLATZ(i)} -39 ${PLATZ(i) - 20} -46Z`}
        fill={ohne.includes(i) || hoch[i] ? '#0b1113' : '#8c8369'}
        {...duenn}
      />
    ))}
    <path d="M352 -40L378 -41L377 -21L353 -20Z" fill="#E42441" {...duenn} />
    <path d="M357 -36L373 -37" stroke="#ff8a7a" strokeWidth={4} strokeLinecap="round" />
    <path
      d="M-370 -34q14 -3 30 0M-250 -30q20 -3 34 1M-80 -32q16 -2 28 0M150 -31q18 -3 32 1"
      fill="none"
      stroke="#f1ead2"
      strokeWidth={4}
      strokeLinecap="round"
    />
    {KABEL.map(
      (_, i) =>
        !ohne.includes(i) && (
          <g
            key={i}
            transform={`translate(${PLATZ(i)} ${-50 - (hoch[i] ?? 0)}) rotate(${((i * 53) % 9) - 4})`}
          >
            <Gehaeuse stifte={!!hoch[i]} />
          </g>
        ),
    )}
  </Teil>
);

/** Fester Holztisch von vorn, Standlinie auf y; Platte oben bei -hoehe */
export const Tisch = ({ b = 860, hoehe = 250, ...ort }) => {
  const [r, h] = [b / 2, hoehe];
  return (
    <Teil {...ort}>
      {[-1, 1].map((s) => (
        <Fragment key={s}>
          <path
            d={`M${s * (r - 64)} ${-h + 30}L${s * (r - 14)} ${-h + 30}L${s * (r - 26)} 0L${s * (r - 60)} 1Z`}
            fill="#5a3a22"
            {...strich}
          />
          <path
            d={`M${s * (r - 34)} ${-h + 34}L${s * (r - 18)} ${-h + 34}L${s * (r - 29)} -3L${s * (r - 40)} -3Z`}
            fill="#3b2617"
          />
        </Fragment>
      ))}
      <path
        d={`M${-r + 52} ${-h + 28}L${r - 52} ${-h + 27}L${r - 58} ${-h + 74}Q0 ${-h + 84} ${-r + 58} ${-h + 76}Z`}
        fill="#432b1a"
        {...strich}
      />
      <path
        d={`M${-r + 34} ${-h - 34}L${r - 38} ${-h - 36}L${r} ${-h + 8}L${-r} ${-h + 10}Z`}
        fill="#7d5532"
        {...strich}
      />
      <path
        d={`M${-r} ${-h + 10}L${r} ${-h + 8}L${r - 2} ${-h + 32}Q0 ${-h + 38} ${-r + 3} ${-h + 34}Z`}
        fill="#6a4527"
        {...strich}
      />
      <path
        d={`M${-r + 60} ${-h - 14}Q${-r / 2} ${-h - 20} ${-r / 3} ${-h - 13}M${r / 5} ${-h - 24}Q${r / 2} ${-h - 18} ${r - 70} ${-h - 22}M${-r / 4} ${-h - 2}Q0 ${-h - 8} ${r / 3} ${-h - 1}M${-r + 30} ${-h + 22}h90M${r / 4} ${-h + 20}h120`}
        fill="none"
        stroke="#432b1a"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </Teil>
  );
};

/** Schminkspiegel mit Lampenrand, Glas b × h, Unterkante des Glases auf y; children: Spiegelbild, Nullpunkt unten Mitte im Glas */
export const Spiegel = ({ x, y, b = 430, h = 560, mass = 1, fuss = 0, dreh = 0, children }) => {
  const [r, rand] = [b / 2, 64];
  const lampen = [];
  const waage = Math.round((b + rand) / 58);
  const senk = Math.round((h + rand) / 58);
  for (let i = 0; i <= waage; i++) {
    const lx = -r - rand / 2 + ((b + rand) * i) / waage;
    lampen.push([lx, -h - rand / 2], [lx, rand / 2]);
  }
  for (let i = 1; i < senk; i++) {
    const ly = -h - rand / 2 + ((h + rand) * i) / senk;
    lampen.push([-r - rand / 2, ly], [r + rand / 2, ly]);
  }
  return (
    <Ort x={x} y={y} mass={mass} dreh={dreh}>
      <Flaeche>
        {fuss > 0 && (
          <>
            <path
              d={`M${-r + 20} ${rand}L${-r + 56} ${rand}L${-r + 30} ${rand + fuss}L${-r - 10} ${rand + fuss}ZM${r - 56} ${rand}L${r - 20} ${rand}L${r + 10} ${rand + fuss}L${r - 30} ${rand + fuss}Z`}
              fill="#8f6d1c"
              {...strich}
            />
          </>
        )}
        <path
          d={`M${-r - rand - 8} ${-h - rand}Q${-r / 2} ${-h - rand - 18} ${-60} ${-h - rand - 12}Q0 ${-h - rand - 66} 62 ${-h - rand - 11}Q${r / 2} ${-h - rand - 16} ${r + rand + 6} ${-h - rand + 2}L${r + rand + 2} ${rand + 2}Q0 ${rand + 12} ${-r - rand} ${rand}Z`}
          fill="#c9992a"
          {...strich}
        />
        <path
          d={`M${r + 34} ${-h - rand + 6}L${r + rand + 2} ${-h - rand + 4}L${r + rand - 1} ${rand}L${r + 34} ${rand + 2}ZM${-r - rand + 4} ${rand - 14}Q0 ${rand - 4} ${r + rand - 4} ${rand - 14}L${r + rand - 2} ${rand}Q0 ${rand + 8} ${-r - rand + 3} ${rand - 2}Z`}
          fill="#94701f"
        />
        <path
          d={`M-34 ${-h - rand - 16}Q-34 ${-h - rand - 42} 1 ${-h - rand - 43}Q35 ${-h - rand - 41} 34 ${-h - rand - 15}Q33 ${-h - rand + 8} 0 ${-h - rand + 9}Q-33 ${-h - rand + 8} -34 ${-h - rand - 16}Z`}
          fill="#8300E9"
          {...duenn}
        />
        <path
          d={`M${-r - 6} ${-h - 5}L${r + 5} ${-h - 6}L${r + 6} 5L${-r - 5} 6Z`}
          fill="#28434a"
          {...strich}
        />
      </Flaeche>
      <div
        style={{
          position: 'absolute',
          left: -r,
          top: -h,
          width: b,
          height: h,
          overflow: 'hidden',
          background: '#3d6068',
        }}
      >
        <Flaeche>
          <path d={`M0 ${h * 0.55}L${b * 0.6} 0H${b * 0.86}L0 ${h * 0.8}Z`} fill="#4d747c" />
          <path
            d={`M${b * 0.2} ${h}L${b} ${h * 0.3}V${h * 0.42}L${b * 0.34} ${h}Z`}
            fill="#4d747c"
          />
        </Flaeche>
        <Ort x={r} y={h}>
          {children}
        </Ort>
      </div>
      <Flaeche>
        {lampen.map(([lx, ly], i) => (
          <g key={i} transform={`translate(${lx} ${ly})`}>
            <path
              d="M-17 1Q-18 -16 0 -18Q18 -17 17 1Q16 17 0 17Q-17 17 -17 1Z"
              fill="#ffe9a8"
              {...duenn}
            />
            <path d="M4 14Q15 10 15 -4Q17 12 4 14Z" fill="#e3ae3c" />
            <path
              d="M-8 -6q3 -5 8 -5"
              stroke="#fff"
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        ))}
      </Flaeche>
    </Ort>
  );
};

/** Duschhaube mit Gummizug und Tupfen, Mitte des Gummis auf x/y */
export const Duschhaube = (ort) => (
  <Teil {...ort}>
    <path
      d="M-92 4Q-122 -22 -104 -58Q-104 -96 -62 -104Q-30 -136 8 -118Q56 -128 74 -92Q108 -76 100 -36Q112 -10 88 6Q0 26 -92 4Z"
      fill="#e58fb0"
      {...strich}
    />
    <path
      d="M44 -112Q64 -108 74 -92Q108 -76 100 -36Q112 -10 88 6L52 12Q82 -30 62 -62Q64 -92 44 -112Z"
      fill="#b3627f"
    />
    {[
      [-66, -66],
      [-20, -92],
      [-34, -38],
      [22, -56],
      [40, -92],
      [70, -30],
      [-76, -20],
    ].map(([a, b]) => (
      <path
        key={a}
        d={`M${a - 9} ${b}q1 -9 10 -9q9 1 9 10q-2 9 -10 8q-9 0 -9 -9Z`}
        fill="#f4ead0"
        {...duenn}
      />
    ))}
    <path
      d="M-98 2Q-88 -6 -78 4Q-66 -4 -56 8Q-44 0 -32 10Q-20 2 -8 12Q4 2 16 11Q28 2 40 9Q52 0 64 7Q76 -3 94 4Q98 18 84 20Q0 38 -88 20Q-104 16 -98 2Z"
      fill="#f0a9c3"
      {...strich}
    />
  </Teil>
);

const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
/** Wochenkalender an der Wand, Mitte 0; weg: ein Tag fehlt, dahinter sieht man die Wand */
export const Kalender = ({ weg, ...ort }) => (
  <Teil {...ort}>
    <path d="M-150 -232L146 -238L152 236L-148 240Z" fill="#6a4527" {...strich} />
    <path d="M-150 -232L146 -238L147 -186L-150 -182Z" fill="#8300E9" {...strich} />
    <text
      y={-196}
      textAnchor="middle"
      fontFamily="Alata"
      fontSize={34}
      fill="#fff"
      transform="rotate(-1)"
    >
      Diese Woche
    </text>
    {TAGE.map((tag, i) => {
      const y = -168 + i * 80;
      return tag === weg ? (
        <g key={tag}>
          <path
            d={`M-138 ${y}L136 ${y - 3}L140 ${y + 70}L-138 ${y + 72}Z`}
            fill="#12322c"
            {...strich}
          />
          <path
            d={`M-138 ${y}L-60 ${y - 2}L-72 ${y + 9}L-98 ${y + 7}L-112 ${y + 16}L-138 ${y + 14}ZM88 ${y + 71}L104 ${y + 58}L122 ${y + 62}L139 ${y + 52}L140 ${y + 70}Z`}
            fill="#e6ddc4"
            {...duenn}
          />
        </g>
      ) : (
        <g key={tag}>
          <path
            d={`M-138 ${y}L136 ${y - 3}L140 ${y + 70}L-138 ${y + 72}Z`}
            fill={i % 2 ? '#e6ddc4' : '#d5cbad'}
            {...duenn}
          />
          <text x={-118} y={y + 48} fontFamily="Alata" fontSize={38} fill="#1b2420">
            {tag}
          </text>
        </g>
      );
    })}
  </Teil>
);

/** Hupe mit Gummiball, Trichter nach links, Ansatz auf 0/0 */
export const Hupe = (ort) => (
  <Teil {...ort}>
    <path d="M8 -26Q12 -50 44 -48Q78 -44 78 -8Q76 26 44 28Q12 30 8 6Z" fill="#a3303a" {...strich} />
    <path d="M46 -48Q78 -44 78 -8Q76 26 44 28Q66 6 62 -18Q60 -38 46 -48Z" fill="#6f1f2b" />
    <path
      d="M12 -22L-60 -26Q-104 -34 -136 -74Q-150 -10 -138 62Q-104 14 -60 6L12 4Z"
      fill="#d9a83e"
      {...strich}
    />
    <path d="M12 -8L-60 -8Q-108 -6 -142 34L-138 62Q-104 14 -60 6L12 4Z" fill="#94701f" />
    <path
      d="M-136 -74Q-160 -70 -162 -8Q-160 58 -138 62Q-124 34 -123 -8Q-124 -48 -136 -74Z"
      fill="#5c4311"
      {...strich}
    />
    <path d="M-8 -26L6 -27L8 8L-7 8Z" fill="#c9c2ab" {...duenn} />
  </Teil>
);

/** Bögen, die eine Schwingung zeigen; seite: 1 rechts, -1 links */
export const Schwung = ({ seite = 1, farbe = '#E9B628', ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M0 -60Q${seite * 34} -4 0 54M${seite * 34} -86Q${seite * 84} -4 ${seite * 34} 80`}
      fill="none"
      stroke={L}
      strokeWidth={20}
      strokeLinecap="round"
    />
    <path
      d={`M0 -60Q${seite * 34} -4 0 54M${seite * 34} -86Q${seite * 84} -4 ${seite * 34} 80`}
      fill="none"
      stroke={farbe}
      strokeWidth={10}
      strokeLinecap="round"
    />
  </Teil>
);

/** Vom Verstärker sieht man im Dunkeln nur das Lämpchen */
export const Laempchen = (ort) => (
  <Teil {...ort}>
    <path d="M-15 1Q-15 -15 1 -15Q16 -14 15 2Q14 16 -1 15Q-15 14 -15 1Z" fill="#ff8a1f" />
    <path d="M-7 -4q2 -5 7 -5" fill="none" stroke="#ffe0a0" strokeWidth={4} strokeLinecap="round" />
  </Teil>
);

/** Augenpaar im Dunkeln, mehr ist nicht zu sehen. lid: 0 offen bis 1 zu, blick: [x, y] von -1 bis 1, froh: von unten zugekniffen */
export const Augenpaar = ({
  farbe = '#8f7a2c',
  lid = 0,
  blick = [0, 0],
  froh,
  weit = 58,
  ...ort
}) => (
  <Teil {...ort}>
    {[-1, 1].map((s) => {
      const oben = -30 + 34 * lid;
      return (
        <g key={s} transform={`translate(${(s * weit) / 2 + s * 12} ${s * 2}) rotate(${s * 4})`}>
          <path
            d={`M-31 1Q-27 ${oben} 1 ${oben - 1}Q28 ${oben + 1} 31 2Q${froh ? '14 -7 0 -8Q-16 -7' : '25 27 -1 29Q-27 27'} -31 1Z`}
            fill="#f1e8cf"
          />
          {froh ? null : (
            <g transform={`translate(${blick[0] * 13} ${blick[1] * 9 + 6 * lid})`}>
              <path d="M-14 1Q-13 -14 1 -14Q15 -13 14 2Q13 15 -1 15Q-14 14 -14 1Z" fill={farbe} />
              <path d="M-7 1Q-7 -8 1 -8Q8 -7 7 1Q7 9 0 9Q-7 8 -7 1Z" fill="#04070a" />
              <path d="M-5 -6l1 0" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
            </g>
          )}
          {lid > 0 && !froh && (
            <path d={`M-40 -44H40V${oben + 5}Q0 ${oben - 5} -40 ${oben + 5}Z`} fill="#04070a" />
          )}
        </g>
      );
    })}
  </Teil>
);

/** Lauter Ruf, Mitte bei x/y; die Buchstaben tanzen */
export const Ruf = ({ text, groesse = 90, farbe = '#E9B628', ...ort }) => (
  <Teil {...ort}>
    <text
      textAnchor="middle"
      fontFamily="Alata"
      fontSize={groesse}
      fill={farbe}
      stroke={L}
      strokeWidth={groesse * 0.14}
      strokeLinejoin="round"
      paintOrder="stroke"
      dy={[...text].map((_, i) => groesse * (i ? (i % 2 ? -0.1 : 0.1) : 0)).join(' ')}
      rotate={[...text].map((_, i) => [-7, 5, -4][i % 3]).join(' ')}
    >
      {text}
    </text>
  </Teil>
);
