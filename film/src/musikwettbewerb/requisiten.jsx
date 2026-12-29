import { useId } from 'react';
import { Flaeche } from '../danke-fuers-holz/helfer.jsx';

/* Requisiten der Geschichte „Musikwettbewerb“, gezeichnet um ihren Standpunkt oder ihre Mitte */

const L = '#0b1113';
const strich = { stroke: L, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

export const Teil = ({ x = 0, y = 0, dreh = 0, mass = 1, children }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${mass})`}>{children}</g>
  </Flaeche>
);

/** wort bleibt lesbar, von rest sind nur die ersten Buchstaben übrig; zeilen: die Parole steht ganz da, nur die Ecke fehlt */
const PLAKATE = [
  {
    grund: '#E9B628',
    schrift: '#002808',
    wort: 'KOMMT',
    gross: 29,
    rest: 'VORB',
    streifen: ['#8300E9'],
  },
  {
    grund: '#8300E9',
    schrift: '#f2ead2',
    wort: 'ALLE',
    gross: 46,
    rest: 'ZUSA',
    streifen: ['#E9B628'],
  },
  {
    grund: '#efe6cc',
    schrift: '#E42441',
    zeilen: [
      {
        y: -41,
        gross: 43,
        text: ['B', 'U', 'N', 'T'],
        farben: ['#c71f3a', '#b9560a', '#1d7a41', '#2c55a8'],
      },
      { y: -10, gross: 27, text: ['STATT'], farben: ['#0b1113'] },
      { y: 22, gross: 33, text: ['BRAUN'], farben: ['#6b3d14'] },
    ],
    streifen: ['#e4402f', '#ef8b2c', '#f0c93a', '#3f9b56', '#3563b0', '#7a3f9d'],
  },
  {
    grund: '#E42441',
    schrift: '#f2ead2',
    wort: 'LIEBE',
    gross: 41,
    rest: 'IST',
    streifen: ['#E9B628'],
  },
];
const ECKE = 'L60 30L50 41L52 53L38 60L34 74L20 85';
const RISS = 'L46 6L41 -2L30 14L18 12L13 29L0 33L4 48L-9 58L-6 72L-15 84';

/** Plakat, 120 × 168. Ein Wort ist lesbar, der Rest der Parole ist abgerissen; nur „Bunt statt Braun“ steht ganz da. */
export function Plakat({ art = 0, ...ort }) {
  const id = `plakat${useId().replace(/\W/g, '')}`;
  const p = PLAKATE[art % PLAKATE.length];
  const riss = p.zeilen ? ECKE : RISS;
  const form = `M-61 -83L-20 -86L58 -82L62 -10L58 2${riss}L-58 85L-62 20Z`;
  return (
    <Teil {...ort}>
      <path d={form} fill="#101613" transform="translate(5 7)" />
      <clipPath id={id}>
        <path d={form} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-70} y={-95} width={140} height={190} fill={p.grund} />
        <g fontFamily="Alata" fill={p.schrift} transform="rotate(-4)">
          {p.zeilen ? (
            p.zeilen.map(({ y, gross, text, farben }) => (
              <text
                key={y}
                y={y}
                fontSize={gross}
                textAnchor="middle"
                strokeWidth={gross * 0.035}
                strokeLinejoin="round"
              >
                {text.map((t, i) => (
                  <tspan key={t} fill={farben[i]} stroke={farben[i]}>
                    {t}
                  </tspan>
                ))}
              </text>
            ))
          ) : (
            <>
              <text x={0} y={-26} fontSize={p.gross} textAnchor="middle">
                {p.wort}
              </text>
              <text x={-53} y={16} fontSize={36}>
                {p.rest}
              </text>
            </>
          )}
        </g>
        {p.streifen.map((f, i) => {
          const h = 46 / p.streifen.length;
          return (
            <path
              key={f}
              d={`M-70 ${36 + i * h}L70 ${26 + i * h}V${27 + (i + 1) * h}L-70 ${37 + (i + 1) * h}Z`}
              fill={f}
            />
          );
        })}
        {/* Risskante: das helle Papier unter der Farbe */}
        <path d={`M58 2${riss}`} fill="none" stroke="#f7f1df" strokeWidth={9} />
      </g>
      <path d={form} fill="none" {...strich} strokeWidth={4 / Math.max(1, ort.mass ?? 1)} />
    </Teil>
  );
}

/** Butterbrot: zwei Scheiben Graubrot mit Käse, Gurke und Radieschen, oben rechts abgebissen. Mitte der Scheibe. haut: Farbe der Finger, die es halten. */
export const Butterbrot = ({ haut, ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-50 -20Q-62 -44 -34 -48Q0 -58 36 -48Q62 -42 50 -18L50 44Q0 54 -50 46Z"
      transform="translate(9 7) rotate(5)"
      fill="#6b4020"
      {...strich}
    />
    <path
      d="M-50 -20Q-64 -46 -34 -50Q-14 -56 4 -54Q2 -40 14 -38Q16 -24 30 -26Q36 -14 51 -18L50 44Q0 54 -50 46Z"
      fill="#7d4c25"
      {...strich}
    />
    <path
      d="M-41 -22Q-52 -40 -32 -42Q-14 -47 -4 -46Q-2 -34 8 -31Q12 -17 26 -18Q32 -8 42 -9L41 36Q0 45 -41 38Z"
      fill="#dcc08a"
    />
    {/* Käsescheibe mit Löchern, eine Ecke hängt über */}
    <path
      d="M-34 -26L-6 -34L6 -22L20 -10L36 -4L32 28L4 58L-36 30Z"
      fill="#f0bd2c"
      {...strich}
      strokeWidth={3}
    />
    {[
      [-24, 18, 5],
      [16, 34, 4],
      [24, 4, 4.5],
    ].map(([x, y, r]) => (
      <circle key={x} cx={x} cy={y} r={r} fill="#b98614" />
    ))}
    {[
      [-16, -8, '#8fc45c', '#dcedb4'],
      [4, 14, '#c9304a', '#f7ece6'],
      [-14, 32, '#8fc45c', '#dcedb4'],
    ].map(([x, y, rand, innen]) => (
      <g key={y} transform={`translate(${x} ${y})`}>
        <path
          d="M-12 0Q-12 -11 0 -11Q12 -11 12 0Q11 11 0 11Q-12 11 -12 0Z"
          fill={rand}
          {...strich}
          strokeWidth={2.5}
        />
        <path d="M-8 0Q-8 -7 0 -7Q8 -7 8 0Q7 7 0 7Q-8 7 -8 0Z" fill={innen} />
      </g>
    ))}
    {/* Fingerkuppen über der Kante: Das Brot liegt in der Hand, nicht davor */}
    {haut &&
      [
        [-34, 40, 14],
        [-12, 44, 4],
        [10, 44, -4],
      ].map(([x, y, w]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) rotate(${w})`}
          d="M-10 24L-10 -6Q-10 -18 0 -18Q10 -18 10 -6L10 24Z"
          fill={haut}
          {...strich}
        />
      ))}
  </Teil>
);

/** Krümel, die vom Mund fallen */
export const Kruemel = ({ x, y }) => (
  <Teil x={x} y={y}>
    {[
      [-14, 4],
      [3, 14],
      [16, 2],
      [-5, 26],
      [12, 30],
      [-18, 36],
    ].map(([a, b], i) => (
      <path
        key={i}
        d={`M${a} ${b}l5 -3l4 4l-3 5l-6 -1Z`}
        fill="#d3a45c"
        stroke={L}
        strokeWidth={1.6}
      />
    ))}
  </Teil>
);

/** Mikrofon am Ständer, Standpunkt unten, Kopf bei hoehe. */
export const Mikrostaender = ({ hoehe = 240, neige = 0, ...ort }) => (
  <Teil {...ort}>
    <path d={`M-34 0Q0 -14 34 0Z`} fill="#2a3036" {...strich} />
    <path
      d={`M0 -6L${neige} ${-hoehe + 18}`}
      fill="none"
      stroke={L}
      strokeWidth={13}
      strokeLinecap="round"
    />
    <path
      d={`M0 -6L${neige} ${-hoehe + 18}`}
      fill="none"
      stroke="#59636b"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <g transform={`translate(${neige} ${-hoehe})`}>
      <path d="M-9 2L9 2L6 34L-6 34Z" fill="#2a3036" {...strich} />
      <path
        d="M-16 -10Q-17 -28 0 -29Q17 -28 16 -10Q15 6 0 6Q-15 6 -16 -10Z"
        fill="#8c979c"
        {...strich}
      />
      <path
        d="M-16 -8Q0 -3 16 -8M-9 -25Q-3 -10 -7 4M9 -25Q3 -10 7 4"
        fill="none"
        stroke={L}
        strokeWidth={2}
      />
    </g>
  </Teil>
);

/** Der Scheinwerfer als eigenes Wesen: Stativ, Schwanenhals, Bügel, Kopf mit Linse als Auge. kopf: Drehpunkt, blick: Drehung. */
export function Scheinwerferwesen({
  x,
  y,
  mass = 1,
  kopf = [0, -420],
  blick = 0,
  lid = 0.55,
  gaehnt = false,
  stecker,
}) {
  const id = `lampe${useId().replace(/\W/g, '')}`;
  const [kx, ky] = kopf;
  const [hx, hy] = [kx, ky + 122];
  const hals = `M0 -92C${-kx * 0.25 - 70} ${hy * 0.45} ${hx - 96} ${hy * 0.72} ${hx} ${hy}`;
  const lider = -62 + lid * 62;
  const drehung = `rotate(${blick})${Math.cos((blick * Math.PI) / 180) < 0 ? ' scale(1 -1)' : ''}`;
  return (
    <Teil x={x} y={y} mass={mass}>
      {stecker && (
        <g fill="none" strokeLinecap="round">
          <path d={stecker} stroke={L} strokeWidth={13} />
          <path d={stecker} stroke="#363f45" strokeWidth={6} />
        </g>
      )}
      {/* Dreibein mit Gummifüßen, Schelle und Flügelschraube */}
      <path d="M-7 -40L7 -40L10 2L-10 2Z" fill="#151a1d" {...strich} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d="M4 -62L22 -60L98 -8L88 2L6 -40Z" fill="#2a3237" {...strich} />
          <path d="M12 -52L88 -3" stroke="#434e55" strokeWidth={3} strokeLinecap="round" />
          <path d="M82 -14Q98 -18 104 -6L104 5L80 5Z" fill="#111518" {...strich} />
        </g>
      ))}
      <path d="M-20 -104L20 -104L24 -46Q0 -38 -24 -46Z" fill="#232b30" {...strich} />
      <path d="M8 -102L20 -104L24 -46Q16 -43 9 -42Z" fill="#151a1d" />
      <path
        d="M-22 -84Q0 -76 22 -84M-23 -62Q0 -54 23 -62"
        fill="none"
        {...strich}
        strokeWidth={3}
      />
      <path d="M22 -78L38 -78" {...strich} strokeWidth={8} />
      <path d="M36 -92Q50 -94 48 -80Q50 -62 36 -64Z" fill="#c23b2a" {...strich} strokeWidth={3} />
      {/* Schwanenhals aus einzelnen Ringen, eine Seite im Licht */}
      <path d={hals} fill="none" stroke={L} strokeWidth={38} strokeLinecap="round" />
      <path d={hals} fill="none" stroke="#2a3237" strokeWidth={30} strokeLinecap="round" />
      <path
        d={hals}
        fill="none"
        stroke="#434e55"
        strokeWidth={6}
        strokeDasharray="8 6"
        transform="translate(-7 0)"
      />
      <path
        d={hals}
        fill="none"
        stroke="#1a2024"
        strokeWidth={9}
        strokeDasharray="8 6"
        transform="translate(9 0)"
      />
      <path d={hals} fill="none" stroke={L} strokeWidth={30} strokeDasharray="2.5 11.5" />
      <g transform={`translate(${kx} ${ky})`}>
        <path d="M-19 104L19 104L24 134Q0 142 -24 134Z" fill="#232b30" {...strich} />
        <g transform={drehung}>
          {/* Kabel und Rückwand */}
          <path
            d="M-86 22Q-122 26 -118 64Q-112 96 -72 92"
            fill="none"
            stroke={L}
            strokeWidth={13}
            strokeLinecap="round"
          />
          <path
            d="M-86 22Q-122 26 -118 64Q-112 96 -72 92"
            fill="none"
            stroke="#363f45"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path d="M-98 8L-78 6L-78 38L-96 36Z" fill="#111518" {...strich} />
          {/* hintere Torblenden */}
          <path d="M40 -84L74 -78L112 -126L46 -136Z" fill="#1a2024" {...strich} />
          <path d="M50 -90L74 -84L100 -118" fill="none" stroke="#363f45" strokeWidth={3} />
          {/* Gehäuse mit Kühlrippen, Lüftungsschlitzen, Nieten */}
          <path
            d="M-66 -54Q-88 -44 -88 0Q-88 44 -66 54L48 82Q20 0 48 -82Z"
            fill="#2a3237"
            {...strich}
          />
          <path d="M-86 14Q-84 46 -66 54L48 82Q36 46 34 12Q-30 26 -86 14Z" fill="#1d2327" />
          <path
            d="M-62 -50Q-20 -62 38 -76"
            fill="none"
            stroke="#5b666d"
            strokeWidth={4}
            strokeLinecap="round"
          />
          {[-64, -46, -28].map((a, k) => (
            <path
              key={a}
              d={`M${a} ${-56 - k * 5}Q${a - 20} 0 ${a} ${56 + k * 5}L${a + 8} ${57 + k * 5}Q${a - 11} 0 ${a + 8} ${-57 - k * 5}Z`}
              fill="#363f45"
              {...strich}
              strokeWidth={3}
            />
          ))}
          {[-44, -30, 36, 50].map((b) => (
            <path key={b} d={`M-4 ${b}L18 ${b * 1.06}`} {...strich} strokeWidth={5} />
          ))}
          {[
            [28, -66],
            [28, 66],
            [16, 0],
          ].map(([a, b]) => (
            <circle key={b} cx={a} cy={b} r={3.4} fill="#5b666d" stroke={L} strokeWidth={2} />
          ))}
          <path
            d="M-66 -54Q-88 -44 -88 0Q-88 44 -66 54L48 82Q20 0 48 -82Z"
            fill="none"
            {...strich}
          />
        </g>
        {/* Bügel mit Drehknopf */}
        <path d="M-11 0Q-13 60 -10 112L10 112Q13 60 11 0Z" fill="#363f45" {...strich} />
        <path d="M-4 22L-3 100" stroke="#5b666d" strokeWidth={4} strokeLinecap="round" />
        <circle r={20} fill="#232b30" {...strich} />
        <circle r={11} fill="#c23b2a" {...strich} strokeWidth={3} />
        <path d="M-6 -4L6 4" {...strich} strokeWidth={3} />
        <g transform={drehung}>
          {/* untere Torblende: beim Gähnen klappt sie als Unterkiefer auf */}
          <path
            d={gaehnt ? 'M42 82L76 84L88 148L28 146Z' : 'M40 84L74 78L112 118L50 134Z'}
            fill="#1a2024"
            {...strich}
          />
          <path
            d={gaehnt ? 'M46 90L72 91L80 138' : 'M50 90L74 85L100 114'}
            fill="none"
            stroke="#363f45"
            strokeWidth={3}
          />
          {/* Stirnring mit Scharnieren */}
          <path
            d="M48 -88Q92 -92 100 0Q92 92 48 88Q20 60 20 0Q20 -60 48 -88Z"
            fill="#434e55"
            {...strich}
          />
          <path d="M56 -74Q82 -72 88 0Q82 74 56 74Q32 52 32 0Q32 -52 56 -74Z" fill="#151a1d" />
          {[-1, 1].map((s) => (
            <path key={s} d={`M40 ${s * 80}L66 ${s * 86}`} stroke={L} strokeWidth={9} />
          ))}
          {/* Linse mit Ringen als Auge */}
          <clipPath id={id}>
            <ellipse cx={61} cy={-20} rx={25} ry={42} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x={30} y={-66} width={62} height={92} fill="#FFE9A8" />
            {[34, 25].map((r) => (
              <ellipse
                key={r}
                cx={62}
                cy={-18}
                rx={r * 0.6}
                ry={r}
                fill="none"
                stroke="#E9B628"
                strokeWidth={3}
              />
            ))}
            <ellipse cx={65} cy={-10} rx={9} ry={15} fill={L} />
            <circle cx={69} cy={-17} r={3.6} fill="#fff" />
            <path
              d={`M30 -70L92 -70L92 ${lider - 2}Q62 ${lider + 14} 30 ${lider}Z`}
              fill="#363f45"
              {...strich}
            />
            <path
              d={`M38 ${lider - 11}Q62 ${lider + 1} 84 ${lider - 12}`}
              fill="none"
              stroke="#232b30"
              strokeWidth={3}
            />
            <path d="M30 14Q62 2 92 14L92 30L30 30Z" fill="#2a3237" {...strich} strokeWidth={3} />
          </g>
          <ellipse cx={61} cy={-20} rx={25} ry={42} fill="none" {...strich} />
          {/* Mund */}
          {gaehnt ? (
            <g>
              <path
                d="M40 38Q60 22 82 38Q92 72 78 106Q60 118 42 106Q30 72 40 38Z"
                fill="#17100b"
                {...strich}
              />
              <path
                d="M39 88Q60 68 82 88Q80 104 76 107Q60 116 44 106Q38 98 39 88Z"
                fill="#c9304a"
              />
              <path d="M60 80L60 104" stroke="#8d1d33" strokeWidth={3} strokeLinecap="round" />
            </g>
          ) : (
            <path
              d="M44 48Q60 58 78 46"
              fill="none"
              stroke="#5b666d"
              strokeWidth={5}
              strokeLinecap="round"
            />
          )}
        </g>
      </g>
    </Teil>
  );
}

/** Lichtkegel vom Punkt von zum Bodenfleck bei nach. linse: halbe Öffnung der Lampe als Vektor. */
export const Kegel = ({
  von,
  nach,
  breite = 150,
  linse = [8, 0],
  farbe = '#FFE9A8',
  deckung = 0.3,
}) => (
  <Flaeche>
    <path
      d={`M${von[0] - linse[0]} ${von[1] - linse[1]}L${von[0] + linse[0]} ${von[1] + linse[1]}L${nach[0] + breite} ${nach[1]}A${breite} ${breite * 0.16} 0 0 1 ${nach[0] - breite} ${nach[1]}Z`}
      fill={farbe}
      opacity={deckung}
    />
    <ellipse
      cx={nach[0]}
      cy={nach[1]}
      rx={breite}
      ry={breite * 0.16}
      fill={farbe}
      opacity={deckung}
    />
  </Flaeche>
);

/** Gitarre ohne Saiten, Mitte des Körpers. */
export const LeereGitarre = (ort) => (
  <Teil {...ort}>
    <path
      d="M-9 -58L-7 -196L-15 -204L-13 -246L13 -248L15 -204L7 -196L9 -58Z"
      fill="#5b3a22"
      {...strich}
    />
    <path
      d="M-34 -66Q-62 -52 -50 -14Q-76 6 -72 44Q-62 88 0 88Q62 88 72 44Q76 6 50 -14Q62 -52 34 -66Q0 -76 -34 -66Z"
      fill="#efe9dc"
      {...strich}
    />
    <path d="M-72 44Q-62 88 0 88Q62 88 72 44Q50 70 0 70Q-50 70 -72 44Z" fill="#c9c0ab" />
    <circle cy={-4} r={21} fill={L} />
    <path d="M-26 44L26 44L22 54L-22 54Z" fill="#5b3a22" {...strich} />
  </Teil>
);

/** Lampenschirm für `traegt` am Schlagzeuger: deckt Haare, Ohren und Augen, Nase und Mund bleiben frei. */
export const Lampenschirm = () => (
  <g transform="translate(6 0) rotate(-3 0 80)">
    <path d="M-48 0Q2 -15 52 -2L104 140Q4 178 -98 142Z" fill="#E9B628" />
    <path d="M52 -2L104 140Q70 155 38 160L26 -9Z" fill="#b5861a" />
    <path d="M-26 -5L-52 154M0 -9L-4 162" fill="none" stroke="#b5861a" strokeWidth={3} />
    <path d="M-88 116Q4 150 95 114L104 140Q4 178 -98 142Z" fill="#c23b2a" />
    <path d="M-48 0Q2 -15 52 -2L104 140Q4 178 -98 142Z" fill="none" {...strich} />
    <path d="M-88 116Q4 150 95 114" fill="none" {...strich} strokeWidth={3} />
    <path d="M-48 0Q2 -15 52 -2Q4 11 -48 0Z" fill="#6f5210" {...strich} strokeWidth={3.5} />
    {Array.from({ length: 15 }, (_, k) => -91 + k * 13.4).map((a, k) => (
      <path
        key={a}
        d={`M${a} ${160 - ((a - 3) / 100) ** 2 * 17}l${k % 2 ? 1 : -1} ${12 + (k % 3)}`}
        stroke="#E9B628"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    ))}
    <path d="M78 150Q82 190 79 222" fill="none" stroke={L} strokeWidth={5} />
    <path d="M78 150Q82 190 79 222" fill="none" stroke="#f2ead2" strokeWidth={2.4} />
    <circle cx={79} cy={227} r={6} fill="#f2ead2" {...strich} strokeWidth={3} />
  </g>
);

/** Hut für `traegt` an der Sängerin: sitzt über der Stirn auf dem Haar, oben sticht eine Strähne durch. */
export const Hut = () => (
  <g transform="rotate(-4 -10 80)">
    <path
      d="M-26 -6Q-40 -28 -34 -48Q-22 -34 -18 -20Q-18 -44 -4 -58Q-4 -36 0 -22Q10 -36 24 -38Q12 -22 12 -4Z"
      fill="#CC4022"
      {...strich}
    />
    <path
      d="M-88 88Q-92 20 -72 2Q-52 -12 -30 -5L-22 6L-10 -4L0 7L10 -5Q38 -12 52 6Q70 26 66 88Q-10 112 -88 88Z"
      fill="#74502f"
      {...strich}
    />
    <path d="M30 -8Q46 -8 52 6Q70 26 66 88Q52 94 36 97Q46 40 30 -8Z" fill="#54371e" />
    <path d="M-60 8Q-44 26 -46 50" fill="none" {...strich} strokeWidth={3} />
    <path d="M-90 62Q-10 88 67 62L66 90Q-10 114 -88 90Z" fill="#E42441" {...strich} />
    <path d="M38 73Q54 69 67 62L66 90Q54 96 37 99Z" fill="#a3182e" />
    <path
      d="M-88 84Q-10 110 66 84Q104 78 122 66Q134 82 100 98Q-8 134 -124 100Q-158 86 -144 68Q-124 80 -88 84Z"
      fill="#74502f"
      {...strich}
    />
    <path
      d="M-124 100Q-150 90 -148 78Q-60 118 -8 116Q70 114 126 76Q126 88 100 98Q-8 134 -124 100Z"
      fill="#54371e"
    />
    <path
      d="M-88 84Q-10 110 66 84Q104 78 122 66Q134 82 100 98Q-8 134 -124 100Q-158 86 -144 68Q-124 80 -88 84Z"
      fill="none"
      {...strich}
    />
  </g>
);

/** Angeklebter Schnurrbart für `traegt` an der Sängerin: zwischen Nase und Oberlippe, im Dreiviertelblick. */
export const Schnurrbart = () => (
  <g transform="translate(8 158)">
    <path
      d="M1 -5Q-10 -10 -20 -3Q-29 3 -39 -5Q-37 9 -23 10Q-9 11 1 3Q8 9 17 8Q28 6 30 -6Q23 1 16 -4Q8 -9 1 -5Z"
      fill="#17100b"
      {...strich}
      strokeWidth={2}
    />
    <path
      d="M-32 2Q-20 5 -8 -2M24 1Q16 4 8 -2"
      fill="none"
      stroke="#4a3a2c"
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </g>
);

/** Rückkopplung: wellige Ringe um das Mikrofon und das Pfeifen als Schriftzug. */
export const Rueckkopplung = (ort) => {
  const welle = (r, k) =>
    Array.from({ length: 73 }, (_, i) => {
      const w = (i / 72) * 2 * Math.PI;
      const q = r + Math.sin(w * 14 + k) * r * 0.055;
      return `${i ? 'L' : 'M'}${(q * Math.cos(w)).toFixed(1)} ${(q * Math.sin(w)).toFixed(1)}`;
    }).join('');
  return (
    <Teil {...ort}>
      {[34, 56, 82, 112].map((r, k) => (
        <path
          key={r}
          d={welle(r, k)}
          fill="none"
          stroke={['#E9B628', '#cf9f1f', '#a87f17', '#7f6011'][k]}
          strokeWidth={5 - k}
        />
      ))}
      <g fontFamily="Alata" fill="#E9B628" stroke={L} strokeWidth={5} paintOrder="stroke">
        {[...'fiiiiep'].map((b, i) => (
          <text
            key={i}
            x={-262 + i * 21}
            y={14 - Math.sin(i * 1.1) * 9}
            fontSize={34 + i * 3}
            strokeLinejoin="round"
          >
            {b}
          </text>
        ))}
      </g>
    </Teil>
  );
};

const BRILLEN = {
  // Gemessen am neutralen Kopf von vorn, 800 Punkte auf 300 Einheiten: Bügel, Steg, zwei Gläser, zwei Glanzflächen
  schlagzeuger: [
    'M464 345L524 361L522 375L466 364Z',
    'M342 360Q354 350 366 359L366 374Q354 365 344 376Z',
    'M283 349L347 355Q351 392 338 409Q312 420 294 405Q283 380 283 349Z',
    'M360 355L470 342Q473 388 452 409Q412 425 378 409Q361 388 360 355Z',
    'M297 361L315 363L300 388Z',
    'M384 364L414 360L388 394Z',
  ],
  gitarrist: [
    'M356 350L292 350L292 365L356 372Z',
    'M460 374Q472 368 484 378L483 393Q472 383 460 390Z',
    'M349 349L466 367Q468 412 447 432Q406 441 371 421Q350 397 349 349Z',
    'M479 371L556 382Q556 418 542 437Q514 447 492 431Q479 408 479 371Z',
    'M364 362L396 367L370 400Z',
    'M492 383L512 386L496 412Z',
  ],
};
/** Sonnenbrille für `traegt` an <Figur>, im Dreiviertelblick der jeweiligen Figur */
export const Sonnenbrille = ({ figur }) => (
  <g transform="translate(-150 0) scale(0.375)">
    {BRILLEN[figur].map((d, i) => (
      <path
        key={d}
        d={d}
        fill={i < 4 ? '#101417' : '#59636b'}
        {...(i < 4 && strich)}
        strokeWidth={5}
      />
    ))}
  </g>
);

export const Jacke = ({ farbe = '#7b2434', schatten = '#54172a', ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-14 -6Q0 8 14 -6L46 12L62 96L42 102L36 62L40 136L-40 138L-36 62L-44 102L-62 94L-46 12Z"
      fill={farbe}
      {...strich}
    />
    <path d="M14 -6L46 12L62 96L42 102L36 62L40 136L10 137Z" fill={schatten} />
    <path d="M0 4L2 136M-14 -6Q0 8 14 -6" fill="none" {...strich} strokeWidth={3} />
  </Teil>
);

export const Besen = (ort) => (
  <Teil {...ort}>
    <path d="M-5 -330L5 -330L6 -76L-6 -76Z" fill="#9a6b3a" {...strich} />
    <path d="M-20 -84L20 -84L42 -4L20 2L4 -2L-14 3L-42 -3Z" fill="#c79a45" {...strich} />
    <path
      d="M-10 -70L-20 -8M4 -70L4 -10M14 -70L26 -10M-24 -66L24 -66"
      fill="none"
      stroke="#7a5820"
      strokeWidth={4}
    />
  </Teil>
);

const Laecheln = () => (
  <g>
    {/* Sickelzahns Bildnis als Relief: Haartolle, geschlossene Augen, Zähne */}
    <path
      d="M-30 0Q-30 -32 0 -32Q30 -32 30 0Q28 34 0 38Q-28 34 -30 0Z"
      fill="#f3cf5c"
      {...strich}
      strokeWidth={3}
    />
    <path
      d="M-31 -6Q-36 -38 -4 -42Q30 -46 33 -8Q22 -24 4 -22Q-16 -20 -31 -6Z"
      fill="#c8951f"
      {...strich}
      strokeWidth={3}
    />
    <path d="M-20 0Q-13 -7 -6 0M6 0Q13 -7 20 0" fill="none" {...strich} strokeWidth={3.5} />
    <path
      d="M-18 13Q0 18 18 13Q12 30 0 30Q-12 30 -18 13Z"
      fill="#f7f4ea"
      {...strich}
      strokeWidth={3}
    />
  </g>
);

/** Pokal, Standfuß im Nullpunkt, mit Sickelzahns Bildnis. */
export const Pokal = (ort) => (
  <Teil {...ort}>
    <Kelch />
    <g transform="translate(0 -110)">
      <Laecheln />
    </g>
  </Teil>
);

function Kelch() {
  return (
    <g>
      {[-1, 1].map((s) =>
        [
          [L, 20],
          ['#E9B628', 11],
        ].map(([farbe, breite]) => (
          <path
            key={s + farbe}
            d={`M${s * 50} -152Q${s * 104} -160 ${s * 96} -118Q${s * 84} -82 ${s * 38} -80`}
            fill="none"
            stroke={farbe}
            strokeWidth={breite}
            strokeLinecap="round"
          />
        )),
      )}
      <path
        d="M-32 0L-28 -18L-10 -24L-10 -44Q-54 -58 -58 -112L-64 -176L64 -176L58 -112Q54 -58 10 -44L10 -24L28 -18L32 0Z"
        fill="#E9B628"
        {...strich}
      />
      <path
        d="M64 -176L58 -112Q54 -58 10 -44L10 -24L28 -18L32 0L10 0L0 -40Q34 -66 38 -112L40 -176Z"
        fill="#b5861a"
      />
      <path d="M-68 -186L68 -186L64 -168L-64 -168Z" fill="#f3cf5c" {...strich} />
      <path d="M-10 -34L10 -34" {...strich} />
    </g>
  );
}

/**
 * Der Pokal als Kuhglocke: kopfüber am Halsband. Nullpunkt ist die Aufhängung am Halsband, nach unten hängen
 * Lasche, Ring, Kelch und Klöppel. pendel: Ausschlag in Grad, der Klöppel schwingt weiter aus.
 */
export const Pokalglocke = ({ pendel = 0, ...ort }) => (
  <Teil {...ort}>
    <g transform={`rotate(${pendel})`}>
      {/* Klöppel hinter dem Rand */}
      <g transform={`translate(0 150) rotate(${pendel * 1.4})`}>
        <path d="M0 0L0 92" stroke={L} strokeWidth={14} />
        <path d="M0 0L0 92" stroke="#59636b" strokeWidth={7} />
        <path
          d="M-17 96Q-16 78 0 78Q17 78 17 96Q16 114 0 114Q-17 114 -17 96Z"
          fill="#59636b"
          {...strich}
        />
      </g>
      <g transform="translate(0 44) rotate(180)">
        <Kelch />
      </g>
      <g transform="translate(0 150)">
        <Laecheln />
      </g>
      {/* Ein Stahlring hält den Fuß an einer Lasche aus dem Leder des Halsbands */}
      <circle cy={34} r={17} fill="none" stroke={L} strokeWidth={15} />
      <circle cy={34} r={17} fill="none" stroke="#8c979c" strokeWidth={7} />
      <path d="M-20 -34L20 -34L17 26Q0 36 -17 26Z" fill="#24212a" {...strich} />
      <circle cy={4} r={7} fill="#b9bfc2" {...strich} strokeWidth={3} />
    </g>
  </Teil>
);

/** Kleisterspur: nasse, unregelmäßige Bahn an der Wand */
export const Kleister = ({ breite = 300, hoehe = 90, ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M0 0Q${breite * 0.3} -14 ${breite * 0.55} 2T${breite} -4L${breite + 8} ${hoehe * 0.8}Q${breite * 0.86} ${hoehe * 0.9} ${breite * 0.84} ${hoehe * 1.35}Q${breite * 0.8} ${hoehe * 1.45} ${breite * 0.77} ${hoehe * 0.95}L${breite * 0.45} ${hoehe}Q${breite * 0.42} ${hoehe * 1.7} ${breite * 0.37} ${hoehe}L${breite * 0.16} ${hoehe * 0.94}Q${breite * 0.13} ${hoehe * 1.3} ${breite * 0.09} ${hoehe * 0.92}L-6 ${hoehe * 0.86}Z`}
      fill="#a9b287"
      stroke={L}
      strokeWidth={3}
    />
    <path
      d={`M${breite * 0.08} ${hoehe * 0.2}L${breite * 0.5} ${hoehe * 0.24}M${breite * 0.3} ${hoehe * 0.5}L${breite * 0.9} ${hoehe * 0.46}`}
      stroke="#f7f9e2"
      strokeWidth={6}
      strokeLinecap="round"
    />
  </Teil>
);

/** Selbst gemaltes Herz auf Pappe */
export const Pappherz = ({ farbe = '#E42441', ...ort }) => (
  <Teil {...ort}>
    <path d="M-5 30L5 30L6 110L-6 110Z" fill="#9a6b3a" {...strich} />
    <path
      d="M0 46Q-60 8 -52 -28Q-40 -58 -2 -30Q34 -60 52 -30Q62 6 0 46Z"
      fill={farbe}
      {...strich}
    />
    <path
      d="M0 46Q62 6 52 -30Q46 -42 36 -44Q42 -4 0 46Z"
      style={{ fill: `color-mix(in srgb, ${farbe} 72%, ${L})` }}
    />
  </Teil>
);

/** Haare des Wollfussels, bei jedem Bau dieselben: außen abstehend, innen kurze Striche wie im Fell des Muffs */
const FASERN = Array.from({ length: 118 }, (_, i) => {
  const zufall = (k) => {
    const v = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  const z = (v) => v.toFixed(1);
  const aussen = i < 62;
  const winkel = i * 2.39996;
  const r = aussen ? 13 + zufall(1) * 3 : 13.5 * Math.sqrt(zufall(1));
  const [x, y] = [Math.cos(winkel) * r * 1.3, Math.sin(winkel) * r * 0.92];
  const dreh = winkel + (aussen ? 0.5 : 1.2) * (zufall(2) > 0.35 ? 1 : -1) * (0.4 + zufall(3));
  const lang = aussen ? 5 + zufall(4) * 7 : 4 + zufall(4) * 4;
  const [c, d] = [Math.cos(dreh) * lang, Math.sin(dreh) * lang];
  return {
    d: `M${z(x)} ${z(y)}q${z(c * 0.6 - d * 0.25)} ${z(d * 0.6 + c * 0.25)} ${z(c)} ${z(d)}`,
    farbe: aussen ? '#b4b6ae' : ['#d5d6cf', '#7d7f78', '#c3c5bd'][i % 3],
  };
});
/** Wollfussel: kleine, luftige Flocke aus feinen Haaren, ohne dicken Umriss */
export const Fussel = (ort) => (
  <Teil {...ort}>
    <path
      d="M-19 2Q-22 -8 -13 -11Q-6 -17 3 -14Q14 -16 18 -7Q23 1 16 8Q8 15 -2 12Q-14 14 -19 2Z"
      fill="#a0a29a"
    />
    <path d="M-19 3Q-4 10 18 2Q18 7 14 9Q6 14 -2 12Q-14 13 -19 3Z" fill="#8d8f87" />
    <g fill="none" strokeLinecap="round" strokeWidth={0.8}>
      {FASERN.map(({ d, farbe }) => (
        <path key={d} d={d} stroke={farbe} />
      ))}
      <path
        d="M15 -9Q26 -20 31 -11Q33 -4 27 -5M-17 -7Q-28 -14 -30 -5M4 12Q10 22 19 18"
        stroke="#c3c5bd"
        strokeWidth={0.9}
      />
    </g>
  </Teil>
);

/** Zackenkranz um den Brief; unten schließt er mit der Kante ab, auf der der Brief steht */
const zacken = (aussen, innen) => {
  const n = 23;
  const punkte = Array.from({ length: n * 2 + 1 }, (_, i) => {
    const w = Math.PI * (1.08 - (1.16 * i) / (n * 2));
    const r = (i % 2 ? aussen * (1 - ((i * 5) % 3) * 0.09) : innen) * (1 + 0.12 * Math.sin(w));
    return `${(Math.cos(w) * r).toFixed(1)} ${Math.min(108, 30 - Math.sin(w) * r).toFixed(1)}`;
  });
  return `M${punkte.join('L')}L70 108L-70 108Z`;
};
/** Aufgeklappter Brief mit strahlendem Bildnis: fester Zackenkranz, außen einzelne Strahlen */
export const Strahlebrief = ({ children, ...ort }) => (
  <Teil {...ort}>
    {Array.from({ length: 7 }, (_, i) => -51 + i * 17).map((w, i) => (
      <path
        key={w}
        transform={`translate(0 30) rotate(${w})`}
        d={`M-6 -268L6 -268L0 ${i % 2 ? -330 : -380}Z`}
        fill="#E9B628"
      />
    ))}
    <path d={zacken(236, 168)} fill="#E9B628" {...strich} />
    <path d={zacken(190, 138)} fill="#FFF0BC" />
    <path d="M-70 -96L70 -100L74 64L-72 66Z" fill="#f7f1dc" {...strich} />
    <path d="M-72 66L74 64L66 108L-66 110Z" fill="#cfc4a2" {...strich} />
    <path d="M-52 40L50 38M-52 52L20 51" stroke="#8d8570" strokeWidth={5} strokeLinecap="round" />
    {children}
  </Teil>
);

export const Stecker = (ort) => (
  <Teil {...ort}>
    <path d="M-22 -14L14 -14L22 -8L22 8L14 14L-22 14Z" fill="#2f373d" {...strich} />
    <path d="M22 -7L42 -7M22 7L42 7" {...strich} strokeWidth={6} />
  </Teil>
);

/** Musiknoten, keine Zickzacklinien */
export const Noten = ({ farbe = '#E9B628', ...ort }) => (
  <Teil {...ort}>
    {[
      [0, 0, -8],
      [62, -44, 10],
      [-58, -52, 14],
    ].map(([a, b, w], i) => (
      <g key={i} transform={`translate(${a} ${b}) rotate(${w})`}>
        <ellipse cx={-6} cy={14} rx={12} ry={9} fill={farbe} {...strich} strokeWidth={3} />
        <path
          d="M5 14L5 -28Q18 -24 20 -8"
          fill="none"
          stroke={L}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d="M5 14L5 -28Q18 -24 20 -8"
          fill="none"
          stroke={farbe}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    ))}
  </Teil>
);

/** Blatt, das aus den Händen bis auf den Boden hängt; Nullpunkt oben in der Mitte. lauf: so viele Zeilen ist es schon durch die Hände gelaufen; ecke: so weit steht die linke obere Ecke vor */
export const Haengebahn = ({ breite = 96, laenge = 330, offen, lauf = 0, ecke = 0, ...ort }) => {
  const b = breite / 2;
  // offen: Das Blatt läuft unten weiter, dort bleibt es gerade und ohne Kante
  const unten = offen ? `L${-b + ecke / 2} ${laenge}` : `Q0 ${laenge + 16} ${-b + 4} ${laenge - 4}`;
  const form = offen
    ? `M${-b - ecke} 4L${b} -2Q${b + 5} ${laenge * 0.4} ${b} ${laenge}${unten}Q${-b - 5} ${laenge * 0.6} ${-b - ecke} 4`
    : `M${-b} 4L${b} -2Q${b + 5} ${laenge * 0.4} ${b - 2} ${laenge * 0.7}T${b + 8} ${laenge}${unten}Q${-b - 6} ${laenge * 0.6} ${-b} 4`;
  return (
    <Teil {...ort}>
      <path d={`${form}Z`} fill="#efe6cc" />
      <path
        d={offen ? form.replace(unten, `M${-b + ecke / 2} ${laenge}`) : `${form}Z`}
        fill="none"
        {...strich}
        strokeWidth={3}
      />
      {Array.from({ length: Math.floor((laenge - 30) / 15) }, (_, i) => {
        const y = (i + (lauf % 1)) * 15;
        const nummer = i - Math.floor(lauf);
        return (
          <path
            key={nummer}
            d={`M${-b + 13} ${22 + y}L${b - 13 - ((((nummer * 7) % 4) + 4) % 4) * 9} ${20 + y}`}
            stroke="#8d8570"
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        );
      })}
    </Teil>
  );
};

/** Finger, der über eine Blattkante herabhängt: oben der Knöchel, in der Mitte das Gelenk, unten die Kuppe */
const Finger = ({ x, y, lang, breit, dreh, farben, rand }) => {
  const b = breit / 2;
  const form =
    `M${-b} ${lang * 0.2}Q${-b * 0.96} ${-b * 0.5} 0 ${-b * 0.62}Q${b * 0.96} ${-b * 0.5} ${b} ${lang * 0.2}` +
    `Q${b * 0.9} ${lang * 0.36} ${b * 0.98} ${lang * 0.5}L${b * 0.82} ${lang * 0.84}Q${b * 0.6} ${lang} 0 ${lang}` +
    `Q${-b * 0.6} ${lang} ${-b * 0.82} ${lang * 0.84}L${-b * 0.98} ${lang * 0.5}Q${-b * 0.9} ${lang * 0.36} ${-b} ${lang * 0.2}Z`;
  const naht = { fill: 'none', stroke: L, strokeLinecap: 'round' };
  return (
    <g transform={`translate(${x} ${y}) rotate(${dreh})`}>
      <path d={form} fill={farben.haut} />
      <path
        d={`M${b * 0.42} ${-b * 0.6}Q${b * 0.96} ${-b * 0.5} ${b} ${lang * 0.2}Q${b * 0.9} ${lang * 0.36} ${b * 0.98} ${lang * 0.5}L${b * 0.82} ${lang * 0.84}Q${b * 0.6} ${lang} ${b * 0.1} ${lang}Q${b * 0.5} ${lang * 0.8} ${b * 0.5} ${lang * 0.5}Q${b * 0.4} ${lang * 0.2} ${b * 0.42} ${-b * 0.6}Z`}
        fill={farben.dunkel}
      />
      {rand && (
        <path
          d={`M${-b * 0.96} ${lang * 0.18}Q${-b * 0.8} ${-b * 0.4} 0 ${-b * 0.6}Q${-b * 0.5} ${-b * 0.05} ${-b * 0.6} ${lang * 0.24}Q${-b * 0.58} ${lang * 0.5} ${-b * 0.78} ${lang * 0.7}L${-b * 0.94} ${lang * 0.5}Q${-b * 0.84} ${lang * 0.36} ${-b * 0.96} ${lang * 0.18}Z`}
          fill={farben.licht}
        />
      )}
      <path
        d={`M${-b * 0.44} ${lang * 0.74}Q0 ${lang * 0.64} ${b * 0.44} ${lang * 0.74}L${b * 0.36} ${lang * 0.92}Q0 ${lang * 0.99} ${-b * 0.36} ${lang * 0.92}Z`}
        fill={farben.nagel}
        stroke={L}
        strokeWidth={0.55}
        strokeLinejoin="round"
      />
      <path
        d={`M${-b * 0.5} ${lang * 0.4}Q0 ${lang * 0.36} ${b * 0.5} ${lang * 0.41}M${-b * 0.36} ${lang * 0.46}Q0 ${lang * 0.43} ${b * 0.34} ${lang * 0.46}`}
        {...naht}
        strokeWidth={0.6}
      />
      <path d={form} {...naht} strokeWidth={1.15} strokeLinejoin="round" />
    </g>
  );
};

/** Haut im Kneipenlicht: Grundton, Schattenton, Lichtrand und Nagel */
export const GRUEN = { haut: '#6DBB44', dunkel: '#579636', licht: '#C0B441', nagel: '#A9D889' };

/**
 * Hand, die ein Blatt von hinten an der Oberkante hält; Nullpunkt auf der Kante. Zwei Teile, damit das Blatt dazwischen liegt:
 * hinten der Handrücken, sonst die vier Finger, die nach vorn über die Kante greifen. seite 1: Zeigefinger rechts im Bild.
 */
export const Griff = ({ hinten, seite = 1, farben = GRUEN, ...ort }) => (
  <Teil {...ort}>
    {hinten ? (
      <g transform={`scale(${seite} 1)`}>
        <path
          d="M-8 28Q-13 15 -12 5Q-9 1 -2 0L8 0Q12 3 11 10Q8 19 7 28Z"
          fill={farben.haut}
          stroke={L}
          strokeWidth={1.35}
          strokeLinejoin="round"
        />
      </g>
    ) : (
      // kleiner Finger außen, Mittelfinger am längsten
      [
        [-9.4, 1.4, 10.6, 6.2, 9],
        [-4, -0.4, 14.2, 7, 4],
        [2, -1.4, 15.8, 7.2, 0],
        [8, -0.6, 13.6, 7.1, -5],
      ].map(([x, y, lang, breit, dreh]) => (
        <Finger
          key={x}
          x={x * seite}
          y={y}
          lang={lang}
          breit={breit}
          dreh={dreh * seite}
          farben={farben}
          rand={seite === 1 ? x === -9.4 : x === 8}
        />
      ))
    )}
  </Teil>
);

/* Schlagzeug: feine Kanten wie die Bassdrum aus der Bibliothek */
const kante = { ...strich, strokeWidth: 2.2 };
const LACK = { hell: '#c65a43', mitte: '#a5301b', dunkel: '#641f16', tief: '#3a1613' };
const STAHL = { hell: '#b3b4a5', mitte: '#59676a', dunkel: '#3a4447' };

/** Rohr mit Kontur, Licht auf einer Seite */
const Rohr = ({ d, dicke = 6 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={L} strokeWidth={dicke + 4} />
    <path d={d} stroke={STAHL.mitte} strokeWidth={dicke} />
    <path
      d={d}
      stroke={STAHL.hell}
      strokeWidth={dicke * 0.26}
      transform={`translate(${dicke * 0.2} 0)`}
    />
  </g>
);
/** Schelle oder Gelenk am Rohr */
const Schelle = ({ x = 0, y, b = 15, h = 11 }) => (
  <path
    d={`M${x - b / 2} ${y - h / 2}L${x + b / 2} ${y - h / 2 + 1}L${x + b / 2 - 1} ${y + h / 2}L${x - b / 2 + 1} ${y + h / 2}Z`}
    fill={STAHL.dunkel}
    {...kante}
  />
);

/** Becken am Ständer, Standpunkt unten */
export const Becken = ({ hoehe = 230, neige = 8, ...ort }) => (
  <Teil {...ort}>
    <Rohr d="M0 -58L-42 -3" dicke={5} />
    <Rohr d="M0 -58L42 -3" dicke={5} />
    <Rohr d="M0 -30L-21 -29M0 -30L21 -29" dicke={3} />
    <Rohr d={`M0 -8L0 ${-hoehe * 0.55}`} dicke={7} />
    <Rohr d={`M0 ${-hoehe * 0.55}L0 ${-hoehe}`} dicke={4.5} />
    {[-42, 42].map((x) => (
      <path key={x} d={`M${x - 7} 0L${x - 5} -7L${x + 5} -7L${x + 7} 0Z`} fill={L} {...kante} />
    ))}
    <Schelle y={-58} />
    <Schelle y={-hoehe * 0.55} />
    <path
      d={`M9 ${-hoehe * 0.55 - 2}L15 ${-hoehe * 0.55 - 5}L15 ${-hoehe * 0.55 + 3}Z`}
      fill={STAHL.mitte}
      {...kante}
    />
    <g transform={`translate(0 ${-hoehe}) rotate(${neige})`}>
      {/* Unterseite, darauf der flache Teller mit Kuppe */}
      <path d="M-84 1Q-40 15 0 15Q40 15 84 1Q40 7 0 7Q-40 7 -84 1Z" fill="#6d4c1c" {...kante} />
      <path
        d="M-84 1Q-44 -9 -17 -11Q-13 -21 0 -21Q13 -21 17 -11Q44 -9 84 1Q42 9 0 9Q-42 9 -84 1Z"
        fill="#c1913c"
        {...kante}
      />
      <path d="M-84 1Q-42 9 0 9Q42 9 84 1Q42 5 -4 4Q-46 4 -84 1Z" fill="#8f6726" />
      <path d="M14 -9Q42 -7 66 -1Q38 -2 12 -5Z" fill="#ecce7c" />
      <path d="M1 -19Q10 -18 13 -11Q6 -12 -1 -12Z" fill="#ecce7c" />
      <path
        d="M-62 -2Q-34 -7 -18 -7M-50 2Q-20 -3 -6 -3M22 0Q40 1 56 0"
        fill="none"
        stroke="#7d5a1f"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <path d="M-5 -20L-4 -27L4 -27L5 -20Z" fill={L} />
      <path d="M-9 -33L-2 -30L2 -30L9 -33L7 -26L-7 -26Z" fill={STAHL.hell} {...kante} />
    </g>
  </Teil>
);

/** Trommel mit Fell oben, Standpunkt unten */
export const Standtrommel = ({ breite = 100, hoehe = 90, ...ort }) => {
  const b = breite / 2;
  const k = b * 0.24;
  const unten = -20;
  // Punkt auf der vorderen Rundung: u von -1 bis 1
  const rund = (u, y) => [u * b, y + k * Math.sqrt(1 - u * u)];
  const reifen = (y, h, m = 1) =>
    `M${-b * m} ${y}A${b * m} ${k * m} 0 0 0 ${b * m} ${y}L${b * m} ${y + h}A${b * m} ${k * m} 0 0 1 ${-b * m} ${y + h}Z`;
  return (
    <Teil {...ort}>
      {[-1, 1].map((s) => (
        <g key={s}>
          <Rohr
            d={`M${s * b * 1.02} ${-hoehe * 0.62}L${s * b * 1.02} -18Q${s * b * 1.02} -9 ${s * b * 1.12} -4`}
            dicke={4.5}
          />
          <path
            d={`M${s * b * 1.12 - 6} 0L${s * b * 1.12 - 5} -8L${s * b * 1.12 + 5} -8L${s * b * 1.12 + 6} 0Z`}
            fill={L}
          />
        </g>
      ))}
      {/* Kessel mit Schattenseite links, wie die Bassdrum */}
      <path d={reifen(-hoehe, hoehe + unten, 0.965)} fill={LACK.mitte} {...kante} />
      <path
        d={`M${-b * 0.95} ${-hoehe + 4}L${-b * 0.95} ${unten + 1}Q${-b * 0.8} ${unten + k * 0.6} ${-b * 0.42} ${unten + k * 0.88}Q${-b * 0.62} ${-hoehe * 0.5} ${-b * 0.5} ${-hoehe + k}Z`}
        fill={LACK.dunkel}
      />
      <path
        d={`M${b * 0.52} ${-hoehe + k + 6}Q${b * 0.6} ${-hoehe * 0.5} ${b * 0.55} ${unten + k * 0.4}Q${b * 0.72} ${-hoehe * 0.5} ${b * 0.62} ${-hoehe + k + 5}Z`}
        fill={LACK.hell}
      />
      {/* Spannböckchen mit Stangen zu beiden Reifen */}
      {[-0.74, -0.08, 0.62].map((u) => {
        const [x, y] = rund(u, -hoehe);
        const [, z] = rund(u, unten);
        const mitte = (y + z) / 2;
        return (
          <g key={u}>
            <path d={`M${x} ${y + 4}L${x} ${z - 3}`} stroke={L} strokeWidth={4.4} />
            <path d={`M${x} ${y + 4}L${x} ${z - 3}`} stroke={STAHL.hell} strokeWidth={1.8} />
            <path
              d={`M${x - 3.6} ${mitte - 11}L${x + 3.6} ${mitte - 11}L${x + 4.6} ${mitte}L${x + 3.6} ${mitte + 11}L${x - 3.6} ${mitte + 11}L${x - 4.6} ${mitte}Z`}
              fill={STAHL.mitte}
              {...kante}
              strokeWidth={1.8}
            />
          </g>
        );
      })}
      <path d={reifen(unten - 5, 6)} fill={STAHL.mitte} {...kante} />
      <path d={reifen(-hoehe, 7)} fill={STAHL.mitte} {...kante} />
      <path
        d={`M${b * 0.1} ${-hoehe + k + 3.4}A${b} ${k} 0 0 0 ${b * 0.86} ${-hoehe + k * 0.52 + 3.4}`}
        fill="none"
        stroke={STAHL.hell}
        strokeWidth={1.8}
      />
      {/* Fell, vom Reifen leicht beschattet */}
      <ellipse cy={-hoehe} rx={b} ry={k} fill={STAHL.dunkel} {...kante} />
      <ellipse cy={-hoehe + 0.8} rx={b * 0.94} ry={k * 0.86} fill="#a9a28e" />
      <ellipse cx={b * 0.02} cy={-hoehe + 2} rx={b * 0.9} ry={k * 0.74} fill="#e6ddc2" />
      <path
        d={`M${-b * 0.24} ${-hoehe + 1}l${b * 0.2} 1.6M${b * 0.06} ${-hoehe + 4}l${b * 0.22} -1`}
        stroke="#bfb69c"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </Teil>
  );
};

/** Sabberspur, die de breide Muff auf dem Boden hinterlässt: von x1 nach x2 auf der Standlinie y */
export const Sabberspur = ({ x1, x2, y, dicke = 9 }) => (
  <Flaeche>
    <path
      d={`M${x1} ${y}Q${(x1 + x2) / 2} ${y - dicke} ${x2} ${y - dicke * 0.6}L${x2} ${y + dicke * 0.7}Q${(x1 + x2) / 2} ${y + dicke * 1.3} ${x1} ${y}Z`}
      fill="#7f9384"
      stroke={L}
      strokeWidth={2}
    />
    <path
      d={`M${x1 + (x2 - x1) * 0.35} ${y - 1}L${x1 + (x2 - x1) * 0.6} ${y - 2}M${x1 + (x2 - x1) * 0.72} ${y + 2}L${x1 + (x2 - x1) * 0.9} ${y + 1}`}
      stroke="#f7f9e2"
      strokeWidth={3}
      strokeLinecap="round"
    />
  </Flaeche>
);

/** Eine Seite des aufgewirbelten Staubs: Schwaden [x, y, Radius], nach außen kleiner und höher */
const SCHWADEN = [
  [58, -9, 15],
  [80, -17, 19],
  [104, -13, 15],
  [124, -20, 11],
  [139, -11, 7],
  [153, -17, 4.5],
];
const STAUBKORN = [
  [66, -44, 2],
  [92, -50, 3],
  [118, -43, 1.8],
  [140, -36, 2.4],
  [160, -30, 1.6],
  [168, -8, 2],
];
/** Aufprall: Staub, der links und rechts aufwirbelt. Drei feste Töne: Schatten, Schwaden, Licht oben. */
export const Staub = (ort) => (
  <Teil {...ort}>
    {[-1, 1].map((s) => (
      <g key={s} transform={`scale(${s} 1)`}>
        <g fill="#655a45">
          {SCHWADEN.map(([x, y, r]) => (
            <circle key={x} cx={x + 4} cy={y - 4} r={r * 1.25} />
          ))}
        </g>
        <g fill="#a3967a">
          {SCHWADEN.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
          <ellipse cx={96} cy={-3} rx={54} ry={4} />
        </g>
        <g fill="#d8ccac">
          {SCHWADEN.map(([x, y, r]) => (
            <circle key={x} cx={x - r * 0.06} cy={y - r * 0.2} r={r * 0.86} />
          ))}
        </g>
        {STAUBKORN.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} fill="#d8ccac" />
        ))}
      </g>
    ))}
  </Teil>
);

/** Schatten am Boden unter etwas, das in der Luft ist */
export const Bodenschatten = ({ breite = 150, ...ort }) => (
  <Teil {...ort}>
    <path
      d={`M${-breite} 0Q${-breite * 0.5} -20 ${breite * 0.1} -18Q${breite * 0.8} -16 ${breite} 2Q${breite * 0.5} 20 ${-breite * 0.2} 16Q${-breite * 0.8} 14 ${-breite} 0Z`}
      fill="#1a110c"
    />
  </Teil>
);

/** Große Trommel von der Seite, Standpunkt unten Mitte */
export const BassdrumSeite = (ort) => (
  <Teil {...ort}>
    {[-1, 1].map((s) => (
      <g key={s}>
        <Rohr d={`M${s * 24} -48L${s * 56} -5`} dicke={5} />
        <path d={`M${s * 56 - 7} 0L${s * 56 - 5} -8L${s * 56 + 5} -8L${s * 56 + 7} 0Z`} fill={L} />
      </g>
    ))}
    <path d="M-42 -152Q0 -156 42 -152L42 -7Q0 -3 -42 -7Z" fill={LACK.mitte} {...kante} />
    <path d="M-42 -56Q0 -50 42 -56L42 -7Q0 -3 -42 -7Z" fill={LACK.dunkel} />
    <path d="M-34 -141Q0 -145 34 -141Q0 -138 -34 -141Z" fill={LACK.hell} />
    {/* Spannstangen mit Böckchen, zum Rand hin enger wie auf einem runden Kessel */}
    {[-136, -106, -66, -28].map((y) => (
      <g key={y}>
        <path d={`M-42 ${y}L42 ${y}`} stroke={L} strokeWidth={4.4} />
        <path d={`M-42 ${y}L42 ${y}`} stroke={STAHL.hell} strokeWidth={1.8} />
        <path
          d={`M-13 ${y - 4}L13 ${y - 4}L15 ${y}L13 ${y + 4}L-13 ${y + 4}L-15 ${y}Z`}
          fill={STAHL.mitte}
          {...kante}
          strokeWidth={1.8}
        />
      </g>
    ))}
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 46} 0)`}>
        <path d="M-6 -159Q0 -161 6 -159L6 -1Q0 1 -6 -1Z" fill={LACK.mitte} {...kante} />
        <path d="M-5 -58L5 -58L5 -2Q0 0 -5 -2Z" fill={LACK.tief} />
        {[-136, -106, -66, -28].map((y) => (
          <path
            key={y}
            d={`M-9 ${y - 5}L9 ${y - 5}L10 ${y + 5}L-8 ${y + 5}Z`}
            fill={STAHL.mitte}
            {...kante}
            strokeWidth={1.8}
          />
        ))}
      </g>
    ))}
  </Teil>
);

/** Fahrtwind: weiche, geschwungene Linien hinter etwas Schnellem, nach links auslaufend */
export const Fahrtwind = (ort) => (
  <Teil {...ort}>
    {[
      [0, -250, 300, 7],
      [-30, -170, 420, 9],
      [10, -95, 340, 7],
      [-20, -28, 470, 9],
    ].map(([x, y, l, b]) => (
      <path
        key={y}
        d={`M${x} ${y}Q${x + 14} ${y + b} ${x - 6} ${y + b}Q${x - l * 0.5} ${y + b * 0.4} ${x - l} ${y + 12}Q${x - l * 0.5} ${y - 14} ${x} ${y}Z`}
        fill="#8f8876"
      />
    ))}
  </Teil>
);

/** Feierliches Licht von oben mit schwebendem Staub */
export const Gnadenlicht = ({ x, y, breite = 90 }) => (
  <Flaeche>
    {[1, 0.68, 0.36].map((k) => (
      <path
        key={k}
        d={`M${x - breite * 0.3 * k} ${y - 420}L${x + breite * 0.3 * k} ${y - 420}L${x + breite * 1.5 * k} ${y}L${x - breite * 1.5 * k} ${y}Z`}
        fill="#FFE9A8"
        opacity={0.12}
      />
    ))}
    {Array.from({ length: 34 }, (_, i) => {
      const u = (i * 0.618) % 1;
      const v = (i * 0.377 + 0.1) % 1;
      return (
        <circle
          key={i}
          cx={x + (u - 0.5) * breite * (1 + v * 1.8)}
          cy={y - 400 + v * 390}
          r={0.7 + (i % 4) * 0.45}
          fill="#fff3c9"
          opacity={0.35 + (i % 3) * 0.25}
        />
      );
    })}
  </Flaeche>
);

/** Suppenkelle, liegt quer: Nullpunkt in der Hand, Stiel nach rechts, der Schöpfer öffnet sich zur Hand und etwas zur Kamera. */
export const Suppenkelle = (ort) => (
  <Teil {...ort}>
    {/* Schöpfer von außen, dahinter der Stielansatz */}
    <path d="M168 -24Q204 -30 220 0Q232 34 212 60Q194 78 170 70Q186 24 168 -24Z" fill="#8b979f" />
    <path
      d="M196 -23Q212 -16 220 0Q232 34 212 60Q194 78 170 70L174 56Q204 44 196 -23Z"
      fill="#59636b"
    />
    <path d="M218 30Q216 50 202 61Q192 68 182 68Q206 54 212 24Z" fill="#9a6442" />
    <path
      d="M184 -21Q198 -20 206 -8"
      fill="none"
      stroke="#e8edf0"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M168 -24Q204 -30 220 0Q232 34 212 60Q194 78 170 70"
      fill="none"
      {...strich}
      strokeWidth={2.3}
    />
    {/* Öffnung: Rand mit Materialstärke, innen dunkel mit Widerschein */}
    <ellipse cx={168} cy={23} rx={17} ry={47.5} fill="#c3ccd1" {...strich} strokeWidth={2.2} />
    <ellipse cx={169} cy={23} rx={13} ry={43} fill="#37424a" {...strich} strokeWidth={1.5} />
    <path
      d="M172 -18Q183 -4 181.500 26Q180 52 171 65Q176 44 175 22Q175 0 172 -18Z"
      fill="#6f7b83"
    />
    <path
      d="M160 4Q157 24 161 46"
      fill="none"
      stroke="#232a2f"
      strokeWidth={3}
      strokeLinecap="round"
    />
    {/* Stiel: flaches Blech, zur Hand hin breiter, am Schöpfer gekröpft und vernietet */}
    <path
      d="M-44 -7Q-56 -6 -56 1Q-55 8 -44 7L40 5L128 3Q142 2 150 -8L158 -17Q164 -14 171 -12L175 -24Q164 -30 154 -27Q144 -20 138 -12Q132 -5 122 -4.500L40 -5Z"
      fill="#a3aeb5"
      {...strich}
      strokeWidth={2.2}
    />
    <path
      d="M-42 4L40 2.500L126 0.500Q138 0 148 -11L155 -19"
      fill="none"
      stroke="#66727a"
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    <path d="M52 -2.500L112 -2" stroke="#e8edf0" strokeWidth={1.6} strokeLinecap="round" />
    <circle cx={-47} cy={0.5} r={3} fill="#1b2024" />
    <circle cx={165} cy={-20} r={2} fill="#e8edf0" stroke={L} strokeWidth={1.2} />
  </Teil>
);

/** Feuerzeug, gehalten am Gehäuse. an: Größe der Flamme von 0 bis 1, neigung: Flamme in Grad */
export const Feuerzeug = ({ farbe = '#8300E9', an = 1, neigung = 0, ...ort }) => (
  <Teil {...ort}>
    {an > 0.7 &&
      [-64, -32, 0, 32, 64].map((w) => (
        <path
          key={w}
          transform={`translate(0 -52) rotate(${w})`}
          d="M0 -44L0 -58"
          stroke="#E9B628"
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}
    {an > 0 && (
      <g transform={`translate(0 -30) rotate(${neigung}) scale(${an}) translate(0 30)`}>
        <path
          d="M0 -84Q18 -58 12 -42Q8 -30 0 -30Q-8 -30 -12 -42Q-16 -56 0 -84Z"
          fill="#ef8b2c"
          {...strich}
          strokeWidth={3}
        />
        <path d="M0 -62Q8 -48 5 -40Q3 -34 0 -34Q-3 -34 -5 -40Q-7 -48 0 -62Z" fill="#FFE9A8" />
      </g>
    )}
    <path d="M-10 -30L10 -30L10 -18L-10 -18Z" fill="#8b979f" {...strich} strokeWidth={3} />
    <path d="M-13 -18L13 -18L13 22L-13 22Z" fill={farbe} {...strich} strokeWidth={3} />
  </Teil>
);

/** Ein Laut als tanzender Schriftzug, Anfang bei x */
export const Laut = ({ text, groesse = 40, farbe = '#E9B628', ...ort }) => (
  <Teil {...ort}>
    <g fontFamily="Alata" fill={farbe} stroke={L} strokeWidth={6} paintOrder="stroke">
      {[...text].map((b, i) => (
        <text
          key={i}
          x={i ? groesse * (0.3 + i * 0.68) : 0}
          y={-Math.sin(i * 1.2) * groesse * 0.24}
          fontSize={groesse * (1 + i * 0.06)}
          strokeLinejoin="round"
        >
          {b}
        </text>
      ))}
    </g>
  </Teil>
);
