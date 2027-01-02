import { useId } from 'react';
import { Figur } from '../Figur.jsx';
import { Teil } from './requisiten.jsx';

/* Der zweite Preis: ein halbes Schwein aus Soja. Im Vertrag steht es klein, am Ende liegt es auf dem Rost. */

const L = '#0b1113';
const linie = (w, stroke = L) => ({
  fill: 'none',
  stroke,
  strokeWidth: w,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
});
const TOFU = { grund: '#E8DAAE', hell: '#F6EED0', dunkel: '#C9B27C', braun: '#8A5526' };
const RUMPF =
  'M90 -121Q52 -131 14 -125Q-14 -121 -34 -113L-52 -112Q-84 -108 -98 -86L-122 -78Q-133 -74 -132 -60Q-131 -42 -120 -39L-98 -36Q-86 -24 -62 -22Q-54 -14 -52 -4L-50 0L-16 0L-12 -14Q0 -9 16 -11L20 0L52 0L56 -9Q74 -6 90 -4Z';

/** Vordere Hälfte, glatt abgeschnitten. Nullpunkt: Mitte der Standfläche. fahne: Steckt „2. Preis“ darin? */
export const Sojaschwein = ({ fahne, ...ort }) => {
  const id = `soja${useId().replace(/\W/g, '')}`;
  return (
    <Teil {...ort}>
      <clipPath id={id}>
        <path d={RUMPF} />
      </clipPath>
      {fahne && (
        <g>
          <path d="M22 -118L30 -206" {...linie(7)} />
          <path d="M22 -118L30 -206" {...linie(3, '#caa66a')} />
          <path d="M30 -206L112 -197L99 -178L108 -157L26 -165Z" fill="#8300E9" {...linie(4)} />
          <path d="M30 -206L112 -197L99 -178L108 -157L26 -165Z" fill="#8300E9" />
          <text
            transform="translate(34 -174) rotate(6)"
            fontFamily="Alata"
            fontSize={19}
            fill="#f2ead2"
          >
            2. Preis
          </text>
        </g>
      )}
      {/* hinteres Ohr */}
      <path
        d="M-60 -110Q-66 -134 -82 -140Q-86 -122 -78 -106Z"
        fill={TOFU.dunkel}
        stroke={L}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d={RUMPF} fill={TOFU.grund} />
      <g clipPath={`url(#${id})`}>
        <path
          d="M-140 -46Q-96 -44 -84 -40Q-52 -36 -24 -38Q30 -32 92 -40L92 6L-140 6Z"
          fill={TOFU.dunkel}
        />
        <path
          d="M-92 -96Q-70 -108 -40 -106Q10 -120 66 -116L64 -108Q14 -110 -34 -98Q-66 -100 -88 -86Z"
          fill={TOFU.hell}
        />
        {/* Streifen vom Rost */}
        {[-22, 6, 34, 62].map((x) => (
          <path key={x} d={`M${x + 16} -136L${x - 14} 8`} {...linie(8, TOFU.braun)} />
        ))}
      </g>
      <path d={RUMPF} {...linie(4.4)} />
      {/* Schnittfläche: Tofu, durch und durch */}
      <ellipse
        cx={90}
        cy={-62.5}
        rx={27}
        ry={58.5}
        fill={TOFU.dunkel}
        stroke={L}
        strokeWidth={4.4}
      />
      <ellipse cx={91} cy={-62.5} rx={21} ry={51} fill={TOFU.hell} />
      {[
        [84, -96, 3.4],
        [97, -88, 2.4],
        [89, -74, 2.6],
        [101, -66, 3.4],
        [82, -60, 3],
        [93, -50, 2.2],
        [100, -40, 2.8],
        [86, -34, 3.2],
        [94, -23, 2.2],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={r * 0.8} ry={r} fill={TOFU.dunkel} />
      ))}
      {/* vorderes Ohr, klappt nach vorn */}
      <path
        d="M-34 -114Q-44 -138 -66 -140Q-74 -122 -64 -98Q-52 -94 -44 -100Z"
        fill={TOFU.grund}
        stroke={L}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M-44 -114Q-50 -128 -62 -131Q-65 -118 -59 -105Z" fill={TOFU.dunkel} />
      {/* Rüssel, Auge, Mund */}
      <ellipse
        cx={-126}
        cy={-59}
        rx={9.5}
        ry={19}
        transform="rotate(6 -126 -59)"
        fill={TOFU.hell}
        stroke={L}
        strokeWidth={4}
      />
      <path d="M-128 -69L-127.6 -62M-125.4 -56L-125 -49" {...linie(4.4)} />
      <path d="M-100 -80Q-93 -73 -84 -78" {...linie(3.6)} />
      <path d="M-112 -44Q-96 -40 -86 -50" {...linie(3.6)} />
      <path d="M-50 -7L-17 -7M21 -7L52 -7" {...linie(3)} />
    </Teil>
  );
};

/** Gegrillter Maiskolben, etwa 84 lang, um die Mitte */
export const Maiskolben = (ort) => (
  <Teil {...ort}>
    <path
      d="M-42 2Q-40 -13 -18 -15L26 -13Q42 -9 44 1Q41 13 24 14L-20 15Q-40 14 -42 2Z"
      fill="#E0A21E"
      stroke={L}
      strokeWidth={4.6}
      strokeLinejoin="round"
    />
    <path d="M-38 6Q-6 2 41 5Q38 12 24 12L-20 13Q-34 12 -38 6Z" fill="#B0751A" />
    <path
      d="M-26 -13L-26 13M-14 -14L-14 13M-2 -14L-2 13M10 -13L10 13M22 -12L22 12M-38 0L40 0"
      {...linie(1.8, '#7a4d14')}
    />
    <path d="M-20 -8L-8 -9M16 -7L24 -6M4 7L14 7" {...linie(4.4, '#5a3012')} />
    <path
      d="M40 -5Q56 -12 68 -8Q60 -2 66 5Q54 9 41 7Z"
      fill="#7F9A45"
      stroke={L}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </Teil>
);

/** Der Vertrag an der Stelle mit den Preisen, 220 breit; Nullpunkt: Mitte der Oberkante. */
export const Preisliste = ({ x, y }) => (
  <>
    <Teil x={x} y={y}>
      <path d="M-111 5L109 -3L113 190L-114 190Z" fill="#efe6cc" {...linie(2.6)} />
      <path d="M-111 5L109 -3L113 190L-114 190Z" fill="#efe6cc" />
      <g transform="rotate(-2)" fill="#22190f" fontFamily="Alata">
        <text x={0} y={34} fontFamily="Blaka" fontSize={24} textAnchor="middle">
          Preise
        </text>
        <text x={-92} y={66} fontSize={11}>
          1. Preis:
        </text>
        <text x={-48} y={66} fontSize={14}>
          Tournee mit mir
        </text>
        <path d="M-48 70.5Q-10 68.5 50 70.4" {...linie(1.6, '#8300E9')} />
        <text x={-92} y={104} fontSize={11}>
          2. Preis:
        </text>
        <text x={-48} y={104} fontSize={14}>
          ein halbes Schwein*
        </text>
        <text x={-92} y={127} fontSize={6.4} fill="#5d5340">
          * aus Soja
        </text>
      </g>
    </Teil>
    <div
      style={{
        position: 'absolute',
        left: x + 62,
        top: y + 38,
        width: 124,
        height: 128,
        overflow: 'hidden',
        transformOrigin: '0 0',
        transform: 'rotate(4deg) scale(0.27)',
        background: '#E9B628',
        border: `7px solid ${L}`,
        boxSizing: 'border-box',
      }}
    >
      <Figur
        name="sickelzahn"
        ansicht="vorn"
        x={54}
        y={372}
        hoehe={440}
        pose={{ gesicht: { strahlen: 1, winkel: 1 } }}
        frei
      />
    </div>
  </>
);
