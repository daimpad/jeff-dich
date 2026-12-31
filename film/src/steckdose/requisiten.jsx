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

/* Drei Gehäuse aus verschiedenen Jahrzehnten: glatt, geriffelt, Netzteil */
const FORMEN = [
  {
    d: 'M-20 1C-24 -14 -22 -24 -15 -31C-9 -37 -9 -44 -7 -51L7 -50C9 -43 11 -36 16 -30C23 -23 23 -12 20 1C8 5 -8 5 -20 1Z',
    schatten:
      'M7 -50C9 -43 11 -36 16 -30C23 -23 23 -12 20 1C16 3 12 3 8 3C13 -12 9 -24 4 -32C2 -38 3 -45 2 -50Z',
    linie: 'M-8 -42Q0 -39 9 -42M-9 -37Q0 -34 10 -37',
    glanz: 'M-15 -8C-17 -18 -15 -24 -10 -27C-11 -20 -12 -14 -11 -7C-12 -5 -14 -5 -15 -8Z',
  },
  {
    d: 'M-22 1C-26 -8 -24 -16 -19 -22C-22 -30 -14 -40 -7 -41L-6 -52L7 -51L7 -41C15 -39 21 -30 18 -22C24 -16 25 -7 21 2C8 6 -9 5 -22 1Z',
    schatten:
      'M7 -41C15 -39 21 -30 18 -22C24 -16 25 -7 21 2C17 4 13 4 9 4C14 -6 12 -14 7 -20C11 -28 7 -36 2 -41Z',
    linie: 'M-19 -22Q-2 -17 18 -22M-13 -14L-14 -3M-6 -13L-6 -1M2 -13L2 -1',
    glanz: 'M-15 -25C-15 -31 -11 -35 -6 -36C-8 -32 -9 -28 -9 -24C-11 -22 -14 -23 -15 -25Z',
  },
  {
    d: 'M-25 2C-27 -10 -26 -24 -25 -36C-24 -41 -16 -42 -7 -42L-6 -52L6 -51L7 -42C16 -42 25 -41 25 -35C27 -22 26 -9 24 2C10 5 -10 5 -25 2Z',
    schatten:
      'M7 -42C16 -42 25 -41 25 -35C27 -22 26 -9 24 2C20 4 16 4 12 4C14 -10 14 -24 12 -36C10 -39 6 -40 3 -42Z',
    linie: 'M-25 -10Q0 -6 25 -11M-14 -29L3 -30M-14 -23L-3 -23',
    glanz:
      'M-20 -14C-21 -22 -21 -28 -19 -35C-16 -37 -15 -35 -16 -32C-17 -26 -17 -20 -16 -14C-17 -12 -19 -12 -20 -14Z',
  },
];
const MATERIAL = ['#2f383e', '#6a4634', '#2f383e', '#b9ae92', '#3b4a46'];
/** Stecker von der Seite, Kabel nach oben, Stifte nach unten; Ansatz (Unterkante des Gehäuses) auf 0/0. art: Bauform und Material */
const Gehaeuse = ({ stifte, art = 0 }) => {
  const f = FORMEN[(art * 2) % 3];
  const farbe = MATERIAL[art % 5];
  return (
    <g>
      {stifte && (
        <path
          d="M-13 0L-13 15C-12 20 -6 20 -5 15L-5 0ZM5 0L5 15C6 20 12 20 13 15L13 0Z"
          fill="#c9c2ab"
          {...duenn}
        />
      )}
      <path d={f.d} fill={farbe} {...strich} strokeWidth={4} />
      <path d={f.schatten} fill={ton(farbe, L, 0.45)} />
      <path d={f.linie} fill="none" {...duenn} strokeWidth={2.4} />
      <path d={f.glanz} fill={ton(farbe, '#f1e8cf', 0.35)} />
    </g>
  );
};

/** Loser Stecker mit einem Stück Kabel; kabel: Verlauf ab 0/-48 */
export const Stecker = ({ farbe = '#E9B628', kabel, dicke = 8, art, ...ort }) => (
  <Teil {...ort}>
    {kabel && <Kabel d={`M0 -46${kabel}`} farbe={farbe} dicke={dicke} />}
    <Gehaeuse stifte art={art} />
  </Teil>
);

/** Sickelzahns Lampen am Kabel: von, über, bis als [x, y] im Bild */
export const Lampenkette = ({ von, ueber, bis, zahl = 9, mass = 1 }) => {
  const punkt = (t) =>
    [0, 1].map((k) => (1 - t) ** 2 * von[k] + 2 * t * (1 - t) * ueber[k] + t * t * bis[k]);
  return (
    <Teil x={0} y={0}>
      <Kabel d={`M${von}Q${ueber} ${bis}`} farbe="#e8e4d8" dicke={7 * mass} />
      {Array.from({ length: zahl }, (_, i) => {
        const [x, y] = punkt((i + 1) / (zahl + 0.4));
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${((i * 37) % 24) - 12}) scale(${mass})`}
          >
            <path d="M-8 2L8 1L9 15L-8 16Z" fill="#94701f" {...duenn} />
            <path
              d="M-9 15C-24 27 -20 51 1 52C21 51 24 28 9 15Z"
              fill={i % 4 === 3 ? '#fff6d8' : '#E9B628'}
              {...duenn}
            />
          </g>
        );
      })}
    </Teil>
  );
};

const PLATZ = (i) => -330 + i * 60;
/**
 * Die Mehrfachsteckdose: 12 Plätze, Mitte 0, Unterkante auf y. ohne: leere Plätze (Nummern ab 0).
 * ohneKabel: Plätze, an denen statt des Kabels in die Welt etwas anderes hängt, etwa eine Lampenkette.
 * hoch: { Platz: Hub } zieht einzelne Stecker halb heraus. tausch: Farben in anderer Reihenfolge (falsch gesteckt).
 * Die Kabel laufen in einem Bogen hinter den Tisch.
 */
export const Leiste = ({ ohne = [], ohneKabel = [], hoch = {}, tausch, hinten = 60, ...ort }) => (
  <Teil {...ort}>
    {KABEL.map((_, i) => {
      if (ohne.includes(i) || ohneKabel.includes(i)) return null;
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
      d="M-390 -40C-394 -50 -386 -56 -374 -55C-200 -51 120 -58 372 -57C388 -58 395 -52 392 -42C388 -28 393 -16 389 -4C386 5 378 4 366 4C120 9 -190 1 -372 5C-388 6 -393 0 -390 -10C-388 -20 -393 -30 -390 -40Z"
      fill="#d8cfb4"
      {...strich}
    />
    <path
      d="M-389 -16C-250 -10 -90 -17 40 -13C170 -10 300 -19 391 -18C391 -12 391 -8 389 -4C386 5 378 4 366 4C120 9 -190 1 -372 5C-388 6 -393 0 -389 -16Z"
      fill="#a89f84"
    />
    {/* runde Mulden, vorn hell gekantet */}
    {KABEL.map((_, i) => {
      const x = PLATZ(i);
      return (
        <g key={i}>
          <path
            d={`M${x - 27} -51C${x - 24} -60 ${x + 22} -61 ${x + 27} -52C${x + 25} -40 ${x - 23} -39 ${x - 27} -51Z`}
            fill={ohne.includes(i) || hoch[i] > 8 ? '#0b1113' : '#7d745b'}
            {...duenn}
          />
          <path
            d={`M${x - 22} -44Q${x} -36 ${x + 21} -45`}
            fill="none"
            stroke="#f1ead2"
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      );
    })}
    {/* Schalter, Klebeband, Risse: Die Leiste ist älter als die Welt */}
    <path
      d="M350 -40C358 -44 372 -44 380 -41C383 -34 382 -26 379 -20C370 -17 358 -17 352 -20C348 -26 348 -34 350 -40Z"
      fill="#a3202f"
      {...duenn}
    />
    <path
      d="M354 -38C362 -41 371 -41 377 -38C378 -34 377 -31 376 -29C369 -31 360 -31 354 -29C352 -32 353 -35 354 -38Z"
      fill="#E42441"
    />
    <path
      d="M-214 -37L-168 -39L-164 -30L-170 -20L-165 -8L-171 6L-212 5L-207 -8L-214 -20L-209 -29Z"
      fill="#5f7d86"
      {...duenn}
    />
    <path
      d="M-204 -30L-176 -31M-201 -4L-178 -5"
      stroke="#8fa9ae"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M64 -36L72 -27L66 -20L76 -10L73 -2M72 -27L82 -25"
      fill="none"
      {...duenn}
      strokeWidth={2.6}
    />
    <path
      d="M250 -28C262 -36 284 -34 290 -26C296 -14 270 -8 256 -13C246 -16 244 -22 250 -28Z"
      fill="#8c7a52"
    />
    <path
      d="M-366 -32q18 -3 40 0M-118 -30q20 -3 40 1M136 -30q22 -3 48 0"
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
            <Gehaeuse stifte={hoch[i] > 8} art={(tausch?.[i] ?? i) + 1} />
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
        {[-1, 1].map((s) =>
          [-h - rand + 2, rand - 6].map((ey) => (
            <g
              key={`${s}${ey}`}
              transform={`translate(${s * (r + rand + 2)} ${ey}) scale(${s} ${ey < 0 ? 1 : -1})`}
            >
              <path
                d="M10 -8C-8 -22 -30 -14 -30 0C-46 -4 -58 8 -52 20C-42 14 -32 14 -26 20C-20 26 -18 36 -22 48C-8 54 4 42 0 28C14 26 22 6 10 -8Z"
                fill="#dcb452"
                {...duenn}
                strokeWidth={4}
              />
              <path
                d="M10 -8C22 6 14 26 0 28C4 42 -8 54 -22 48C-10 40 -12 26 -16 18C-4 18 8 8 10 -8Z"
                fill="#94701f"
              />
              <path d="M-40 8C-28 2 -16 6 -8 16M-22 -4C-14 -6 -6 -2 -2 6" fill="none" {...duenn} />
            </g>
          )),
        )}
        {lampen.map(([lx, ly], i) => {
          const aus = i % 17 === 9;
          return (
            <g
              key={i}
              transform={`translate(${lx + ((i * 37) % 7) - 3} ${ly + ((i * 23) % 7) - 3}) rotate(${(i * 41) % 60}) scale(${0.94 + ((i * 13) % 5) * 0.045})`}
            >
              <path
                d="M-21 3C-23 -12 -10 -22 3 -21C16 -20 23 -8 20 6C16 18 4 23 -7 20C-15 18 -20 12 -21 3Z"
                fill="#5c4311"
                {...duenn}
              />
              <path
                d="M-16 2C-18 -9 -8 -17 2 -16C12 -15 18 -6 15 4C12 14 3 17 -5 15C-12 13 -15 8 -16 2Z"
                fill={aus ? '#5f6a6b' : '#ffe9a8'}
                {...duenn}
              />
              <path
                d="M15 4C12 14 3 17 -5 15C4 13 10 6 11 -10C16 -6 17 -2 15 4Z"
                fill={aus ? '#3c464b' : '#e3ae3c'}
              />
              <path
                d="M-9 -4C-8 -9 -4 -11 0 -11C-2 -8 -5 -5 -6 -1C-8 0 -9 -2 -9 -4Z"
                fill={aus ? '#8f9da2' : '#fff'}
              />
            </g>
          );
        })}
      </Flaeche>
    </Ort>
  );
};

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

/** Ein einzelner Tag, abgerissen, Mitte 0 */
export const Kalendertag = ({ tag, ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-138 -34L-60 -36L-72 -26L-20 -30L40 -36L136 -38L140 34L122 26L104 22L88 36L20 33L-60 37L-138 36Z"
      fill="#d5cbad"
      {...duenn}
    />
    <text x={-118} y={14} fontFamily="Alata" fontSize={38} fill="#1b2420">
      {tag}
    </text>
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

/** Augenpaar im Dunkeln, mehr ist nicht zu sehen. lid: 0 offen bis 1 zu, blick: [x, y] von -1 bis 1, froh: von unten zugekniffen, zorn: Lider fallen nach innen (braucht lid) */
export const Augenpaar = ({
  farbe = '#8f7a2c',
  lid = 0,
  blick = [0, 0],
  froh,
  zorn = 0,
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
            <path
              d={`M-40 -44H40V${oben + 5 - 15 * zorn * s}Q0 ${oben - 5} -40 ${oben + 5 + 15 * zorn * s}Z`}
              fill="#04070a"
            />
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

/** Alter Lichtschalter an der Wand: Blechplatte, Kippschalter. an: Der Hebel zeigt nach oben */
export const Lichtschalter = ({ an, ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-76 -98Q0 -108 78 -96Q86 4 76 102Q-4 110 -80 98Q-86 -4 -76 -98Z"
      fill="#8d876f"
      {...strich}
      strokeWidth={7}
    />
    <path d="M52 -94Q62 4 52 100L76 102Q86 4 78 -96Z" fill="#5f5a49" />
    <path
      d="M-34 -52Q0 -58 36 -51Q40 0 35 53Q0 58 -37 52Q-40 0 -34 -52Z"
      fill="#23282b"
      {...duenn}
      strokeWidth={5}
    />
    <path
      d={an ? 'M-20 14L-26 -78Q0 -92 27 -77L20 15Z' : 'M-20 -14L-26 78Q0 92 27 77L20 -15Z'}
      fill="#e6ddc4"
      {...strich}
      strokeWidth={6}
    />
    <path d={an ? 'M8 13L13 -80L27 -77L20 15Z' : 'M8 -13L13 82L27 77L20 -15Z'} fill="#b3a988" />
    {[-82, 82].map((y) => (
      <g key={y}>
        <path d={`M-9 ${y}Q0 ${y - 11} 9 ${y}Q0 ${y + 11} -9 ${y}Z`} fill="#5f5a49" {...duenn} />
        <path d={`M-5 ${y + 3}L5 ${y - 3}`} {...duenn} />
      </g>
    ))}
  </Teil>
);
