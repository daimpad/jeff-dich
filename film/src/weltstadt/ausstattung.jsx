import { useId } from 'react';
import { random } from 'remotion';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from './strich.js';

/* Fein gezeichnete Ausstattung der Geschichte „Weltstadt“: Bussitze, Fahrerpult, Tomatenpflanzen, Koffer */

const z = (n) => random(`ausstattung-${n}`);
const dunkler = (f, a = 0.3) => ton(f, L, a);
const heller = (f, a = 0.18) => ton(f, '#fff3d6', a);
const kontur = { ...strich, strokeWidth: 4 };
const fein = { ...duenn, strokeWidth: 2.2 };
const naht = (farbe) => ({
  fill: 'none',
  stroke: farbe,
  strokeWidth: 1.8,
  strokeDasharray: '6 5',
  strokeLinecap: 'round',
});

/* ---------- Bussitze ---------- */

const STOFF = '#6a2f86';
/** Sitzstoff wie in alten Linienbussen: kleine Rauten, Haken und Punkte, von Hand gesetzt */
const Stoffmuster = ({ id }) => (
  <pattern id={id} width={44} height={40} patternUnits="userSpaceOnUse">
    <rect width={44} height={40} fill={STOFF} />
    <path d="M9 3L16 11L9 19L2 11Z" fill="#8a49a8" />
    <path d="M9 7L12 11L9 15L6 11Z" fill="#E9B628" />
    <path d="M31 23L38 31L31 39L24 31Z" fill="#8a49a8" />
    <path d="M31 27L34 31L31 35L28 31Z" fill="#E42441" />
    <path
      d="M24 7l6 5l6 -6M4 28l5 5l6 -6"
      fill="none"
      stroke="#c9a4dc"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40 17h.1M20 22h.1M18 37h.1M42 38h.1"
      stroke="#3f9f9a"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </pattern>
);
/** Doppelsitz: gepolsterte Lehnen mit Kopfteil, Keder und Haltegriff, Rohrgestell. Mitte x, Boden 900 */
export const Bank = ({ x }) => {
  const id = `stoff${useId().replace(/\W/g, '')}`;
  return (
    <g transform={`translate(${x} 0)`}>
      <defs>
        <Stoffmuster id={id} />
      </defs>
      <path d="M-104 905Q0 890 116 905Q110 916 0 917Q-100 916 -104 905Z" fill="#33373a" />
      {/* Gestell */}
      {[
        ['#0b1113', 15],
        ['#8b9492', 8],
      ].map(([f, b]) => (
        <path
          key={f}
          d="M-78 850L-84 902M88 850L94 902M-80 880Q4 888 90 880M-96 902H-70M80 902H108"
          fill="none"
          stroke={f}
          strokeWidth={b}
          strokeLinecap="round"
        />
      ))}
      <path d="M-80 858L-83 884M86 858L90 884" stroke="#cfd6d2" strokeWidth={2.4} />
      {/* Haltegriffe oben an der Lehne */}
      {[-46, 52].map((g) => (
        <g key={g} fill="none" strokeLinecap="round">
          <path
            d={`M${g - 24} 632Q${g - 22} 610 ${g} 609Q${g + 23} 610 ${g + 24} 631`}
            stroke={L}
            strokeWidth={14}
          />
          <path
            d={`M${g - 24} 632Q${g - 22} 610 ${g} 609Q${g + 23} 610 ${g + 24} 631`}
            stroke="#E9B628"
            strokeWidth={7}
          />
          <path d={`M${g - 16} 615Q${g} 607 ${g + 12} 612`} stroke="#fbe6a4" strokeWidth={2.2} />
        </g>
      ))}
      {/* zwei Lehnen */}
      {[
        [-97, 3],
        [3, 103],
      ].map(([a, b], i) => {
        const m = (a + b) / 2;
        const form = `M${a + 3} 786Q${a - 5} 700 ${a + 8} 650Q${a + 14} 626 ${m} 624Q${b - 13} 626 ${b - 6} 650Q${b + 5} 700 ${b - 2} 786Z`;
        return (
          <g key={a}>
            <path d={form} fill={dunkler(STOFF, 0.45)} {...kontur} />
            <path
              d={`M${a + 11} 780Q${a + 5} 706 ${a + 16} 660Q${a + 22} 638 ${m} 636Q${b - 21} 638 ${b - 14} 660Q${b - 4} 706 ${b - 10} 780Z`}
              fill={`url(#${id})`}
              {...fein}
            />
            {/* Kopfteil aus Kunstleder */}
            <path
              d={`M${a + 14} 668Q${a + 17} 636 ${m} 634Q${b - 16} 636 ${b - 12} 668Q${m} 680 ${a + 14} 668Z`}
              fill="#3a2547"
              {...fein}
            />
            <path d={`M${a + 21} 662Q${m} 672 ${b - 19} 662`} {...naht('#a583b8')} />
            <path
              d={`M${a + 26} 645Q${m - 6} 639 ${m + 12} 641`}
              fill="none"
              stroke="#6b4b7e"
              strokeWidth={4}
              strokeLinecap="round"
            />
            {/* Schattenseite, Steppnähte, Falten */}
            <path
              d={`M${b - 26} 676Q${b - 16} 724 ${b - 26} 780H${b - 10}Q${b - 4} 706 ${b - 14} 668Z`}
              fill={dunkler(STOFF, 0.35)}
            />
            <path
              d={`M${a + 32} 676Q${a + 26} 726 ${a + 31} 778M${m + 16} 678Q${m + 22} 726 ${m + 17} 778`}
              {...naht('#c9a4dc')}
            />
            <path
              d={`M${a + 15} 764q10 -5 17 -2M${b - 14} 760q-9 -7 -17 -4${i ? `M${m - 10} 770q8 -6 18 -3` : ''}`}
              fill="none"
              stroke={dunkler(STOFF, 0.6)}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          </g>
        );
      })}
      {/* Sitzflächen */}
      {[
        [-110, 2],
        [4, 118],
      ].map(([a, b], i) => {
        const m = (a + b) / 2;
        return (
          <g key={a}>
            <path
              d={`M${a} 784Q${a + 4} 768 ${m} 766Q${b - 4} 767 ${b} 784Q${b + 8} 826 ${b - 2} 852Q${m} 866 ${a + 2} 854Q${a - 9} 826 ${a} 784Z`}
              fill={`url(#${id})`}
              {...kontur}
            />
            <path
              d={`M${a - 3} 826Q${m} 840 ${b + 3} 824Q${b + 4} 840 ${b - 2} 852Q${m} 866 ${a + 2} 854Q${a - 4} 842 ${a - 3} 826Z`}
              fill={dunkler(STOFF, 0.42)}
              {...fein}
            />
            <path d={`M${a + 4} 838Q${m} 851 ${b - 4} 836`} {...naht('#a583b8')} />
            <path
              d={`M${a + 12} 781Q${m - 10} 773 ${m + 14} 774`}
              fill="none"
              stroke="#a86bc6"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <path
              d={`M${a + 8} 804q12 4 18 0M${b - 10} 800q-10 5 -20 1`}
              fill="none"
              stroke={dunkler(STOFF, 0.6)}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            {i === 1 && x % 3 === 0 && (
              <path
                d={`M${m - 14} 796l18 -5l5 13l-19 5Z`}
                fill="#b8303f"
                {...fein}
                strokeWidth={1.6}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ---------- Fahrerpult ---------- */

const Anzeige = ({ x, y, r, zeiger }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#efe6cc" {...kontur} strokeWidth={3.4} />
    {Array.from({ length: 7 }, (_, i) => {
      const w = Math.PI * (0.85 + (i * 1.3) / 6);
      const [c, s] = [Math.cos(w), Math.sin(w)];
      return (
        <path
          key={i}
          d={`M${c * r * 0.62} ${s * r * 0.62}L${c * r * 0.82} ${s * r * 0.82}`}
          stroke={i > 4 ? '#E42441' : '#2b3034'}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
    })}
    <path
      transform={`rotate(${zeiger})`}
      d={`M0 0L0 ${-r * 0.66}`}
      stroke="#E42441"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <circle r={r * 0.14} fill={L} />
  </g>
);
/** Pult am Steuer, verdeckt die Beine des Fabelwesens; der Bus fährt nach rechts. t: Sekunden für die Zeiger */
export const Fahrerplatz = ({ x, t = 0 }) => (
  <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
    <g transform={`translate(${x} 0)`}>
      {/* Lenksäule und Lenkrad, fast von der Seite */}
      <path d="M112 770L190 676" fill="none" {...strich} strokeWidth={26} />
      <path d="M112 770L190 676" fill="none" stroke="#4c5254" strokeWidth={17} />
      <path
        d="M122 746L176 681"
        fill="none"
        stroke="#7d8688"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M150 606Q136 612 172 664T234 728Q246 722 210 668T150 606Z"
        fill="none"
        stroke={L}
        strokeWidth={21}
      />
      <path
        d="M150 606Q136 612 172 664T234 728Q246 722 210 668T150 606Z"
        fill="none"
        stroke="#3a4246"
        strokeWidth={13}
      />
      <path
        d="M150 606Q136 612 172 664T234 728"
        fill="none"
        stroke="#6d787c"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M164 624L212 694M176 678L214 660"
        stroke="#8b9492"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <circle cx={193} cy={669} r={10} fill="#E9B628" {...fein} />
      {/* Korpus */}
      <path
        d="M-150 764Q30 748 292 758Q306 900 300 1100H-154Q-142 910 -150 764Z"
        fill="#5d6a66"
        {...strich}
      />
      <path d="M196 756L292 758Q306 900 300 1100H214Q214 900 196 756Z" fill="#46524f" />
      <path
        d="M-138 806Q30 792 200 800M-138 1012Q40 1004 212 1010"
        fill="none"
        stroke="#39433f"
        strokeWidth={4}
      />
      <path d="M-136 812Q30 798 198 806" fill="none" stroke="#7f8d88" strokeWidth={3} />
      {/* Klappe mit Griff, Schrauben, Lüftung */}
      <path d="M-120 834Q-60 828 8 831L10 984Q-60 990 -122 986Z" fill="#52605c" {...fein} />
      <path
        d="M-114 842Q-60 836 0 839"
        fill="none"
        stroke="#7f8d88"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d="M-20 896v26" stroke={L} strokeWidth={13} strokeLinecap="round" />
      <path d="M-20 897v24" stroke="#b9bfb6" strokeWidth={6} strokeLinecap="round" />
      {[
        [-110, 848],
        [-4, 846],
        [-108, 972],
        [-2, 970],
        [186, 820],
        [198, 994],
      ].map(([a, b]) => (
        <g key={`${a}${b}`}>
          <circle cx={a} cy={b} r={5} fill="#8b9492" {...fein} strokeWidth={1.6} />
          <path d={`M${a - 3} ${b - 2}l6 4`} stroke={L} strokeWidth={1.6} />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M36 ${930 + i * 14}Q110 ${926 + i * 14} 186 ${929 + i * 14}`}
          fill="none"
          stroke="#1c2422"
          strokeWidth={6}
          strokeLinecap="round"
        />
      ))}
      {/* Fahrscheindrucker mit Papierstreifen */}
      <path d="M40 826L172 823L176 908L42 911Z" fill="#2b3034" {...kontur} />
      <path d="M52 836L128 834L129 862L53 864Z" fill="#9fb58a" {...fein} />
      <path d="M59 845h38M59 854h56" stroke="#2f4a35" strokeWidth={3} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={62 + (i % 3) * 24}
          cy={878 + Math.floor(i / 3) * 17}
          r={6}
          fill={['#E9B628', '#cfd6d2', '#E42441'][i % 3]}
          {...fein}
          strokeWidth={1.6}
        />
      ))}
      <path
        d="M136 868L166 867L170 950Q160 958 164 968L142 972Q146 958 138 950Z"
        fill="#f4ecd2"
        {...fein}
      />
      <path d="M142 888h20M143 900h16M144 912h20M145 924h12" stroke="#59605a" strokeWidth={2.6} />
      {/* Aufkleber */}
      <g transform="rotate(-5 -66 1046)">
        <path d="M-116 1026L-14 1022L-12 1066L-114 1070Z" fill="#E9B628" {...fein} />
        <text x={-64} y={1055} textAnchor="middle" fontFamily="Alata" fontSize={27} fill="#002808">
          Kein H,
        </text>
      </g>
      <g transform="rotate(3 50 1046)">
        <path d="M-4 1026L112 1024L114 1068L-2 1070Z" fill="#8300E9" {...fein} />
        <text x={55} y={1056} textAnchor="middle" fontFamily="Alata" fontSize={27} fill="#fff">
          kein Halt
        </text>
      </g>
      {/* Armaturenbrett obenauf */}
      <path
        d="M-160 764Q-158 738 -128 738L74 730Q90 716 116 716L270 722Q300 726 304 762Q306 778 288 778Q30 766 -146 784Q-162 782 -160 764Z"
        fill="#2f393b"
        {...strich}
      />
      <path d="M-150 768Q30 752 294 764" fill="none" stroke="#1a2123" strokeWidth={5} />
      <path
        d="M-124 746L70 738M126 724L262 729"
        fill="none"
        stroke="#5f6f72"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Anzeige x={252} y={722} r={23} zeiger={40 + 7 * Math.sin(t * 7)} />
      <Anzeige x={106} y={722} r={17} zeiger={-30 + 4 * Math.sin(t * 3)} />
      {['#E42441', '#E9B628', '#3f9f9a', '#E9B628'].map((f, i) => (
        <g key={i} transform={`translate(${-122 + i * 27} ${742 - i})`}>
          <path d="M-9 5L-8 -7Q0 -13 8 -7L9 4Z" fill={f} {...fein} />
          <path
            d="M-4 -6Q0 -8 3 -7"
            fill="none"
            stroke="#fff3d6"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Becher und Wackelhaltestelle */}
      <path
        d="M2 738L-3 700L35 698L31 737Q16 743 2 738Z"
        fill="#b8303f"
        {...kontur}
        strokeWidth={3.4}
      />
      <path d="M-3 701Q16 710 35 699Q17 692 -3 701Z" fill="#3a2418" {...fein} />
      <path d="M34 706Q52 706 47 721Q43 730 32 727" fill="none" stroke={L} strokeWidth={9} />
      <path d="M34 706Q52 706 47 721Q43 730 32 727" fill="none" stroke="#b8303f" strokeWidth={4} />
      <g transform={`rotate(${8 * Math.sin(t * 6)} 68 736)`}>
        <path d="M68 736V694" stroke={L} strokeWidth={8} strokeLinecap="round" />
        <path d="M68 734V696" stroke="#b9bfb6" strokeWidth={3.6} />
        <circle cx={68} cy={682} r={15} fill="#E9B628" {...kontur} strokeWidth={3} />
        <path
          d="M63 674v16M73 674v16M63 682h10"
          stroke="#1d3b24"
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      </g>
    </g>
  </svg>
);

/* ---------- Tomatenpflanzen ---------- */

const LAUB = ['#3E7A46', '#33683b', '#4b8a4c'];
/** Gefiedertes Tomatenblatt, wächst vom Nullpunkt nach rechts */
const Blatt = ({ x, y, dreh, g = 1, f = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${g} ${Math.abs(g)})`}>
    <path d="M0 0Q34 -8 66 3" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" />
    {[
      [20, -4, -62, 0.72],
      [22, -3, 58, 0.72],
      [42, -4, -48, 0.86],
      [44, -2, 50, 0.84],
      [62, 2, 4, 1.15],
    ].map(([a, b, w, m]) => (
      <g key={`${a}${w}`} transform={`translate(${a} ${b}) rotate(${w}) scale(${m})`}>
        <path
          d="M0 0Q3 -11 11 -11L14 -14L19 -11L24 -11L25 -7L34 -4L40 1L33 4L28 9L22 9L17 13L12 10Q4 10 0 0Z"
          fill={LAUB[f % 3]}
          {...fein}
        />
        <path d="M2 0L33 0Q28 9 22 9L17 13L12 10Q4 10 2 0Z" fill={dunkler(LAUB[f % 3], 0.24)} />
        <path
          d="M2 0L34 0M12 0l5 -7M20 0l5 -6M13 0l5 6M21 0l4 5"
          fill="none"
          stroke="#7fae62"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </g>
    ))}
    <path
      d="M0 0Q34 -8 64 3"
      fill="none"
      stroke="#5f9a4e"
      strokeWidth={3.2}
      strokeLinecap="round"
    />
  </g>
);
const Frucht = ({ x, y, r, reif = 1 }) => {
  const f = ['#8fae3f', '#d2352b', '#df6a2a'][reif];
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${-r}Q4 ${-r - 8} 1 ${-r - 14}`} fill="none" stroke={L} strokeWidth={6} />
      <path
        d={`M0 ${-r}Q4 ${-r - 8} 1 ${-r - 14}`}
        fill="none"
        stroke="#5f9a4e"
        strokeWidth={2.8}
      />
      <path
        d={`M${-r} 1Q${-r * 1.02} ${-r * 0.92} ${-r * 0.3} ${-r * 0.9}Q0 ${-r * 0.74} ${r * 0.32} ${-r * 0.9}Q${r * 1.06} ${-r * 0.9} ${r} 2Q${r * 0.92} ${r * 0.94} 0 ${r * 0.95}Q${-r * 0.94} ${r * 0.92} ${-r} 1Z`}
        fill={f}
        {...fein}
        strokeWidth={2.8}
      />
      <path
        d={`M${r * 0.45} ${-r * 0.82}Q${r * 1.06} ${-r * 0.8} ${r * 0.94} 2Q${r * 0.86} ${r * 0.88} 0 ${r * 0.88}Q${-r * 0.5} ${r * 0.86} ${-r * 0.72} ${r * 0.55}Q${r * 0.7} ${r * 0.7} ${r * 0.45} ${-r * 0.82}Z`}
        fill={dunkler(f, 0.26)}
      />
      <path
        d={`M${-r * 0.66} ${-r * 0.1}Q${-r * 0.62} ${-r * 0.5} ${-r * 0.36} ${-r * 0.58}`}
        fill="none"
        stroke={heller(f, 0.65)}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d={`M0 ${-r * 0.86}L${-r * 0.62} ${-r * 0.92}L${-r * 0.2} ${-r * 0.62}L${-r * 0.18} ${-r * 0.2}L${r * 0.1} ${-r * 0.6}L${r * 0.52} ${-r * 0.42}L${r * 0.3} ${-r * 0.78}L${r * 0.62} ${-r * 1.04}Z`}
        fill="#4b8a4c"
        {...fein}
        strokeWidth={1.8}
      />
    </g>
  );
};
/** Tomatenpflanze im Tontopf, steht auf 0/0; wiegen: Neigung in Grad */
export const Tomaten = ({ wiegen = 0, ...ort }) => (
  <Teil {...ort}>
    {/* Untersetzer und Topf */}
    <path d="M-40 -4L40 -5L36 6Q0 11 -35 6Z" fill="#74381f" {...kontur} />
    <path d="M-34 -58L34 -59L26 -2Q0 3 -26 -1Z" fill="#a5562f" {...kontur} />
    <path d="M12 -57L34 -59L26 -2L9 0Q16 -28 12 -57Z" fill="#7d3d22" />
    <path d="M-27 -44L-21 -8" stroke="#cf8352" strokeWidth={4} strokeLinecap="round" />
    <path
      d="M-31 -34Q0 -29 30 -35M-29 -29Q0 -24 29 -30"
      fill="none"
      stroke="#7a3a20"
      strokeWidth={2}
    />
    <path
      d="M-16 -20l6 3M-4 -12l5 -2M2 -42l7 2M-14 -46l5 1M16 -16l5 1"
      stroke="#d9a07a"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <path d="M22 -58L17 -44L21 -38L16 -29" fill="none" stroke={L} strokeWidth={2} />
    <path d="M-36 -72Q0 -82 37 -73Q20 -64 -34 -66Z" fill="#33231a" {...fein} />
    <path
      d="M-24 -73h.1M-12 -76h.1M12 -75h.1M24 -73h.1"
      stroke="#6b4b35"
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path d="M-40 -72Q0 -64 40 -73L38 -54Q0 -47 -39 -53Z" fill="#b86339" {...kontur} />
    <path d="M14 -68L40 -73L38 -54L12 -50Z" fill="#8f4627" />
    <path
      d="M-34 -65Q-14 -61 4 -62"
      fill="none"
      stroke="#dd9565"
      strokeWidth={3.4}
      strokeLinecap="round"
    />
    <g transform={`rotate(${wiegen} 0 -70)`}>
      {/* Stab mit Schnur, Trieb */}
      <path
        d="M4 -72Q-3 -160 7 -272"
        fill="none"
        stroke={L}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <path
        d="M4 -72Q-3 -160 7 -272"
        fill="none"
        stroke="#c9a468"
        strokeWidth={6.5}
        strokeLinecap="round"
      />
      <path d="M1 -120l5 2M0 -160l5 1M2 -200l5 -1M4 -240l5 0" stroke="#7a5a30" strokeWidth={2.4} />
      <Blatt x={2} y={-104} dreh={-8} g={0.78} f={1} />
      <Blatt x={-6} y={-150} dreh={192} g={0.98} f={1} />
      <Blatt x={6} y={-196} dreh={-22} g={0.94} f={1} />
      {[
        [L, 14],
        ['#3b7a3c', 8],
      ].map(([f, b]) => (
        <path
          key={f}
          d="M-4 -72Q20 -128 -7 -176Q-22 -220 4 -268Q8 -282 20 -288"
          fill="none"
          stroke={f}
          strokeWidth={b}
          strokeLinecap="round"
        />
      ))}
      <path
        d="M-3 -80Q17 -128 -10 -178Q-22 -216 -1 -260"
        fill="none"
        stroke="#77ad57"
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <path
        d="M-9 -186Q2 -178 12 -188M4 -128Q-2 -122 -4 -130"
        fill="none"
        stroke="#e6dcc0"
        strokeWidth={3.6}
      />
      <Blatt x={4} y={-140} dreh={14} g={0.96} f={0} />
      <Blatt x={-12} y={-208} dreh={170} g={0.9} f={2} />
      <Blatt x={2} y={-112} dreh={160} g={0.76} f={0} />
      <Blatt x={4} y={-248} dreh={-6} g={0.82} f={2} />
      <Blatt x={-2} y={-262} dreh={214} g={0.72} f={0} />
      <Blatt x={16} y={-284} dreh={-48} g={0.5} f={2} />
      {/* Blüten */}
      {[
        [-36, -250],
        [44, -276],
      ].map(([a, b]) => (
        <g key={a} transform={`translate(${a} ${b})`}>
          <path
            d="M0 -10L3 -3L10 -4L5 2L8 9L0 5L-8 9L-5 2L-10 -4L-3 -3Z"
            fill="#f2cf3a"
            {...fein}
            strokeWidth={1.8}
          />
          <circle r={2.6} fill="#c9801e" />
        </g>
      ))}
      <Frucht x={-37} y={-112} r={17} />
      <Frucht x={-17} y={-97} r={12} reif={2} />
      <Frucht x={41} y={-142} r={19} />
      <Frucht x={-42} y={-184} r={15} />
      <Frucht x={36} y={-216} r={14} reif={2} />
      <Frucht x={24} y={-98} r={14} />
      <Frucht x={-24} y={-228} r={9} reif={0} />
    </g>
  </Teil>
);

/* ---------- Koffer ---------- */

/** Reisekoffer aus Leder, steht auf 0/0: Kanten, Riemen mit Schnallen, Schlösser, Reiseaufkleber, Anhänger */
export const Koffer = ({ farbe = '#a5472f', ...ort }) => {
  const [d, h] = [dunkler(farbe), heller(farbe)];
  const leder = '#8a5a34';
  const form = 'M-52 -68Q-2 -74 53 -67Q57 -34 52 -5Q0 0 -53 -4Q-57 -36 -52 -68Z';
  return (
    <Teil {...ort}>
      <path d="M-58 1Q0 -6 60 1Q50 7 0 7Q-52 7 -58 1Z" fill="#14181a" />
      {/* Griff */}
      <path
        d="M-19 -72Q-20 -92 -8 -93Q0 -96 10 -93Q21 -92 19 -71"
        fill="none"
        stroke={L}
        strokeWidth={11}
        strokeLinecap="round"
      />
      <path
        d="M-19 -72Q-20 -92 -8 -93Q0 -96 10 -93Q21 -92 19 -71"
        fill="none"
        stroke={leder}
        strokeWidth={6}
      />
      <path
        d="M-9 -94Q0 -97 10 -94"
        fill="none"
        stroke="#c98f5c"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path d={form} fill={farbe} {...kontur} strokeWidth={3.6} />
      <path d="M36 -69L53 -67Q57 -34 52 -5L38 -3Q43 -36 36 -69Z" fill={d} />
      {/* Narbung, Kratzer, Deckelfuge */}
      {Array.from({ length: 22 }, (_, i) => (
        <path
          key={i}
          d={`M${-46 + 78 * z(`kx${i}`)} ${-60 + 50 * z(`ky${i}`)}l${3 + 4 * z(`kl${i}`)} ${-1 + 2 * z(`km${i}`)}`}
          stroke={i % 3 ? d : h}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      ))}
      <path d="M-54 -50Q0 -55 55 -49" fill="none" stroke={L} strokeWidth={2.6} />
      <path d="M-53 -47Q0 -52 40 -48" fill="none" stroke={h} strokeWidth={1.8} />
      <path
        d="M-46 -64Q-10 -69 20 -67"
        fill="none"
        stroke={h}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M-49 -61Q-52 -34 -49 -9Q0 -5 34 -8"
        {...naht(h)}
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      {/* Lederecken mit Nieten */}
      {[
        'M-52 -68L-36 -70Q-37 -58 -53 -54Z',
        'M53 -67L38 -69Q39 -58 55 -53Z',
        'M-53 -4L-37 -3Q-38 -15 -55 -19Z',
        'M52 -5L37 -3Q38 -15 55 -19Z',
      ].map((p) => (
        <path key={p} d={p} fill={leder} {...fein} />
      ))}
      <path
        d="M-46 -63h.1M47 -62h.1M-47 -10h.1M46 -11h.1"
        stroke="#e2c58a"
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      {/* Riemen */}
      {[-26, 23].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 5} -72L${x + 5} -73L${x + 6} -2L${x - 4} -2Z`}
            fill="#c9a468"
            {...fein}
          />
          <path
            d={`M${x - 2} -68L${x - 1} -6M${x + 2.5} -68L${x + 3.5} -6`}
            {...naht('#7a5a30')}
            strokeWidth={1.1}
            strokeDasharray="3 3"
          />
          <path
            d={`M${x - 8} -45L${x + 8} -46L${x + 9} -33L${x - 7} -32Z`}
            fill="none"
            stroke={L}
            strokeWidth={5.4}
            strokeLinejoin="round"
          />
          <path
            d={`M${x - 8} -45L${x + 8} -46L${x + 9} -33L${x - 7} -32Z`}
            fill="none"
            stroke="#E9B628"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path d={`M${x} -45L${x + 1} -35`} stroke={L} strokeWidth={2} />
          <path
            d={`M${x} -24h.1M${x} -17h.1`}
            stroke="#5b3f22"
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Schloss */}
      <path d="M-7 -55L7 -56L8 -44Q0 -39 -7 -43Z" fill="#E9B628" {...fein} strokeWidth={1.8} />
      <path d="M0 -51v5" stroke={L} strokeWidth={2.6} strokeLinecap="round" />
      {/* Aufkleber: Vulkan, Turm, Welle */}
      <g transform="translate(-1 -22) rotate(-7)">
        <circle r={11.5} fill="#002808" {...fein} strokeWidth={1.8} />
        <path d="M-8 6L-2.6 -4L2.4 -4L8 6Z" fill="#E9B628" />
        <path d="M-2.6 -4L-.6 1L.6 -2L2.4 -4Z" fill="#E42441" />
      </g>
      <g transform="translate(38 -26) rotate(8)">
        <path d="M-8 -12L8 -13L9 12L-7 13Z" fill="#efe6cc" {...fein} strokeWidth={1.8} />
        <path
          d="M-5 9Q-1 0 0 -9Q1 0 6 8M-3 3H3"
          fill="none"
          stroke="#8300E9"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(-42 -28) rotate(-4)">
        <path d="M-7 -9L7 -9L7 9L-7 9Z" fill="#3f9f9a" {...fein} strokeWidth={1.8} />
        <path
          d="M-5 3q2.500 -4 5 0t5 0M-5 -3q2.500 -4 5 0t5 0"
          fill="none"
          stroke="#fff"
          strokeWidth={1.8}
        />
      </g>
      {/* Anhänger am Griff */}
      <path d="M17 -82Q28 -80 30 -72" fill="none" stroke={L} strokeWidth={2.4} />
      <path d="M25 -73L34 -75L40 -58L30 -54Z" fill="#efe6cc" {...fein} strokeWidth={1.8} />
      <path d="M31 -67l4 -1M32 -62l4 -1" stroke="#59605a" strokeWidth={1.6} />
    </Teil>
  );
};
