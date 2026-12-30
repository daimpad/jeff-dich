import { hoeheVon } from '../../../shared/brand/figuren/rigs/groessen.js';
import { Element } from '../Element.jsx';
import { Figur } from '../Figur.jsx';

const L = '#0b1113';
const linie = { stroke: L, strokeLinejoin: 'round', strokeLinecap: 'round' };
const RAND = 'M-120 -166L118 -169L121 150L98 168L-118 166Z';

/** Tourplakat, 240 × 336 um die Mitte: Die Kuh ist der Star, Sickelzahn passt gerade noch in die Ecke. */
export const Tourplakat = ({ x, y, mass = 1, dreh = 0, hell = 1 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 0,
      height: 0,
      transform: `rotate(${dreh}deg) scale(${mass})`,
      filter: hell === 1 ? undefined : `brightness(${hell})`,
    }}
  >
    <svg
      viewBox="-140 -190 280 380"
      width={280}
      height={380}
      style={{ position: 'absolute', left: -140, top: -190 }}
    >
      <path d="M-115 -160L125 -163L127 157L102 175L-112 173Z" fill="#070b0b" />
      <path d={RAND} fill="#E9B628" />
      {/* Strahlen hinter dem Star */}
      <clipPath id="tour-rand">
        <path d={RAND} />
      </clipPath>
      <g clipPath="url(#tour-rand)">
        {Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((w) => (
          <path
            key={w}
            d={`M6 6L${Math.cos(w) * 330} ${Math.sin(w) * 330}L${Math.cos(w + 0.26) * 330} ${Math.sin(w + 0.26) * 330}Z`}
            fill="#d59a1d"
          />
        ))}
        <path d="M-130 84Q-40 72 30 80T130 78V180H-130Z" fill="#5a1c96" />
        <path d="M-130 84Q-40 72 30 80T130 78" fill="none" {...linie} strokeWidth={3} />
      </g>
      <g fontFamily="Blaka" textAnchor="middle">
        <text
          y={-122}
          fontSize={42}
          fill="#5a1c96"
          stroke="#f6eccb"
          strokeWidth={6}
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          Auf
        </text>
        <text
          y={-68}
          fontSize={70}
          fill="#5a1c96"
          stroke="#f6eccb"
          strokeWidth={6}
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          Tournee
        </text>
        <text x={-24} y={140} fontSize={58} fill="#f6eccb">
          Die Kuh
        </text>
      </g>
      <text x={-24} y={157} fontFamily="Alata" fontSize={9} textAnchor="middle" fill="#cdb7e6">
        mit Sickelzahn
      </text>
    </svg>
    <Element name="kuh-fein" zeit="tag" x={2} y={96} mass={0.62} />
    <Figur
      name="sickelzahn"
      ansicht="vorn"
      x={94}
      y={146}
      hoehe={hoeheVon('sickelzahn', 48)}
      pose={{
        oberarm_links: 118,
        unterarm_links: 30,
        gesicht: { strahlen: 1, winkel: 1 },
      }}
      frei
    />
    <svg
      viewBox="-140 -190 280 380"
      width={280}
      height={380}
      style={{ position: 'absolute', left: -140, top: -190 }}
    >
      <path d="M121 150L98 168L95 146Z" fill="#cfc7ab" {...linie} strokeWidth={2} />
      <path d={RAND} fill="none" {...linie} strokeWidth={4} />
      <path
        d="M-132 -152L-98 -180L-88 -166L-122 -138ZM96 -180L132 -156L122 -142L86 -166Z"
        fill="#c9c0a0"
        {...linie}
        strokeWidth={2.4}
      />
    </svg>
  </div>
);
