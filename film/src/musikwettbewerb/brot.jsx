import { Finger, Teil } from './requisiten.jsx';

/* Butterbrot: eine Scheibe Bauernbrot mit Butter, Käse, Gurke, Radieschen und Schnittlauch, oben rechts abgebissen. */

const L = '#0b1113';
const linie = { fill: 'none', stroke: L, strokeLinejoin: 'round', strokeLinecap: 'round' };
/** Bissspuren: drei Bögen mit kleinen Zahnkanten */
const BISS = 'Q4 -47 6 -41Q9 -34 16 -35Q17 -27 25 -26Q29 -28 31 -23Q34 -17 42 -20Q46 -20 53 -24';
const SCHEIBE = `M-52 6Q-60 -12 -55 -28Q-48 -47 -26 -51Q-12 -54 3 -53${BISS}Q59 -10 55 8Q56 26 48 38Q26 50 -4 50Q-34 49 -48 38Q-54 24 -52 6Z`;
const KRUME = `M-46 6Q-53 -11 -49 -25Q-43 -41 -25 -45Q-12 -48 1 -47Q3 -42 5 -37Q9 -29 15 -30Q17 -22 24 -21Q29 -22 31 -17Q35 -11 42 -14Q46 -15 50 -16Q53 -6 49 8Q50 24 43 33Q24 44 -4 44Q-31 43 -43 33Q-48 22 -46 6Z`;

const Gurke = ({ x, y, r, dreh = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${r / 12} ${r / 13.4})`}>
    <path d="M-12 2Q-12 -11 1 -12Q13 -11 12 2Q11 14 0 14Q-11 13 -12 2Z" fill="#4f7d34" />
    <path d="M-12 0Q-12 -12 0 -12Q12 -12 12 0Q12 12 0 12Q-12 12 -12 0Z" fill="#79ab4b" />
    <path d="M-10 0Q-10 -10 0 -10Q10 -10 10 0Q10 10 0 10Q-10 10 -10 0Z" fill="#d6e6a8" />
    <path d="M-6.4 0Q-6 -6 0 -6.4Q6 -6 6.4 0Q6 6 0 6.4Q-6 6 -6.4 0Z" fill="#e9f1c6" />
    {[0, 60, 120, 180, 240, 300].map((w) => (
      <path
        key={w}
        transform={`rotate(${w})`}
        d="M0 -5.6Q1.4 -3.8 0 -2.2Q-1.4 -3.8 0 -5.6Z"
        fill="#a9c26f"
      />
    ))}
    <path
      d="M-12 1Q-12 -12 0 -12Q12 -12 12 1Q12 14 0 14Q-12 14 -12 1Z"
      {...linie}
      strokeWidth={1.5}
    />
  </g>
);
const Radieschen = ({ x, y, r, dreh = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${r / 10})`}>
    <path d="M-10 1Q-10 -10 0 -10Q10 -10 10 1Q9 11 0 11Q-9 11 -10 1Z" fill="#c4284a" />
    <path
      d="M-8.2 -0.4Q-8 -8.4 0 -8.4Q8 -8.4 8.2 -0.4Q8 7.8 0 7.8Q-8 7.8 -8.2 -0.4Z"
      fill="#f6ebe4"
    />
    <path
      d="M0 -5v3M4.4 -2.4l-2.6 1.4M3.6 3l-2 -1.8M-3.8 3.2l2 -2M-4.6 -2l2.8 1.2"
      {...linie}
      stroke="#dcc6bf"
      strokeWidth={1}
    />
    <path
      d="M-10 1Q-10 -10 0 -10Q10 -10 10 1Q9 11 0 11Q-9 11 -10 1Z"
      {...linie}
      strokeWidth={1.5}
    />
  </g>
);

/** Mitte der Scheibe im Nullpunkt. farben: Farben der Hand (haut, dunkel, licht, nagel), deren Finger von unten darum liegen. */
export const Butterbrot = ({ farben, ...ort }) => (
  <Teil {...ort}>
    {/* Dicke der Scheibe: Die Kruste ist rechts und unten zu sehen */}
    <path
      d={SCHEIBE}
      transform="translate(5 6)"
      fill="#5a3415"
      stroke={L}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path
      d="M50 14Q50 30 44 40Q30 49 8 52M57 -8Q60 8 57 22"
      {...linie}
      stroke="#7a4a20"
      strokeWidth={1.8}
    />
    <path d={SCHEIBE} fill="#9a6530" />
    <path
      d="M-52 6Q-60 -12 -55 -28Q-48 -47 -26 -51Q-12 -54 3 -53L2 -49Q-14 -51 -26 -47Q-44 -43 -50 -26Q-55 -12 -48 6Q-50 22 -45 34L-48 38Q-54 24 -52 6Z"
      fill="#c08a4a"
    />
    <path d={KRUME} fill="#d9bb82" />
    {/* Poren der Krume */}
    <path
      d="M-40 -30q3 -2 5 0q-2 2 -5 0ZM-46 -8q2 -2 3 1q-2 2 -3 -1ZM-42 14q3 -1 4 1q-3 2 -4 -1ZM-37 30q3 -2 5 1q-4 1 -5 -1ZM38 -8q3 -1 4 1q-3 2 -4 -1ZM43 12q2 -2 3 0q-1 3 -3 0ZM36 30q3 -2 5 0q-2 2 -5 0ZM-18 -43q3 -1 5 1q-3 1 -5 -1ZM14 38q3 -2 5 0q-2 2 -5 0Z"
      fill="#a98648"
    />
    {/* Butter, vom Messer gestrichen */}
    <path
      d="M-42 -20Q-38 -39 -18 -42Q-8 -45 0 -42Q4 -32 13 -26Q18 -16 28 -15Q36 -9 45 -10Q48 2 43 12Q46 26 36 34Q18 41 -8 39Q-32 40 -39 28Q-44 16 -41 4Q-46 -8 -42 -20Z"
      fill="#f4e19a"
    />
    <path
      d="M-38 -16Q-34 -32 -16 -37M-38 22Q-34 33 -16 35M30 31Q40 26 40 12"
      {...linie}
      stroke="#fff6cf"
      strokeWidth={2.2}
    />
    {/* Käse, eine Ecke knickt über den Rand */}
    <path
      d="M-33 -20L-3 -36L10 -24L22 -13L37 -5L39 25L4 47L-37 27Z"
      fill="#c58f1d"
      transform="translate(1.6 2.4)"
    />
    <path d="M-33 -20L-3 -36L10 -24L22 -13L37 -5L38 24L3 45L-37 26Z" fill="#f2c33c" />
    <path d="M-33 -20L-3 -36L0 -32L-29 -17L-33 24L-37 26Z" fill="#f9da73" />
    <path d="M3 45L-6 41Q0 36 9 37L17 36Z" fill="#dca42a" />
    <path
      d="M-26 14q0 -5 5 -5q5 1 4 5q-1 4 -5 4q-4 0 -4 -4ZM24 18q0 -4 4 -4q4 0 4 4q0 3 -4 3q-4 0 -4 -3ZM-10 -26q0 -3 4 -3q3 0 3 3q0 2 -3 2q-4 0 -4 -2ZM26 2q0 -3 3 -3q3 1 3 3q-1 2 -3 2q-3 0 -3 -2Z"
      fill="#c08a1c"
    />
    <path d="M-25 16q2 2 6 1M25 20q3 1 6 -1" {...linie} stroke="#f9da73" strokeWidth={1.2} />
    <path d="M-33 -20L-3 -36L10 -24L22 -13L37 -5L38 24L3 45L-37 26Z" {...linie} strokeWidth={1.7} />
    <Gurke x={-17} y={-11} r={12.5} dreh={-14} />
    <Gurke x={-1} y={27} r={12} dreh={20} />
    <Radieschen x={7} y={-4} r={10.5} dreh={8} />
    <Radieschen x={-19} y={14} r={10} dreh={-20} />
    <Radieschen x={21} y={11} r={9} dreh={30} />
    {/* Schnittlauch */}
    {[
      ['M-27 -2l9 3', '#3f7a35'],
      ['M-7 9l8 -3', '#5a9b45'],
      ['M8 14l7 5', '#3f7a35'],
      ['M12 -14l6 3', '#5a9b45'],
      ['M-6 -21l4 -6', '#3f7a35'],
      ['M27 27l6 -5', '#5a9b45'],
    ].map(([d, f]) => (
      <g key={d}>
        <path d={d} {...linie} strokeWidth={4} />
        <path d={d} {...linie} stroke={f} strokeWidth={2.4} />
      </g>
    ))}
    <path d={SCHEIBE} {...linie} strokeWidth={2.6} />
    <path
      d={`M3 -53${BISS}`}
      {...linie}
      stroke="#efdcae"
      strokeWidth={1.6}
      transform="translate(-1.6 2.4)"
    />
    {/* Die Finger kommen von unten nach vorn, der Daumen bleibt dahinter */}
    {farben && (
      <g transform="translate(-10 62) rotate(180) scale(2.5)">
        {[
          [9.6, 1.6, 11.4, 6.2, -8],
          [3.6, -0.2, 14.6, 6.8, -3],
          [-2.8, -0.8, 15.2, 7, 2],
          [-9, 0.4, 13, 6.8, 7],
        ].map(([x, y, lang, breit, dreh]) => (
          <Finger key={x} x={x} y={y} lang={lang} breit={breit} dreh={dreh} farben={farben} />
        ))}
      </g>
    )}
  </Teil>
);
