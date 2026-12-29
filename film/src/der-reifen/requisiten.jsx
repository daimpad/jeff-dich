import { useId } from 'react';
import { random } from 'remotion';
import { Element } from '../Element.jsx';
import { Muff } from '../Muff.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';
import { Rau } from '../weltstadt/requisiten.jsx';

/* Dinge der Geschichte „Der Reifen“: Ufo mit Vorzelt, Reifen mit Muffs, Trecker auf drei Rädern, Campingzeug */

const GUMMI = { mitte: '#262c30', hell: '#3d464b', tief: '#15191c' };
export const dunkler = (f, a = 0.35) => ton(f, L, a);
export const heller = (f, a = 0.35) => ton(f, '#fff3d6', a);
/** Pinselstrich von a nach b, in der Mitte am breitesten, an den Enden spitz */
export const keil = ([ax, ay], [bx, by], w, bieg = 0) => {
  const l = Math.hypot(bx - ax, by - ay) || 1;
  const [nx, ny] = [-(by - ay) / l, (bx - ax) / l];
  const [mx, my] = [(ax + bx) / 2 + nx * bieg * l, (ay + by) / 2 + ny * bieg * l];
  return `M${ax} ${ay}Q${mx + nx * w} ${my + ny * w} ${bx} ${by}Q${mx - nx * w} ${my - ny * w} ${ax} ${ay}Z`;
};
/** Viele Pinselstriche in einer Farbe: [a, b, Breite, Biegung] */
export const Striche = ({ farbe, liste }) => (
  <path d={liste.map((k) => keil(...k)).join('')} fill={farbe} />
);
const NACHTTON = '#0b1a1c';

/* ---------- Der Reifen ---------- */

const STOLLEN = Array.from({ length: 20 }, (_, i) => i * 18);
/** Loser Treckerreifen, Mitte 0/0, Außenradius 150, Loch 84 */
const Gummi = () => (
  <g>
    {STOLLEN.map((w) => (
      <path
        key={w}
        transform={`rotate(${w})`}
        d="M-15 -134L-13 -154L14 -155L17 -134Z"
        fill={GUMMI.tief}
        {...strich}
      />
    ))}
    <path
      fillRule="evenodd"
      d="M0 -140A140 140 0 1 1 -0.1 -140ZM0 -84A84 84 0 1 0 0.1 -84Z"
      fill={GUMMI.mitte}
      {...strich}
    />
    <path
      fillRule="evenodd"
      d="M0 -102A102 102 0 1 1 -0.1 -102ZM0 -86A86 86 0 1 0 0.1 -86Z"
      fill={GUMMI.tief}
    />
    <path
      d="M-108 -62A125 125 0 0 1 -34 -120M-122 -20A124 124 0 0 0 -118 38"
      fill="none"
      stroke={GUMMI.hell}
      strokeWidth={9}
      strokeLinecap="round"
    />
    {STOLLEN.map((w) => (
      <path key={w} transform={`rotate(${w + 9})`} d="M-5 -130L5 -112" {...strich} />
    ))}
  </g>
);

/**
 * Reifen, steht auf x/y. breit/klein: Bild des Muffs, der darin steckt oder oben am Gummi hängt; dreh: Rollwinkel.
 * dabei: Zeichnung, die sich nicht mitdreht (Huhn, Wäscheleine, Latten), Nullpunkt ist die Mitte.
 */
export const Reifen = ({
  x,
  y,
  mass = 1,
  dreh = 0,
  breit,
  klein,
  kleinDreh = 0,
  tag = true,
  dabei,
}) => {
  const t = tag ? 'tag/' : '';
  return (
    <Ort x={x} y={y - 152 * mass} mass={mass}>
      <Ort dreh={dreh}>
        {breit && (
          <div
            style={{
              position: 'absolute',
              left: -98,
              top: -98,
              width: 196,
              height: 196,
              borderRadius: '50%',
              overflow: 'hidden',
              background: tag ? '#5b5a34' : '#33361f',
            }}
          >
            <Muff figur="breider-muff" bild={t + breit} x={98} y={196} mass={0.5} />
          </div>
        )}
        <Flaeche>
          <Gummi />
        </Flaeche>
        {klein && (
          <Ort dreh={kleinDreh}>
            <Muff bild={t + klein} x={0} y={-122} mass={0.42} />
          </Ort>
        )}
      </Ort>
      {dabei}
    </Ort>
  );
};
/** Huhn, das oben auf dem Reifen mitläuft */
export const Huhn = ({ flug = true, ...ort }) => (
  <Element name={flug ? 'huhn-hockt-flug' : 'huhn-hockt'} zeit="tag" {...ort} />
);
const STUECKE = [
  [70, 'hemd', '#d8d2bd'],
  [172, 'socke', '#E42441'],
  [240, 'hose', '#4c7f9c'],
  [345, 'hemd', '#E9B628'],
];
/** Wäscheleine, die der Reifen hinter sich herzieht: vom Punkt 0/0 nach links */
export const Waescheleine = (ort) => (
  <Teil {...ort}>
    <path d="M0 0Q-200 60 -430 -6" fill="none" {...strich} strokeWidth={5} stroke="#e6dcc0" />
    {STUECKE.map(([x, art, farbe], i) => {
      const y = 28 - Math.abs(x - 210) * 0.1;
      const form = {
        hemd: 'M-30 0L30 -4L56 26L38 40L30 28L34 86L-30 90L-28 30L-40 42L-56 28Z',
        socke: 'M-12 0L12 0L13 40L40 56L34 72L-10 64Z',
        hose: 'M-28 0L30 -2L42 92L14 94L2 36L-14 96L-42 92Z',
      }[art];
      return (
        <g key={x} transform={`translate(${-x} ${y}) rotate(${[24, 30, 20, 27][i]})`}>
          <path d={form} fill={farbe} {...strich} strokeWidth={4} />
          <path d="M-16 -8L-16 10M16 -9L16 8" stroke="#b98a52" strokeWidth={6} />
        </g>
      );
    })}
  </Teil>
);

/* ---------- Trecker mit und ohne Hinterrad ---------- */

/** Winkel, um den der Trecker ohne Hinterrad auf die Achse sackt; Drehpunkt ist das Vorderrad */
const SACKT = 12.5;
/** Trecker; ohneRad: das Hinterrad fehlt, er sackt hinten ab und die Achse gräbt sich ein */
export const Trecker = ({ ohneRad = true, zeit = 'tag', x, y, mass = 1, spiegeln, ...mehr }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, NACHTTON, 0.4));
  if (!ohneRad) return <Element name="traktor" {...{ zeit, x, y, mass, spiegeln }} {...mehr} />;
  const s = spiegeln ? -1 : 1;
  return (
    <div className="reifen-weg">
      <Ort x={x - 90 * mass * s} y={y} dreh={SACKT * s} mass={mass}>
        <style>
          {`.reifen-weg .hinterrad{display:none}.reifen-weg .fernrad{transform:translate(-8px,-35px)}.reifen-weg .dreck{display:none}`}
        </style>
        <Element
          name="traktor"
          zeit={zeit}
          x={90 * s}
          y={0}
          mass={1}
          spiegeln={spiegeln}
          {...mehr}
        />
        <Teil x={163 * s} y={-55} mass={1}>
          {/* Bremstrommel mit leeren Bolzen */}
          <path
            d="M-21 -4Q-20 -22 1 -22Q22 -21 21 1Q20 22 -1 22Q-21 20 -21 -4Z"
            fill={f('#5d2b22')}
            {...duenn}
          />
          <path d="M-19 5Q-8 17 19 7Q16 20 -1 20Q-16 19 -19 5Z" fill={f('#3a1712')} />
          <Striche farbe={f('#a8604a')} liste={[[[-17, -9], [4, -19], 2.6, -0.14]]} />
          <circle r={9} fill={f('#8d9698')} {...duenn} strokeWidth={2} />
          <circle r={3.6} fill={L} />
          {[12, 84, 156, 228, 300].map((w) => (
            <path
              key={w}
              transform={`rotate(${w}) translate(0 -14.6)`}
              d="M-2 -2L2 -2.2L2.2 2L-2 2.2Z"
              fill={f('#c9cfca')}
              stroke={L}
              strokeWidth={1.2}
            />
          ))}
        </Teil>
        {/* Aufgeworfene Erde, wieder waagerecht */}
        <Ort x={163 * s} y={-37} dreh={-SACKT * s}>
          <Teil>
            <path
              d="M-54 8Q-44 -4 -31 -3Q-25 -13 -12 -8Q2 -14 13 -7Q28 -12 35 -2Q49 -3 60 8Q4 14 -54 8Z"
              fill={f('#5a4322')}
              {...duenn}
            />
            <path d="M-50 8Q-20 1 6 4Q32 1 56 8Q4 13 -50 8Z" fill={f('#3a2b18')} />
            <Striche
              farbe={f('#8b6a3a')}
              liste={[
                [[-40, -1], [-28, -2], 1.6, 0.1],
                [[-12, -6], [-1, -8], 1.6, 0],
                [[16, -5], [29, -7], 1.6, 0],
              ]}
            />
            <path
              d="M-64 -4l6 -5l6 4l-3 5zM66 -8l5 -6l7 3l-2 6z"
              fill={f('#5a4322')}
              {...duenn}
              strokeWidth={2}
            />
          </Teil>
        </Ort>
      </Ort>
    </div>
  );
};

/** Die Nabe ganz nah, Mitte 0/0; fehlt: Winkel, an dem die Mutter schon ab ist */
export const Achse = ({ nacht, fehlt = 60, ...ort }) => {
  const f = (farbe) => (nacht ? ton(farbe, NACHTTON, 0.42) : farbe);
  return (
    <Teil {...ort}>
      <path
        d="M-236 -20Q-240 -180 -96 -226Q60 -262 180 -152Q258 -60 226 70Q180 214 20 232Q-170 232 -220 90Z"
        fill={f('#8a2f22')}
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M196 -134Q258 -60 226 70Q180 214 20 232Q-60 232 -128 204Q-46 206 34 188Q148 158 178 52Q202 -40 176 -118Z"
        fill={f('#5d1f18')}
      />
      <Striche
        farbe={f('#b9523c')}
        liste={[
          [[-218, 40], [-150, -184], 13, -0.2],
          [[-136, -196], [40, -232], 9, -0.12],
          [[62, -226], [118, -198], 5, -0.08],
        ]}
      />
      {/* Eingeprägter Ring, Rostfahnen, Kratzer */}
      <path
        d="M-114 -10Q-112 -96 -30 -112Q60 -118 104 -50Q126 20 80 78Q20 128 -56 98Q-112 66 -114 -10Z"
        fill={f('#6d241a')}
        {...duenn}
      />
      <path
        d="M-196 96L-184 74L-170 88L-150 70L-138 104L-118 112L-134 142L-160 150ZM60 190L78 160L92 176L112 158L118 178L96 204Z"
        fill={f('#a1562a')}
      />
      <Striche
        farbe={f('#c97f47')}
        liste={[
          [[-180, 92], [-146, 112], 4, 0],
          [[74, 180], [104, 176], 4, 0],
        ]}
      />
      <Striche
        farbe={f('#4a1812')}
        liste={[
          [[-198, -60], [-160, -84], 4, 0.1],
          [[-190, -42], [-168, -54], 3, 0],
          [[140, 100], [176, 70], 4, 0],
          [[-20, 206], [30, 200], 4, 0.05],
        ]}
      />
      {/* Nabe mit Fettrand und Kronenmutter */}
      <path
        d="M-90 -6Q-88 -84 -4 -91Q84 -86 92 2Q86 86 2 92Q-84 88 -90 -6Z"
        fill={f('#7f8a8c')}
        {...strich}
      />
      <path d="M76 -46Q100 14 58 66Q10 104 -52 70Q14 80 48 34Q76 -4 76 -46Z" fill={f('#4f5a5d')} />
      <Striche farbe={f('#c3cbc6')} liste={[[[-78, 8], [-14, -80], 9, -0.24]]} />
      <path
        d="M-44 -22L-24 -46L20 -48L44 -20L44 20L20 46L-20 47L-46 22Z"
        fill={f('#566164')}
        {...strich}
      />
      <path d="M44 -20L44 20L20 46L-20 47L-14 30L16 28L28 8L28 -20Z" fill={f('#353e41')} />
      <circle r={19} fill={f('#22292b')} {...duenn} />
      <path d="M-34 4L34 -8" stroke={L} strokeWidth={11} strokeLinecap="round" />
      <path d="M-34 4L34 -8" stroke={f('#a9b2b0')} strokeWidth={5} strokeLinecap="round" />
      {[0, 60, 120, 180, 240, 300].map((w) => (
        <g key={w} transform={`rotate(${w}) translate(0 -152) rotate(${(w * 7) % 40})`}>
          <path
            d="M-27 -4Q-25 -27 1 -28Q27 -26 28 2Q25 27 -1 28Q-26 26 -27 -4Z"
            fill={f('#4a1812')}
            {...duenn}
          />
          {w !== fehlt && (
            <>
              <path d="M-20 -10L1 -22L20 -11L21 10L0 22L-20 11Z" fill={f('#98a3a2')} {...duenn} />
              <path d="M20 -11L21 10L0 22L-1 12L11 5L11 -6Z" fill={f('#5b676a')} />
              <Striche farbe={f('#dfe5de')} liste={[[[-16, -9], [0, -18], 3, 0]]} />
            </>
          )}
          <path
            d="M-10 -5Q-8 -11 1 -11Q10 -9 11 1Q9 10 0 11Q-10 9 -10 -5Z"
            fill={f(w === fehlt ? '#a9b2b0' : '#5d686b')}
            {...duenn}
          />
          <path d="M-6 -4L7 -6M-7 1L8 -1M-5 6L7 4" stroke={L} strokeWidth={2} />
        </g>
      ))}
    </Teil>
  );
};

/** Schraubenmutter, Mitte 0/0: angefaste Kanten, Gewinde, ein Hauch Rost */
export const Mutter = ({ nacht, ...ort }) => {
  const f = (farbe) => (nacht ? ton(farbe, NACHTTON, 0.3) : farbe);
  return (
    <Teil {...ort}>
      <path
        d="M-57 -27Q-56 -33 -50 -37L-6 -61Q0 -64 7 -60L53 -33Q58 -30 58 -24L57 28Q57 34 51 38L8 62Q1 65 -6 61L-52 36Q-58 32 -58 26Z"
        fill={f('#97a2a1')}
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M58 -24L57 28Q57 34 51 38L8 62Q1 65 -6 61L-22 52Q12 50 32 26Q48 2 40 -28L49 -35Z"
        fill={f('#5f6b6e')}
      />
      <path
        d="M-48 -4Q-46 -46 -2 -49Q46 -46 48 2Q44 46 0 49Q-46 45 -48 -4Z"
        fill={f('#b3bcb8')}
        {...duenn}
      />
      <path d="M40 -26Q56 22 14 46Q-20 54 -40 24Q-14 40 14 28Q40 12 40 -26Z" fill={f('#7b8688')} />
      <path
        d="M-28 -3Q-27 -27 1 -28Q28 -26 28 2Q26 27 -1 28Q-27 26 -28 -3Z"
        fill="#101619"
        {...strich}
      />
      {/* Gewindegänge */}
      <path
        d="M-22 -11Q-4 -25 20 -14M-24 -2Q-4 -16 24 -4M-22 9Q-2 -6 23 8"
        fill="none"
        stroke={f('#77837f')}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <Striche
        farbe={f('#eef2ea')}
        liste={[
          [[-50, -30], [-8, -55], 4, 0],
          [[-41, -14], [-16, -40], 4, -0.12],
        ]}
      />
      <path d="M-54 12L-47 8L-42 20L-34 24L-40 34L-54 25Z" fill={f('#a1562a')} />
    </Teil>
  );
};

/* ---------- Campingzeug ---------- */

/** Kühlbox mit Blechkanten, Schnappverschluss, Beule und altem Aufkleber */
export const Kuehlbox = (ort) => (
  <Teil {...ort}>
    <path d="M-47 -76Q-49 -107 -2 -109Q47 -109 47 -77" fill="none" {...strich} strokeWidth={14} />
    <path
      d="M-47 -76Q-49 -107 -2 -109Q47 -109 47 -77"
      fill="none"
      stroke="#d8d2bd"
      strokeWidth={7}
    />
    <path d="M-20 -110Q-2 -113 20 -110L19 -102Q0 -105 -19 -102Z" fill="#23222A" {...duenn} />
    <path
      d="M-64 -62Q0 -57 64 -64L62 -30L59 -5Q58 1 51 1L-50 3Q-58 3 -59 -3L-61 -34Z"
      fill="#2f7f8f"
      {...strich}
    />
    <path d="M38 -61L64 -64L62 -30L59 -5Q58 1 51 1L30 1.6Q38 -28 38 -61Z" fill="#1f5663" />
    <path d="M-60 -13Q0 -9 60 -15L59 -5Q58 1 51 1L-50 3Q-58 3 -59 -3Z" fill="#1f5663" />
    <Striche
      farbe="#5fb0bb"
      liste={[
        [[-56, -52], [-54, -20], 2.6, 0],
        [[-48, -54], [6, -52], 2, 0],
      ]}
    />
    <path
      d="M-71 -80Q-70 -87 -62 -87Q0 -93 63 -87Q71 -86 71 -79L69 -63Q68 -59 62 -59Q0 -54 -62 -58Q-69 -58 -70 -64Z"
      fill="#e9e4d4"
      {...strich}
    />
    <path
      d="M-70 -66Q0 -62 69.6 -68L69 -63Q68 -59 62 -59Q0 -54 -62 -58Q-69 -58 -70 -64Z"
      fill="#b1aa93"
    />
    <Striche farbe="#fffdf2" liste={[[[-62, -82], [30, -85], 2.4, -0.02]]} />
    <path d="M-12 -73L11 -74L12 -50L-10 -49Z" fill="#c9d0cb" {...duenn} />
    <path d="M-7 -60L8 -61L8 -53L-7 -52Z" fill="#6f7a7d" {...duenn} strokeWidth={2} />
    {/* Berge und Sonne, halb abgerieben */}
    <path
      d="M-50 -16L-34 -40L-26 -31L-14 -46L2 -20L-8 -18L-14 -22L-22 -17Z"
      fill="#e9e4d4"
      {...duenn}
      strokeWidth={2.2}
    />
    <path d="M-34 -40L-31 -36L-34 -31L-38 -34ZM-14 -46L-10 -39L-15 -35L-19 -39Z" fill="#7fa9ad" />
    <path
      d="M12 -38Q18 -44 24 -39Q27 -32 21 -28Q13 -28 12 -38Z"
      fill="#E9B628"
      {...duenn}
      strokeWidth={2.2}
    />
    <path d="M40 -28Q46 -32 53 -28L50 -21Q44 -19 40 -28Z" fill="#17434e" />
    <path
      d="M-59 -3L-60 -14L-48 -12L-46 3ZM59 -5L60 -16L49 -14L47 1Z"
      fill="#8d9698"
      {...duenn}
      strokeWidth={2.2}
    />
  </Teil>
);

/** Klappstuhl mit durchgesessenem Tuch */
export const Klappstuhl = ({ farbe = '#E42441', ...ort }) => {
  const rohr = 'M-51 0Q-4 -44 41 -88M53 0Q6 -42 -43 -90M-45 -88L-59 -188M49 -88L57 -190';
  return (
    <Teil {...ort}>
      <path d={rohr} fill="none" {...strich} strokeWidth={12} />
      <path d={rohr} fill="none" stroke="#7f8a8c" strokeWidth={6} strokeLinecap="round" />
      <path
        d="M-52 -4Q-6 -47 39 -89M-47 -92L-60 -186M47 -92L55 -188"
        fill="none"
        stroke="#d5dcd6"
        strokeWidth={2.2}
      />
      <path d="M-58 -5L-45 -3L-46 4L-59 3ZM46 -3L59 -5L60 3L47 4Z" fill="#23222A" {...duenn} />
      <path
        d="M-62 -193Q-54 -196 -50 -190Q0 -181 50 -193Q58 -197 61 -190L55 -124Q52 -119 46 -122Q0 -111 -46 -121Q-53 -119 -55 -125Z"
        fill={farbe}
        {...strich}
      />
      <path
        d="M-55 -138Q0 -122 57 -140L55 -124Q52 -119 46 -122Q0 -111 -46 -121Q-53 -119 -55 -125Z"
        fill={dunkler(farbe, 0.32)}
      />
      <path
        d="M-26 -186.5L-11 -185L-13 -117L-26 -118.6ZM14 -185L29 -188L27 -119L14 -117Z"
        fill="#efe6cc"
      />
      <path
        d="M-25 -131L-13 -129L-13 -117L-26 -118.6ZM14 -129L27.6 -131L27 -119L14 -117Z"
        fill="#b8ae90"
      />
      <Striche
        farbe={heller(farbe, 0.4)}
        liste={[
          [[-56, -184], [-52, -150], 2.4, 0],
          [[36, -184], [50, -188], 2, 0],
        ]}
      />
      <Striche
        farbe={dunkler(farbe, 0.5)}
        liste={[
          [[-48, -178], [-36, -168], 2, 0.1],
          [[46, -178], [38, -164], 2, 0.1],
        ]}
      />
      <path
        d="M-57 -99Q-50 -96 -44 -93Q0 -78 46 -94Q54 -100 58 -96L60 -80Q30 -58 -2 -62Q-40 -60 -61 -80Z"
        fill={dunkler(farbe, 0.16)}
        {...strich}
      />
      <path
        d="M-60 -84Q-30 -68 0 -70Q34 -68 60 -85L60 -80Q30 -58 -2 -62Q-40 -60 -61 -80Z"
        fill={dunkler(farbe, 0.45)}
      />
    </Teil>
  );
};

/** Lupe, Mitte des Glases 0/0; children liegen hinter dem Glas */
export const Lupe = ({ children, ...ort }) => {
  const id = `lupe${useId().replace(/\W/g, '')}`;
  return (
    <Teil {...ort}>
      {/* Griff: gedrechseltes Holz mit Zwinge */}
      <path
        d="M184 206L214 178Q252 206 282 244Q316 276 344 298Q374 322 366 350Q350 376 320 364Q296 344 266 308Q222 262 184 206Z"
        fill="#7a4a28"
        {...strich}
        strokeWidth={8}
      />
      <path
        d="M200 226Q250 290 300 338Q330 360 366 350Q350 376 320 364Q296 344 266 308Q222 262 188 212Z"
        fill="#4d2d18"
      />
      <Striche
        farbe="#b97c46"
        liste={[
          [[222, 192], [286, 258], 7, -0.05],
          [[300, 272], [350, 318], 6, -0.06],
        ]}
      />
      <Striche
        farbe="#4d2d18"
        liste={[
          [[232, 222], [274, 268], 3, 0.06],
          [[290, 288], [330, 326], 3, 0.04],
        ]}
      />
      <path
        d="M146 176L180 142Q206 158 226 184L192 220Q166 204 146 176Z"
        fill="#c49a34"
        {...strich}
        strokeWidth={7}
      />
      <path d="M156 188L170 174Q190 190 208 204L192 220Q172 206 156 188Z" fill="#7d5c1c" />
      <Striche farbe="#f6e2a0" liste={[[[180, 150], [214, 182], 4, -0.05]]} />
      <clipPath id={id}>
        <circle r={208} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {/* Fassung: innen dunkle Kante, außen Messing mit Schattenseite */}
      <circle r={222} fill="none" stroke={L} strokeWidth={42} />
      <circle r={223} fill="none" stroke="#b98d2c" strokeWidth={27} />
      <path d="M196 -106A223 223 0 0 1 -120 188" fill="none" stroke="#7d5c1c" strokeWidth={26} />
      <circle r={214} fill="none" stroke="#e0bd5a" strokeWidth={5} />
      <Striche
        farbe="#f6e2a0"
        liste={[
          [[-218, -50], [-104, -198], 9, -0.18],
          [[-82, -209], [-30, -223], 5, -0.05],
        ]}
      />
      <path d="M-20 -238L16 -239L15 -208L-18 -207Z" fill="#b98d2c" {...strich} />
      <path d="M-8 -224L6 -222" stroke={L} strokeWidth={5} strokeLinecap="round" />
    </Teil>
  );
};

/** Riesiges Auge für die Lupe */
export const Lupenauge = ({ haut, iris }) => {
  const [tief, licht] = [dunkler(haut, 0.22), heller(haut, 0.3)];
  return (
    <g>
      <rect x={-230} y={-230} width={460} height={460} fill={haut} />
      <path
        d="M-230 -230H230V-116Q190 -92 150 -100Q20 -170 -120 -116Q-170 -92 -230 -90Z"
        fill={tief}
      />
      {/* Braue aus einzelnen Haaren */}
      <path
        d="M-196 -140Q-60 -222 60 -204Q140 -192 196 -132Q130 -170 50 -172Q-80 -178 -196 -140Z"
        fill="#23222A"
      />
      <Striche
        farbe="#23222A"
        liste={Array.from({ length: 22 }, (_, i) => {
          const u = i / 21;
          const [x, y] = [-186 + 362 * u, -146 - 56 * Math.sin(Math.PI * (u * 0.9 + 0.06))];
          return [[x, y + 18], [x + 26 + 10 * u, y - 14 + 30 * u], 5, -0.1];
        })}
      />
      <Striche
        farbe="#565364"
        liste={[
          [[-120, -164], [-86, -184], 3, -0.1],
          [[-40, -186], [0, -196], 3, -0.1],
          [[60, -188], [100, -176], 3, -0.1],
        ]}
      />
      {/* Lidfalte, Augapfel mit Schatten unter dem Lid */}
      <path
        d="M-186 -28Q-96 -132 16 -128Q130 -120 186 -30"
        fill="none"
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M-198 22Q-128 -98 8 -100Q138 -96 196 14Q170 44 146 60Q70 112 -8 110Q-90 104 -150 58Q-176 40 -198 22Z"
        fill="#f1eddf"
        {...strich}
        strokeWidth={8}
      />
      <path
        d="M-196 20Q-128 -98 8 -100Q138 -96 194 14Q120 -62 6 -66Q-116 -62 -196 20Z"
        fill="#c2bfae"
      />
      <path
        d="M-178 22L-146 14L-128 20M-146 14L-134 4M172 16L142 12L128 18M142 12L132 2"
        fill="none"
        stroke="#c5544a"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M-198 22Q-182 8 -168 22Q-174 38 -186 34Z" fill="#d98a7c" {...duenn} />
      {/* Iris mit Strahlen */}
      <path
        d="M-78 2Q-74 -74 6 -78Q84 -72 88 4Q82 84 4 88Q-74 84 -78 2Z"
        fill={iris}
        {...strich}
        strokeWidth={8}
      />
      <path
        d="M-74 -6Q-66 -72 6 -74Q76 -70 84 -4Q60 -46 6 -48Q-48 -46 -74 -6Z"
        fill={dunkler(iris, 0.45)}
      />
      <Striche
        farbe={heller(iris, 0.34)}
        liste={Array.from({ length: 17 }, (_, i) => {
          const w = (i / 16) * Math.PI * 1.1 - 0.05 * Math.PI;
          const r = 72 - (i % 3) * 7;
          return [
            [5 + Math.cos(w) * 44, 5 + Math.sin(w) * 44],
            [5 + Math.cos(w) * r, 5 + Math.sin(w) * r],
            3.4,
            0,
          ];
        })}
      />
      <path d="M-35 4Q-32 -32 5 -34Q42 -31 45 5Q41 42 4 44Q-32 41 -35 4Z" fill={L} />
      <path
        d="M22 -44Q38 -52 48 -38Q50 -22 34 -18Q18 -24 22 -44ZM-22 30Q-14 26 -8 34Q-12 42 -20 40Z"
        fill="#fffdf2"
      />
      {/* Oberlid mit geschwungenen Wimpern */}
      <path
        d="M-202 26Q-130 -108 8 -112Q144 -106 202 20Q136 -82 8 -90Q-116 -86 -202 26Z"
        fill={L}
        stroke={L}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <Striche
        farbe={L}
        liste={[
          [[-168, -20], [-214, -46], 8, 0.2],
          [[-136, -54], [-178, -96], 9, 0.2],
          [[-96, -82], [-126, -132], 9, 0.18],
          [[-48, -100], [-64, -150], 9, 0.12],
          [[6, -108], [8, -158], 9, 0],
          [[58, -102], [80, -150], 9, -0.12],
          [[104, -84], [140, -128], 9, -0.18],
          [[146, -52], [190, -84], 8, -0.2],
          [[-104, 86], [-122, 108], 5, -0.1],
          [[-52, 104], [-60, 128], 5, -0.1],
          [[6, 110], [8, 134], 5, 0],
          [[62, 100], [76, 122], 5, 0.1],
          [[112, 78], [132, 96], 5, 0.1],
        ]}
      />
      {/* Tränensack und Fältchen */}
      <path d="M-166 104Q-20 196 160 98Q80 186 -14 184Q-106 180 -166 104Z" fill={tief} />
      <Striche
        farbe={licht}
        liste={[
          [[-120, 170], [40, 196], 8, 0.08],
          [[-206, 60], [-176, 88], 6, 0.1],
        ]}
      />
      <Striche
        farbe={dunkler(haut, 0.5)}
        liste={[
          [[196, 40], [226, 58], 4, 0.1],
          [[190, 60], [214, 84], 4, 0.1],
        ]}
      />
    </g>
  );
};

/** Schnur aus gedrehten Fasern entlang eines Linienzugs aus Punkten */
const Schnur = ({ punkte }) => {
  const d = `M${punkte.map((p) => p.join(' ')).join('L')}`;
  const fasern = [];
  for (let i = 1; i < punkte.length; i++) {
    const [[ax, ay], [bx, by]] = [punkte[i - 1], punkte[i]];
    const l = Math.hypot(bx - ax, by - ay);
    const [ux, uy] = [(bx - ax) / l, (by - ay) / l];
    for (let q = 5; q < l - 3; q += 10) {
      const [x, y] = [ax + ux * q, ay + uy * q];
      fasern.push(
        `M${x + uy * 4 - ux * 3} ${y - ux * 4 - uy * 3}L${x - uy * 4 + ux * 3} ${y + ux * 4 + uy * 3}`,
      );
    }
  }
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={L} strokeWidth={17} />
      <path d={d} stroke="#d9c391" strokeWidth={10} />
      <path d={fasern.join('')} stroke="#8d7444" strokeWidth={2.6} />
    </g>
  );
};
const bogenpunkte = ([a, b, c, e], n = 12) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const v = 1 - u;
    return [0, 1].map(
      (k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * e[k],
    );
  });
/** Riss im Paket, Punkte wie im Pfad darunter */
const RISS = [
  [-170, -198],
  [-148, -210],
  [-118, -202],
  [-96, -212],
  [-40, -208],
  [0, -215],
  [44, -207],
  [92, -217],
  [128, -212],
  [156, -205],
  [151, -181],
  [159, -147],
  [153, -117],
  [132, -109],
  [104, -116],
  [60, -106],
  [22, -114],
  [-30, -103],
  [-84, -112],
  [-130, -99],
  [-165, -107],
  [-159, -134],
  [-169, -161],
];
const RISSFORM = `polygon(${RISS.map(([x, y]) => `${x + 230}px ${y + 300}px`).join(',')})`;
/**
 * Verschnürtes Paket mit Klebeband und eingestoßenen Ecken. Beide Muffs stecken darin und schauen durch den Riss: breit und klein sind ihre Bilder.
 * leer: aufgeplatzt, Deckel offen. Standpunkt unten Mitte
 */
export const Paket = ({
  zettel,
  leer,
  breit = 'gelangweilt_vorn',
  klein = 'meckert_vorn',
  ...ort
}) => (
  <>
    <Teil {...ort}>
      {/* Vorderseite, Seite, Deckel: Kanten leicht ausgebeult und gestaucht */}
      <path
        d="M-211 -246Q-120 -254 -20 -252Q100 -260 196 -260Q199 -190 206 -120Q212 -60 213 -14L203 -3Q90 -4 0 2Q-110 1 -196 5L-207 -8Q-206 -90 -212 -160Z"
        fill="#a87b48"
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M-207 -34Q-60 -26 212 -40L213 -14L203 -3Q90 -4 0 2Q-110 1 -196 5L-207 -8Z"
        fill="#845c33"
      />
      <path
        d="M196 -260Q232 -278 262 -300Q264 -210 274 -120L276 -60L262 -40Q236 -20 206 -3L213 -14Q206 -140 196 -260Z"
        fill="#7c5730"
        {...strich}
        strokeWidth={6}
      />
      <path
        d="M200 -200Q236 -216 267 -240Q270 -150 276 -60L262 -40Q236 -20 208 -5Q212 -90 200 -200Z"
        fill="#5f4123"
      />
      <path
        d="M-211 -246Q-174 -272 -142 -294Q60 -302 262 -300Q230 -278 196 -260Q0 -256 -211 -246Z"
        fill="#c99d64"
        {...strich}
        strokeWidth={6}
      />
      <path d="M-120 -290Q60 -298 244 -297L232 -289Q60 -290 -134 -281Z" fill="#dcb780" />
      {/* Klebeband quer über den Deckelfalz */}
      <path
        d="M-176 -271L228 -282L206 -266Q0 -264 -196 -255ZM-206 -252L-172 -254L-170 -214L-179 -219L-187 -212L-196 -218L-207 -213Z"
        fill="#dcc48c"
        {...duenn}
      />
      <Striche farbe="#f3e4b8" liste={[[[-160, -267], [100, -275], 3, 0]]} />
      {/* Knicke, Druckstellen, Wellpappe */}
      <Striche
        farbe="#6f4b28"
        liste={[
          [[-208, -88], [-170, -96], 4, 0.05],
          [[-206, -80], [-184, -76], 3, 0],
          [[186, -226], [150, -214], 4, 0.08],
          [[178, -90], [206, -98], 4, 0],
          [[-150, -226], [-112, -230], 3, 0],
          [[60, -18], [150, -22], 3, 0.02],
        ]}
      />
      <Striche
        farbe="#c99d64"
        liste={[
          [[-202, -236], [-196, -130], 4, 0],
          [[-166, -90], [-60, -92], 3, 0.02],
          [[40, -224], [130, -232], 3, 0],
          [[214, -262], [252, -284], 3, 0],
        ]}
      />
      <path d="M-207 -8L-206 -36L-190 -22L-178 4L-196 5Z" fill="#5f4123" {...duenn} />
      <path d="M-198 -14L-190 -10M-200 -22L-192 -17" stroke="#c99d64" strokeWidth={3} />
      {/* aufgestempelte Pfeile: hier ist oben, natürlich verkehrt herum */}
      <path
        d="M-178 -76L-164 -76L-164 -48L-154 -49L-171 -30L-188 -48L-178 -48ZM-142 -77L-128 -77L-128 -49L-118 -50L-135 -31L-152 -49L-142 -49Z"
        fill="#5a2418"
      />
      {/* Gebrauchsspuren: Wasserfleck, Abrieb an den Kanten, zweites Klebeband, Poststempel */}
      <path
        d="M-211 -246Q-150 -251 -96 -252Q-104 -236 -128 -238Q-140 -222 -166 -228Q-186 -214 -210 -224Z"
        fill="#8f6538"
      />
      <path
        d="M112 5L118 -34L150 -36L152 -26L158 -34L170 -30L172 -1Z"
        fill="#dcc48c"
        {...duenn}
        strokeWidth={3}
      />
      <Striche
        farbe="#b89a5e"
        liste={[
          [[124, -28], [122, -6], 2.4, 0.04],
          [[140, -30], [143, -8], 2.4, -0.04],
          [[158, -26], [158, -8], 2, 0],
        ]}
      />
      <g fill="none" stroke="#5a2418" strokeWidth={3} strokeLinecap="round">
        <path d="M150 -248Q172 -250 178 -238Q176 -226 156 -226Q140 -228 140 -238Q142 -246 150 -248Z" />
        <path d="M104 -246q6 -5 12 0t12 0M102 -238q6 -5 12 0t12 0M104 -230q6 -5 12 0t12 0M150 -238L168 -239" />
      </g>
      <Striche
        farbe="#dcb780"
        liste={[
          [[-211, -200], [-208, -150], 4, 0.03],
          [[196, -236], [202, -180], 4, 0.02],
          [[-120, 1], [-40, 0], 3, 0],
          [[-90, -248], [40, -250], 3, 0],
        ]}
      />
      <Striche
        farbe="#8f6538"
        liste={[
          [[-204, -130], [-184, -128], 3, 0.1],
          [[172, -120], [204, -124], 3, 0.06],
          [[176, -168], [198, -160], 3, 0.06],
          [[-100, -26], [-20, -24], 3, 0.02],
          [[222, -180], [250, -196], 4, 0.03],
          [[220, -120], [262, -144], 4, 0.03],
        ]}
      />
      {/* eingerissener Schlitz: innen dunkel, der Pappfetzen hängt heraus */}
      <path
        d="M-178 -204L-150 -219L-118 -212L-96 -224L-40 -218L0 -225L44 -217L92 -228L128 -222L164 -215L158 -184L167 -147L160 -110L132 -99L104 -106L60 -96L22 -104L-30 -93L-84 -102L-130 -89L-172 -99L-166 -133L-177 -161Z"
        fill="#c99d64"
        {...duenn}
      />
      <path
        d="M-170 -198L-148 -210L-118 -202L-96 -212L-40 -208L0 -215L44 -207L92 -217L128 -212L156 -205L151 -181L159 -147L153 -117L132 -109L104 -116L60 -106L22 -114L-30 -103L-84 -112L-130 -99L-165 -107L-159 -134L-169 -161Z"
        fill="#14110d"
        {...strich}
      />
      {/* Wellpappe in der Rissstelle */}
      <path
        d="M-150 -93l3 -7M-132 -93l3 -7M-114 -93l3 -7M-96 -93l3 -7M-78 -93l3 -7M-60 -93l3 -7M-42 -93l3 -7M-24 -93l3 -7M-6 -93l3 -7M12 -93l3 -7M30 -93l3 -7M48 -93l3 -7M66 -93l3 -7M84 -93l3 -7M102 -93l3 -7M120 -93l3 -7M138 -93l3 -7"
        stroke="#845c33"
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    </Teil>
    {!leer && (
      <Ort {...ort}>
        <div
          style={{
            position: 'absolute',
            left: -230,
            top: -300,
            width: 460,
            height: 300,
            clipPath: RISSFORM,
          }}
        >
          <Muff figur="breider-muff" bild={`tag/${breit}`} x={138} y={246} mass={0.6} />
          {/* Die Trennlinie liegt unter der Schnur */}
          <div
            style={{
              position: 'absolute',
              left: 241,
              top: 0,
              width: 219,
              height: 300,
              overflow: 'hidden',
            }}
          >
            <Muff bild={`tag/${klein}`} x={50} y={256} mass={0.92} />
          </div>
          <Flaeche>
            <path
              d="M60 102L82 90L112 98L134 88L190 92L230 85L274 93L322 83L358 88L386 95L381 119L389 153L383 183L362 191L334 184L290 194L252 186L200 197L146 188L100 201L65 193L71 166L61 139Z"
              fill="none"
              stroke={L}
              strokeWidth={11}
            />
          </Flaeche>
        </div>
      </Ort>
    )}
    <Teil {...ort}>
      {/* Pappfetzen über der Lücke */}
      <path d="M-44 -220L0 -226L8 -202L-8 -207L-18 -192L-32 -205Z" fill="#a87b48" {...duenn} />
      <path d="M62 -95L20 -103L30 -121L42 -113L53 -124Z" fill="#a87b48" {...duenn} />
      {!leer && (
        <>
          {/* Schnur, schneidet in die Kanten */}
          <Schnur
            punkte={[
              [-172, -273],
              [-80, -266],
              [8, -260],
              [36, -277],
              [62, -299],
            ]}
          />
          <Schnur
            punkte={[
              [8, -260],
              [10, -180],
              [13, -80],
              [16, 0],
            ]}
          />
          <Schnur
            punkte={[
              [-208, -62],
              [-90, -64],
              [13, -68],
              [120, -72],
              [211, -74],
              [240, -92],
              [274, -114],
            ]}
          />
          <Schnur
            punkte={bogenpunkte([
              [10, -274],
              [-40, -340],
              [-104, -318],
              [-58, -274],
            ]).concat([[10, -272]])}
          />
          <Schnur
            punkte={bogenpunkte([
              [10, -274],
              [56, -344],
              [128, -322],
              [82, -276],
            ]).concat([[10, -272]])}
          />
          <Schnur
            punkte={[
              [6, -270],
              [-14, -248],
              [-30, -226],
            ]}
          />
          <Schnur
            punkte={[
              [14, -270],
              [32, -250],
              [52, -232],
            ]}
          />
          <path
            d="M-34 -232L-40 -214M-30 -228L-28 -210M50 -236L62 -220M54 -232L52 -214"
            stroke="#d9c391"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M-6 -284Q10 -296 24 -282Q30 -266 14 -258Q-4 -258 -6 -284Z"
            fill="#d9c391"
            {...strich}
          />
          <path
            d="M0 -276L18 -284M2 -266L22 -274"
            stroke="#8d7444"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path d="M4 -78Q14 -84 24 -76Q28 -64 16 -58Q2 -60 4 -78Z" fill="#d9c391" {...duenn} />
        </>
      )}
      {/* aufgeplatzt: Deckel nach oben geklappt, innen dunkel, die Schnur hängt lose herunter */}
      {leer && (
        <>
          <path
            d="M-211 -246Q-174 -272 -142 -294Q60 -302 262 -300Q230 -278 196 -260Q0 -256 -211 -246Z"
            fill="#1d150d"
            {...strich}
            strokeWidth={6}
          />
          <path
            d="M-142 -294Q60 -302 262 -300L296 -398Q250 -404 206 -396L160 -410Q30 -404 -104 -392L-126 -380L-170 -386Z"
            fill="#a87b48"
            {...strich}
            strokeWidth={6}
          />
          <path
            d="M-160 -372L286 -386L296 -398Q250 -404 206 -396L160 -410Q30 -404 -104 -392L-126 -380L-170 -386Z"
            fill="#c99d64"
          />
          <path
            d="M-211 -246Q-174 -272 -142 -294L-222 -346L-254 -330L-292 -300Z"
            fill="#845c33"
            {...strich}
            strokeWidth={6}
          />
          <path
            d="M-211 -246Q0 -256 196 -260L212 -196L160 -184L120 -192L20 -176L-90 -178L-140 -168L-232 -176Z"
            fill="#c99d64"
            {...strich}
            strokeWidth={6}
          />
          <Striche
            farbe="#6f4b28"
            liste={[
              [[-180, -196], [-60, -204], 4, 0],
              [[60, -206], [180, -214], 4, 0],
              [[-60, -340], [60, -346], 4, 0],
            ]}
          />
          <Schnur
            punkte={[
              [-208, -62],
              [-150, -44],
              [-60, -40],
              [30, -14],
              [120, 4],
              [250, 2],
            ]}
          />
        </>
      )}
      {zettel && <Aufkleber x={104} y={-48} dreh={-5} mass={0.42} />}
    </Teil>
  </>
);

/** Aufkleber der Rückgabe, schon wieder halb ab */
export const Aufkleber = (ort) => (
  <Teil {...ort}>
    <path
      d="M-198 -90Q-60 -98 60 -95L188 -99Q193 -20 199 60L176 92Q60 88 -60 97L-192 91Q-190 0 -198 -90Z"
      fill="#efe6cc"
      {...strich}
      strokeWidth={7}
    />
    <path d="M-198 -90Q-60 -98 60 -95L188 -99L191 -60Q60 -58 -194 -52Z" fill="#E42441" />
    <Striche farbe="#f0707f" liste={[[[-180, -84], [120, -90], 5, 0]]} />
    <path d="M199 60L176 92L166 58Z" fill="#b8ae90" {...duenn} strokeWidth={5} />
    <Striche
      farbe="#cfc4a4"
      liste={[
        [[-180, 80], [-60, 86], 5, 0],
        [[-182, -40], [-178, 20], 4, 0],
      ]}
    />
    <g fontFamily="Alata" textAnchor="middle" fill="#1c2a22" fontSize={61}>
      <text x={-6} y={8}>
        Annahme
      </text>
      <text x={-10} y={70}>
        verweigert.
      </text>
    </g>
  </Teil>
);

/** Absteckband der Sonderkommission mit Zollstock, liegt am Boden */
export const Zollstock = (ort) => (
  <Teil {...ort}>
    <path
      d="M-150 14L-60 -26L-52 -14L-142 26ZM-60 -26L30 12L24 24L-64 -12ZM30 12L128 -28L134 -14L34 26Z"
      fill="#E9B628"
      {...duenn}
    />
    <path
      d="M-122 6L-118 13M-96 -6L-92 1M-30 -10L-34 -4M0 2L-4 8M62 2L66 9M90 -10L94 -3"
      {...duenn}
    />
  </Teil>
);

/* ---------- Ufo ---------- */

const FENSTER = [-124, 0, 124];
const LUKEN = [-398, -322, -246, 246, 322, 398];
/** Oberkante des Tellers an der Stelle a, für alles, was darauf sitzt */
const wulst = (a) => -300 - 142 * Math.sqrt(Math.max(0, 1 - (a / 575) ** 2)) ** 1.3;

const Bein = ({ f }) => (
  <g>
    <path
      d="M236 -196Q270 -214 312 -200Q318 -186 312 -172L262 -166Q240 -176 236 -196Z"
      fill={f('#3f4a4f')}
      {...strich}
    />
    {/* Hydraulik: Zylinder, blanke Kolbenstange, Schlauch */}
    <path d="M256 -178L296 -190L336 -92L302 -80Z" fill={f('#6b777b')} {...strich} />
    <path d="M282 -186L296 -190L336 -92L322 -87Z" fill={f('#434e52')} />
    <Striche farbe={f('#a9b4b1')} liste={[[[264, -168], [300, -86], 4, 0]]} />
    <path d="M296 -84L340 -98L346 -84L303 -70Z" fill={f('#3f4a4f')} {...duenn} />
    <path d="M312 -78L334 -86L360 -24L340 -18Z" fill={f('#c2cbc6')} {...strich} />
    <path d="M326 -83L334 -86L360 -24L352 -21Z" fill={f('#87928f')} />
    <path d="M300 -182Q352 -160 344 -110Q340 -70 366 -34" fill="none" {...strich} strokeWidth={8} />
    <path
      d="M300 -182Q352 -160 344 -110Q340 -70 366 -34"
      fill="none"
      stroke={f('#8a4f2c')}
      strokeWidth={3.6}
    />
    {/* Teller mit Gummirand auf einem Unterlegbrett */}
    <path d="M322 -26Q350 -44 384 -24L390 -12L316 -10Z" fill={f('#59646a')} {...strich} />
    <path d="M302 -13Q352 -20 404 -12L408 -1Q356 5 304 1Z" fill={f('#2a3135')} {...strich} />
    <path d="M286 1Q350 -4 424 1L422 9Q350 14 288 10Z" fill={f('#8a5f34')} {...duenn} />
    <Striche farbe={f('#b98a52')} liste={[[[300, 4], [400, 4], 1.6, 0]]} />
  </g>
);

const Gepaeck = ({ f }) => (
  <g>
    {/* Dachträger */}
    <path
      d="M-150 -622L-146 -648M-60 -642L-60 -660M36 -644L40 -660M-154 -646Q-50 -668 62 -652"
      fill="none"
      {...strich}
      strokeWidth={11}
    />
    <path
      d="M-150 -622L-146 -648M-60 -642L-60 -660M36 -644L40 -660M-154 -646Q-50 -668 62 -652"
      fill="none"
      stroke={f('#a9b4b1')}
      strokeWidth={4.5}
    />
    {/* Lederkoffer mit Ecken, Riemen und Aufklebern */}
    <path
      d="M-138 -656L-134 -714Q-132 -721 -124 -722L-10 -727Q-2 -727 -1 -719L4 -668Q4 -661 -4 -661L-128 -650Q-137 -649 -138 -656Z"
      fill={f('#8a4f2c')}
      {...strich}
    />
    <path
      d="M-137 -668Q-60 -676 3 -682L4 -668Q4 -661 -4 -661L-128 -650Q-137 -649 -138 -656Z"
      fill={f('#5c321b')}
    />
    <Striche farbe={f('#bd7c4b')} liste={[[[-124, -716], [-20, -721], 3, 0]]} />
    <path
      d="M-104 -723L-90 -723.6L-86 -653L-101 -652ZM-42 -726L-28 -726.4L-22 -660L-36 -658Z"
      fill={f('#3a2114')}
      {...duenn}
    />
    <path
      d="M-106 -694L-86 -695L-85 -682L-105 -681ZM-43 -699L-23 -700L-22 -687L-42 -686Z"
      fill={f('#E9B628')}
      {...duenn}
    />
    <path d="M-76 -706L-54 -709L-51 -691L-73 -688Z" fill={f('#efe6cc')} {...duenn} />
    <path d="M-71 -699Q-64 -706 -57 -700Q-60 -693 -67 -693Z" fill={f('#E42441')} />
    {/* gerolltes Zelt, darüber die Schwimmnudel */}
    <path
      d="M6 -668Q0 -690 14 -700Q58 -712 96 -696Q108 -684 102 -664Q92 -650 56 -654Q24 -652 6 -668Z"
      fill={f('#2f7f8f')}
      {...strich}
    />
    <path d="M8 -664Q54 -664 104 -672Q100 -652 56 -654Q24 -652 8 -664Z" fill={f('#1d525e')} />
    <path
      d="M84 -699Q74 -678 86 -653M84 -699Q104 -696 106 -678Q102 -654 86 -653M93 -690Q86 -678 93 -664"
      fill="none"
      {...duenn}
    />
    <path
      d="M30 -705Q24 -680 32 -653M58 -707Q53 -682 60 -653"
      fill="none"
      stroke={f('#E9B628')}
      strokeWidth={6}
    />
    <Striche farbe={f('#5fb0bb')} liste={[[[18, -694], [52, -701], 4, -0.05]]} />
    <path
      d="M-164 -734Q-168 -746 -156 -749Q-60 -764 30 -738Q78 -724 112 -742Q122 -744 124 -734Q122 -724 108 -720Q74 -708 26 -722Q-60 -744 -152 -731Q-162 -729 -164 -734Z"
      fill={f('#8300E9')}
      {...strich}
    />
    <Striche farbe={f('#b266f5')} liste={[[[-140, -745], [-20, -749], 3.6, -0.06]]} />
    <path d="M-92 -758L-94 -724M54 -737L52 -709" {...strich} strokeWidth={7} />
    {/* Schüssel mit Speichen und Empfänger */}
    <path d="M152 -590L172 -678" {...strich} strokeWidth={15} />
    <path d="M152 -590L172 -678" stroke={f('#7f8a8c')} strokeWidth={6} />
    <path
      d="M124 -724Q170 -716 206 -642Q160 -628 130 -664Q112 -694 124 -724Z"
      fill={f('#a9b4b1')}
      {...strich}
    />
    <path
      d="M124 -724Q178 -708 206 -642Q172 -650 148 -676Q128 -700 124 -724Z"
      fill={f('#dfe5de')}
      {...duenn}
    />
    <path
      d="M136 -702Q160 -692 176 -656M150 -708L162 -664M172 -694L148 -678"
      fill="none"
      stroke={f('#87928f')}
      strokeWidth={2.6}
    />
    <path d="M160 -680L206 -712M130 -716L204 -714" fill="none" {...strich} strokeWidth={4} />
    <path d="M198 -724L214 -720L212 -706L197 -708Z" fill={f('#E42441')} {...duenn} />
  </g>
);

const Kuppel = ({ f, licht }) => (
  <g>
    <path
      d="M-232 -426Q-236 -520 -190 -580Q-128 -646 -6 -650Q124 -646 188 -582Q238 -520 232 -426Z"
      fill={f('#ded8c2')}
      {...strich}
      strokeWidth={6}
    />
    <path
      d="M96 -634Q152 -618 188 -582Q238 -520 232 -426L176 -426Q186 -540 96 -634Z"
      fill={f('#aba58d')}
    />
    <path d="M-232 -456Q0 -438 233 -456L232 -426L-232 -426Z" fill={f('#aba58d')} />
    {/* Zierstreifen wie an alten Wohnwagen, Blechstöße, Nieten */}
    <path d="M-228 -474Q0 -454 230 -474L231 -460Q0 -441 -230 -460Z" fill={f('#c65b36')} />
    <path
      d="M-62 -647Q-68 -560 -64 -440M66 -645Q72 -560 66 -440"
      fill="none"
      stroke={f('#8f8a74')}
      strokeWidth={3}
    />
    <Striche
      farbe={f('#f6f1dd')}
      liste={[
        [[-206, -530], [-116, -626], 8, -0.12],
        [[-98, -634], [-50, -642], 5, -0.05],
      ]}
    />
    {[-216, -186, -80, -48, 50, 82, 188, 216].map((a) => (
      <circle key={a} cx={a} cy={-436 - (1 - (a / 220) ** 2) * 6} r={3} fill={f('#6e6a57')} />
    ))}
    {/* Regenspuren und Rost unter den Fenstern */}
    <Striche
      farbe={f('#b3a988')}
      liste={[
        [[-160, -456], [-158, -420], 3, 0],
        [[-92, -458], [-94, -430], 3, 0],
        [[38, -458], [36, -424], 3, 0],
        [[104, -458], [106, -430], 3, 0],
      ]}
    />
    {FENSTER.map((a, i) => (
      <g key={a} transform={`translate(${a} ${a ? -504 : -514}) rotate(${a / 40})`}>
        <path
          d="M-57 -44Q-55 -57 -42 -59Q0 -65 43 -59Q56 -57 57 -44L58 38Q57 50 45 51L-45 51Q-57 50 -58 38Z"
          fill={f('#87928f')}
          {...strich}
        />
        <path
          d="M-57 -44Q-55 -57 -42 -59Q0 -65 43 -59L41 -52Q0 -57 -44 -50L-50 36L-58 38Z"
          fill={f('#c9d2cc')}
        />
        <path
          d="M-46 -40Q-44 -49 -36 -50Q0 -55 37 -50Q46 -48 46 -39L48 32Q47 41 38 42L-38 42Q-47 41 -48 32Z"
          fill="#E9B628"
          {...duenn}
        />
        <path d="M-46 8L48 6L48 32Q47 41 38 42L-38 42Q-47 41 -48 32Z" fill="#c78f22" />
        {i === 1 && (
          <>
            <path d="M-12 42L-15 20L15 20L12 42Z" fill={f('#c65b36')} {...duenn} />
            <path
              d="M0 20Q-3 2 -20 -6Q-24 8 -6 18Q-10 -10 -2 -26Q8 -12 3 14Q10 -6 24 -8Q22 12 3 20Z"
              fill={f('#3f7a4a')}
              {...duenn}
            />
            <path d="M-16 24L16 24L15 29L-15 29Z" fill={f('#8a3a22')} />
          </>
        )}
        {i === 2 && <path d="M8 42L10 22Q8 6 20 4Q32 6 30 22L32 42Z" fill="#8a5f1c" />}
        {[-1, 1].map((r) => (
          <g key={r} transform={`scale(${r} 1)`}>
            <path
              d="M-47 -48Q-20 -56 -4 -52Q-8 -30 -22 -14Q-32 -2 -34 4L-36 24Q-42 28 -48 26Z"
              fill={f('#E42441')}
              {...duenn}
            />
            <path
              d="M-47 -48L-34 -51Q-38 -20 -40 25Q-44 28 -48 26ZM-22 -53L-14 -53Q-20 -26 -31 -8Q-24 -28 -22 -53Z"
              fill={f('#8f1527')}
            />
            <path d="M-42 4L-32 2L-32 9L-42 11Z" fill={f('#E9B628')} {...duenn} strokeWidth={2} />
          </g>
        ))}
        <path
          d="M-52 -50Q0 -60 52 -50L51 -44Q0 -53 -51 -44Z"
          fill={f('#8f1527')}
          {...duenn}
          strokeWidth={2}
        />
      </g>
    ))}
    {licht && <path d="M-14 -662Q0 -672 14 -662L12 -649L-12 -649Z" fill="#ffb02e" {...duenn} />}
  </g>
);

const Teller = ({ f, licht }) => (
  <g>
    <path
      d="M-560 -304Q-548 -334 -500 -364Q-400 -424 -232 -440Q0 -458 230 -440Q396 -426 498 -366Q548 -334 560 -306Q552 -278 500 -252Q400 -208 210 -194Q0 -184 -206 -194Q-400 -206 -500 -254Q-552 -280 -560 -304Z"
      fill={f('#9fb0ac')}
      {...strich}
      strokeWidth={6.5}
    />
    {/* Licht oben, Schatten unter der Zierleiste, Schattenseite rechts */}
    <path
      d="M-520 -348Q-404 -420 -232 -436Q0 -454 200 -438Q-20 -436 -200 -414Q-392 -390 -520 -348Z"
      fill={f('#c9d6cf')}
    />
    <path
      d="M300 -430Q430 -404 498 -366Q548 -334 560 -306L470 -290Q440 -370 300 -430Z"
      fill={f('#7d8f8e')}
    />
    <path
      d="M-558 -300Q-300 -250 0 -250Q300 -250 558 -300Q548 -276 500 -252Q400 -208 210 -194Q0 -184 -206 -194Q-400 -206 -500 -254Q-548 -278 -558 -300Z"
      fill={f('#5f7073')}
    />
    <path
      d="M-420 -222Q-220 -208 0 -206Q240 -208 430 -224Q360 -202 210 -194Q0 -184 -206 -194Q-350 -202 -420 -222Z"
      fill={f('#3f4d51')}
    />
    {/* Blechstöße, unregelmäßig, unten Wartungsklappe */}
    <path
      d="M-468 -381Q-476 -330 -452 -290M-190 -436Q-206 -350 -192 -262M182 -436Q200 -352 188 -262M462 -384Q474 -334 452 -290M-330 -250L-300 -201M344 -248L316 -201"
      fill="none"
      stroke={f('#5f7073')}
      strokeWidth={3.4}
      strokeLinecap="round"
    />
    <Striche
      farbe={f('#dfe9e2')}
      liste={[
        [[-440, -388], [-300, -420], 6, -0.04],
        [[-184, -430], [-60, -437], 4, 0],
        [[-532, -326], [-486, -354], 4, 0],
      ]}
    />
    {/* Goldene Zierleiste mit einer Lücke und Beule */}
    <path
      d="M-556 -314Q-300 -264 0 -264Q300 -264 556 -314L560 -295Q300 -240 0 -240Q-300 -240 -560 -295Z"
      fill={f('#E9B628')}
      {...duenn}
    />
    <path
      d="M-556 -302Q-300 -250 0 -250Q300 -250 558 -302L560 -295Q300 -240 0 -240Q-300 -240 -560 -295Z"
      fill={f('#a8791a')}
    />
    <Striche
      farbe={f('#f7dc83')}
      liste={[
        [[-520, -304], [-300, -270], 3, 0.02],
        [[-240, -264], [-110, -259], 3, 0],
      ]}
    />
    {/* Luken mit Rahmen */}
    {LUKEN.map((a, i) => (
      <g key={a} transform={`translate(${a} ${wulst(a) + 52})`}>
        <path
          d="M-15 -1Q-14 -14 1 -15Q15 -13 15 1Q14 14 0 14Q-14 13 -15 -1Z"
          fill={f('#5f7073')}
          {...duenn}
        />
        <path
          d="M-9 -1Q-8 -9 1 -9Q9 -8 9 1Q8 9 0 9Q-8 8 -9 -1Z"
          fill={i === 1 || i === 4 ? '#E9B628' : f('#23343a')}
        />
        <path d="M-6 -3Q-4 -7 0 -7L-3 -2Z" fill={f('#dfe9e2')} />
      </g>
    ))}
    {/* Flicken aus Blech mit Schrauben, Beule, Kratzer vom Einparken */}
    <path d="M-166 -414L-84 -420L-80 -372L-162 -364Z" fill={f('#b5a27c')} {...duenn} />
    <path d="M-163 -374L-80 -382L-80 -372L-162 -364Z" fill={f('#87774f')} />
    {[
      [-158, -406],
      [-92, -411],
      [-88, -380],
      [-154, -373],
      [-124, -409],
    ].map(([a, b]) => (
      <circle key={a} cx={a} cy={b} r={3.4} fill={f('#3a2f1c')} />
    ))}
    <path d="M94 -396Q124 -412 152 -392Q140 -370 112 -374Q98 -380 94 -396Z" fill={f('#7d8f8e')} />
    <Striche
      farbe={f('#c9d6cf')}
      liste={[
        [[98, -384], [130, -372], 4, 0.14],
        [[-540, -290], [-440, -262], 3, 0],
      ]}
    />
    <Striche
      farbe={f('#3f4d51')}
      liste={[
        [[-520, -282], [-430, -252], 4, 0.02],
        [[-500, -266], [-440, -246], 3, 0.02],
        [[102, -398], [140, -402], 3, -0.1],
        [[380, -346], [420, -338], 3, 0],
      ]}
    />
    <path
      d="M524 -330L548 -322L552 -308L532 -314ZM-548 -322L-528 -330L-522 -318L-540 -308Z"
      fill={f('#a1562a')}
    />
    {/* Reiseaufkleber */}
    <path
      d="M-52 -400Q-26 -412 -2 -398Q4 -376 -22 -366Q-48 -372 -52 -400Z"
      fill={f('#efe6cc')}
      {...duenn}
    />
    <path
      d="M-43 -378L-28 -396L-20 -386L-13 -393L-7 -382Q-16 -371 -24 -371Q-36 -372 -43 -378Z"
      fill={f('#2f7f8f')}
    />
    <path d="M22 -404L70 -407L72 -378L25 -374Z" fill={f('#8300E9')} {...duenn} />
    <path
      d="M30 -386Q38 -400 47 -389Q56 -400 65 -389"
      fill="none"
      stroke={f('#efe6cc')}
      strokeWidth={4}
      strokeLinecap="round"
    />
    {/* Rücklichter in Gummifassung */}
    {[-1, 1].map((r) => (
      <g key={r} transform={`scale(${r} 1)`}>
        <path
          d="M332 -301Q420 -314 506 -318Q514 -316 512 -306L502 -266Q500 -258 490 -256L350 -242Q340 -242 338 -250L328 -290Q327 -299 332 -301Z"
          fill={f('#23292c')}
          {...strich}
        />
        <path
          d="M424 -304L500 -310L492 -268L428 -260Z"
          fill={licht ? '#ff5a3c' : f('#a3202e')}
          {...duenn}
        />
        <path d="M426 -276L494 -284L492 -268L428 -260Z" fill={licht ? '#c93a24' : f('#6e1420')} />
        <path
          d="M340 -294L414 -302L418 -260L350 -252Z"
          fill={licht ? '#fff6d8' : f('#cfd3c4')}
          {...duenn}
        />
        <path d="M344 -268L417 -277L418 -260L350 -252Z" fill={licht ? '#f3d98a' : f('#9aa093')} />
        <path
          d="M442 -305L446 -262M462 -307L464 -265M482 -309L481 -267M362 -297L369 -254M388 -300L394 -257"
          fill="none"
          stroke={L}
          strokeWidth={2}
        />
      </g>
    ))}
    {/* Kennzeichen, eine Schraube fehlt */}
    <g transform="rotate(-1.5 0 -276)">
      <path
        d="M-92 -302Q-91 -308 -85 -308L86 -307Q92 -307 92 -300L90 -256Q90 -250 84 -250L-84 -249Q-90 -249 -91 -255Z"
        fill="#efe6cc"
        {...strich}
      />
      <path
        d="M-91 -260L90 -262L90 -256Q90 -250 84 -250L-84 -249Q-90 -249 -91 -255Z"
        fill="#b8ae90"
      />
      <text x={0} y={-268} fontFamily="Alata" fontSize={31} textAnchor="middle" fill="#1c2a22">
        WEIT WEG
      </text>
      <circle cx={-82} cy={-300} r={3} fill={L} />
      <circle cx={83} cy={-299} r={3} fill={L} />
    </g>
  </g>
);

/** Eine Dose im Regal: Mitte unten, Bauchbinde in der Farbe */
const Dose = ({ x, y, farbe, b = 9, h = 22 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M${-b} 0L${-b} ${-h + 2}Q0 ${-h - 3} ${b} ${-h + 2}L${b} 0Q0 4 ${-b} 0Z`}
      fill="#b9c1c0"
      {...duenn}
      strokeWidth={2.4}
    />
    <path
      d={`M${-b + 1} -4Q0 -1 ${b - 1} -4L${b - 1} ${-h + 6}Q0 ${-h + 9} ${-b + 1} ${-h + 6}Z`}
      fill={farbe}
    />
    <path
      d={`M${b * 0.4} -2.5L${b - 1} -4L${b - 1} ${-h + 6}L${b * 0.4} ${-h + 8}Z`}
      fill={dunkler(farbe)}
    />
    <path
      d={`M${-b + 2} ${-h + 1}Q0 ${-h - 2} ${b - 2} ${-h + 1}`}
      fill="none"
      stroke="#eef1ec"
      strokeWidth={1.8}
    />
  </g>
);
/** Gerollte Isomatte von vorn, mit Gurt */
const Rolle = ({ x, y, r, farbe }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={farbe} {...duenn} strokeWidth={2.8} />
    <path
      d={`M${r * 0.7} 0A${r * 0.7} ${r * 0.7} 0 1 1 0 ${-r * 0.7}A${r * 0.45} ${r * 0.45} 0 1 1 ${-r * 0.4} 0A${r * 0.25} ${r * 0.25} 0 1 0 ${r * 0.1} ${r * 0.1}`}
      fill="none"
      stroke={dunkler(farbe, 0.55)}
      strokeWidth={2.4}
    />
  </g>
);
/** Kofferraum der Dauercamper: Lichterkette, Klorolle unter Häkelhut, Dosen, Gartenzwerg mit drittem Auge, Grill, Isomatten */
const Kofferraum = () => (
  <g>
    {/* Rückwand aus Holz, oben Schatten */}
    <path d="M-81 -173Q0 -182 81 -173L79 -20L-79 -20Z" fill="#6e4726" />
    <path d="M-79 -92Q0 -88 79 -92L79 -20L-79 -20Z" fill="#45301f" />
    <path
      d="M-52 -176Q-54 -140 -51 -104M-25 -178Q-23 -140 -25 -103M4 -178Q2 -140 4 -103M31 -178Q33 -140 31 -103M57 -176Q55 -140 56 -104M-46 -90L-45 -22M-8 -89L-8 -22M30 -89L31 -22"
      fill="none"
      stroke="#3b2413"
      strokeWidth={2.4}
    />
    <Striche
      farbe="#8a5c33"
      liste={[
        [[-68, -160], [-66, -118], 2, 0.03],
        [[-14, -165], [-13, -128], 2, 0.03],
        [[42, -166], [43, -140], 2, 0.03],
      ]}
    />
    <path d="M-81 -173Q0 -182 81 -173L80 -163Q0 -172 -80 -163Z" fill="#2f1d10" />
    {/* Lichterkette */}
    <path
      d="M-80 -165Q-60 -146 -38 -162Q-18 -146 2 -163Q24 -146 42 -162Q62 -148 80 -165"
      fill="none"
      stroke={L}
      strokeWidth={2.2}
    />
    {[
      [-66, -154, '#E42441'],
      [-50, -154, '#E9B628'],
      [-26, -154, '#7CC3B4'],
      [-10, -154, '#8300E9'],
      [15, -154, '#E9B628'],
      [31, -154, '#E42441'],
      [54, -154, '#7CC3B4'],
      [69, -156, '#E9B628'],
    ].map(([x, y, f]) => (
      <path
        key={x}
        d={`M${x - 2} ${y}L${x + 2} ${y}Q${x + 5} ${y + 7} ${x} ${y + 11}Q${x - 5} ${y + 7} ${x - 2} ${y}Z`}
        fill={f}
        {...duenn}
        strokeWidth={1.8}
      />
    ))}
    {/* Klorolle unter dem Häkelhut */}
    <path
      d="M-73 -103L-73 -118L-49 -118L-49 -103Q-61 -99 -73 -103Z"
      fill="#efe9d8"
      {...duenn}
      strokeWidth={2.4}
    />
    <path
      d="M-79 -116Q-61 -109 -43 -116Q-42 -122 -49 -123Q-49 -137 -61 -138Q-73 -137 -73 -123Q-80 -122 -79 -116Z"
      fill="#E42441"
      {...duenn}
      strokeWidth={2.6}
    />
    <path
      d="M-72 -124Q-61 -119 -50 -124M-70 -130Q-61 -126 -52 -130"
      fill="none"
      stroke="#f3a9b4"
      strokeWidth={2}
      strokeDasharray="3 2.4"
    />
    <circle cx={-61} cy={-140} r={4} fill="#efe9d8" {...duenn} strokeWidth={2} />
    {/* Dosenvorrat */}
    <Dose x={-31} y={-103} farbe="#E9B628" />
    <Dose x={-11} y={-102} farbe="#C23A2A" />
    <Dose x={-21} y={-125} farbe="#5FA083" h={20} />
    {/* Gartenzwerg mit drittem Auge */}
    <path
      d="M11 -102Q8 -118 16 -124L32 -124Q40 -117 37 -102Q24 -98 11 -102Z"
      fill="#2f6f9a"
      {...duenn}
      strokeWidth={2.4}
    />
    <path
      d="M14 -130Q12 -112 24 -108Q36 -112 34 -130Z"
      fill="#efe9d8"
      {...duenn}
      strokeWidth={2.2}
    />
    <path
      d="M14 -131Q15 -122 24 -121Q33 -122 34 -131Z"
      fill="#D9A9C6"
      {...duenn}
      strokeWidth={1.8}
    />
    <path
      d="M12 -130Q16 -144 26 -150Q32 -142 36 -130Q24 -135 12 -130Z"
      fill="#E42441"
      {...duenn}
      strokeWidth={2.4}
    />
    <circle cx={24} cy={-136} r={3.4} fill="#fffdf2" {...duenn} strokeWidth={1.4} />
    <path
      d="M19 -127h.1M29 -127h.1M24 -136h.1"
      stroke={L}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
    <path d="M24 -125v3" stroke="#a86f8f" strokeWidth={3} strokeLinecap="round" />
    {/* Sonnenmilch und Federball */}
    <path
      d="M44 -102L44 -122Q50 -126 56 -122L56 -102Q50 -99 44 -102ZM47 -124L47 -130L53 -130L53 -124Z"
      fill="#E9B628"
      {...duenn}
      strokeWidth={2.2}
    />
    <circle cx={50} cy={-112} r={3.6} fill="#E42441" />
    <path d="M66 -103L70 -128" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <path d="M66 -103L70 -128" stroke="#d9c391" strokeWidth={2.6} strokeLinecap="round" />
    <ellipse cx={71} cy={-137} rx={8} ry={10.5} fill="#8d7444" {...duenn} strokeWidth={2.6} />
    <path
      d="M65 -141L77 -139M64 -135L77 -133M68 -146L67 -129M74 -146L73 -128"
      stroke="#efe6cc"
      strokeWidth={1.3}
    />
    {/* Regalbrett */}
    <path d="M-80 -103Q0 -99 80 -103L80 -92Q0 -88 -80 -92Z" fill="#a3703c" {...duenn} />
    <Striche
      farbe="#cf9b5e"
      liste={[
        [[-72, -100], [30, -98], 2, 0],
        [[44, -99], [70, -100], 1.8, 0],
      ]}
    />
    {/* unten: Isomatten, Kugelgrill, Handtuch an der Leine; die Mitte bleibt frei für die Kühlbox */}
    <Rolle x={-64} y={-34} r={14} farbe="#5FA083" />
    <Rolle x={-36} y={-33} r={13} farbe="#8300E9" />
    <Rolle x={-51} y={-57} r={13} farbe="#c65b36" />
    <path
      d="M40 -44L32 -20M62 -44L70 -20M51 -42L51 -20"
      stroke={L}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path d="M30 -58Q32 -38 51 -37Q70 -38 72 -58Z" fill="#23282b" {...duenn} strokeWidth={2.6} />
    <path
      d="M29 -58Q32 -78 51 -79Q70 -78 73 -58Q51 -54 29 -58Z"
      fill="#E42441"
      {...duenn}
      strokeWidth={2.6}
    />
    <path
      d="M37 -65Q41 -73 49 -74"
      fill="none"
      stroke="#f3a9b4"
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    <path d="M46 -80Q51 -87 56 -80" fill="none" {...duenn} strokeWidth={3} />
    <path
      d="M-20 -90L10 -89L9 -58L3 -62L-4 -57L-11 -62L-18 -58Z"
      fill="#efe6cc"
      {...duenn}
      strokeWidth={2.4}
    />
    <path d="M-19 -82L10 -81M-19 -74L9 -73" stroke="#2f6f9a" strokeWidth={3.4} />
    {/* Boden mit Läufer */}
    <path d="M-82 -20L82 -20L82 2L-82 2Z" fill="#4d3018" />
    <path d="M-82 -20L82 -20" stroke="#6e4726" strokeWidth={4} />
    <path d="M-46 -18L46 -18L54 1L-54 1Z" fill="#8a3a22" {...duenn} strokeWidth={2.2} />
    <path
      d="M-48 -13L48 -13M-51 -5L51 -5"
      stroke="#E9B628"
      strokeWidth={2.4}
      strokeDasharray="6 4"
    />
  </g>
);

const Mittelteil = ({ f, offen }) => (
  <g>
    <path
      d="M-178 -214Q-172 -120 -160 -4Q-158 2 -150 2L150 1Q158 1 160 -5Q172 -110 178 -214Z"
      fill={f('#7d8b8c')}
      {...strich}
    />
    <path
      d="M112 -214L178 -214Q172 -110 160 -5Q158 1 150 1L104 1Q116 -100 112 -214Z"
      fill={f('#526066')}
    />
    <path d="M-176 -204Q0 -186 176 -204L174 -176Q0 -160 -173 -176Z" fill={f('#434f54')} />
    {/* Wellblech, Spritzer vom Feld */}
    {[-158, -146, -134, -122, -110].map((a, i) => (
      <path
        key={a}
        d={`M${a} -168Q${a + 4} -90 ${a + 8 + i} -8`}
        fill="none"
        stroke={f(i % 2 ? '#a5b2b0' : '#526066')}
        strokeWidth={4}
        strokeLinecap="round"
      />
    ))}
    {[118, 132, 146].map((a) => (
      <path
        key={a}
        d={`M${a + 8} -168Q${a + 4} -90 ${a - 2} -8`}
        fill="none"
        stroke={f('#37444a')}
        strokeWidth={4}
        strokeLinecap="round"
      />
    ))}
    <path
      d="M-161 -14Q-140 -28 -122 -16Q-108 -30 -94 -14L-92 1L-150 2Q-158 2 -161 -14ZM96 1L98 -16Q112 -28 126 -14Q146 -26 161 -12Q158 1 150 1Z"
      fill={f('#6b4e30')}
    />
    {/* Gasflasche und Steckdose */}
    <path
      d="M-150 -8L-151 -58Q-150 -72 -136 -73Q-121 -72 -120 -58L-119 -8Q-134 -3 -150 -8Z"
      fill={f('#c65b36')}
      {...strich}
    />
    <path d="M-131 -73Q-121 -72 -120 -58L-119 -8L-129 -6Q-126 -40 -131 -73Z" fill={f('#8a3a22')} />
    <path
      d="M-143 -73L-142 -84L-128 -84L-127 -73ZM-128 -80Q-104 -88 -106 -118"
      fill={f('#5f7073')}
      {...duenn}
    />
    <Striche farbe={f('#efa07c')} liste={[[[-145, -58], [-144, -20], 3, 0]]} />
    {/* Türrahmen und Tür */}
    <path d="M-98 -186Q0 -198 98 -186L93 2L-93 2Z" fill={f('#a5b2b0')} {...strich} />
    <path
      d="M-86 -177Q0 -187 86 -177L82 2L-82 2Z"
      fill={offen ? '#2b1d14' : f('#c65b36')}
      {...strich}
    />
    {offen ? (
      <g>
        <Kofferraum />
        {/* Türblatt von innen */}
        <path d="M86 -178Q120 -196 152 -200L150 12Q116 12 82 2Z" fill={f('#c65b36')} {...strich} />
        <path d="M83 -46L151 -36L150 12Q116 12 82 2Z" fill={f('#8a3a22')} />
        <path
          d="M98 -164Q118 -174 138 -176L137 -108Q116 -106 98 -102Z"
          fill={f('#87928f')}
          {...duenn}
        />
        <path d="M103 -158Q118 -166 133 -168L132 -114Q118 -112 103 -109Z" fill="#E9B628" />
        <path d="M100 -84L136 -86L134 -54L100 -56Z" fill={f('#8a3a22')} {...duenn} />
        <path
          d="M104 -84L108 -98L116 -84M120 -85L126 -102L130 -86"
          fill={f('#efe6cc')}
          {...duenn}
          strokeWidth={2.2}
        />
        <Striche farbe={f('#ec9873')} liste={[[[92, -174], [92, -60], 3, 0]]} />
      </g>
    ) : (
      <g>
        <path d="M46 -181L86 -177L82 2L42 2Q50 -90 46 -181Z" fill={f('#9a4226')} />
        <path
          d="M-68 -62Q0 -68 66 -62L64 -14Q0 -10 -66 -14Z"
          fill="none"
          stroke={f('#8a3a22')}
          strokeWidth={4}
        />
        <Striche
          farbe={f('#ec9873')}
          liste={[
            [[-76, -164], [-74, -30], 4, 0],
            [[-60, -59], [10, -62], 2.4, 0],
          ]}
        />
        <path d="M-52 -160Q0 -172 52 -160L50 -92Q0 -86 -50 -92Z" fill={f('#87928f')} {...strich} />
        <path d="M-44 -153Q0 -163 44 -153L42 -99Q0 -94 -42 -99Z" fill="#E9B628" {...duenn} />
        <path d="M-43 -122L43 -122L42 -99Q0 -94 -42 -99Z" fill="#c78f22" />
        <path d="M0 -158V-97M-43 -128Q0 -132 43 -128" fill="none" {...duenn} />
        <path d="M54 -84L70 -84L69 -58L55 -58Z" fill={f('#c9d2cc')} {...duenn} />
        <path
          d="M48 -74Q58 -80 66 -73L64 -67Q56 -71 50 -67Z"
          fill={f('#5f7073')}
          {...duenn}
          strokeWidth={2.4}
        />
      </g>
    )}
    {/* Schwelle mit Fußmatte */}
    <path d="M-96 -3Q0 -8 96 -3L98 7Q0 12 -98 7Z" fill={f('#3f4d51')} {...duenn} />
  </g>
);

/** Markise: gestreiftes Tuch, das zwischen den Stangen durchhängt, Seile mit Heringen, Lampions aus */
const Markise = ({ f }) => {
  const stangen = 'M-520 -4Q-506 -130 -492 -252M-206 -4Q-204 -110 -198 -206';
  const o = (u) => [-450 + 274 * u, -292 + 26 * u + 10 * Math.sin(Math.PI * u)];
  const v = (u) => [-532 + 332 * u, -236 + 44 * u + 20 * Math.sin(Math.PI * u)];
  return (
    <g>
      <path d="M-492 -252L-598 4M-198 -206L-150 -4" fill="none" stroke={L} strokeWidth={4} />
      <path d="M-604 -8L-592 8M-598 -10L-606 6" {...strich} strokeWidth={6} />
      <path d={stangen} fill="none" {...strich} strokeWidth={14} />
      <path d={stangen} fill="none" stroke={f('#8d9896')} strokeWidth={6.5} />
      <path
        d={stangen}
        transform="translate(-1.5 0)"
        fill="none"
        stroke={f('#d5dcd6')}
        strokeWidth={2.4}
      />
      <path
        d="M-516 -124L-498 -128L-497 -114L-514 -110ZM-210 -104L-194 -106L-194 -92L-209 -90Z"
        fill={f('#434e52')}
        {...duenn}
      />
      {Array.from({ length: 7 }, (_, i) => {
        const [a, b] = [i / 7, (i + 1) / 7];
        const [p, q, r, t] = [v(a), v(b), o(a), o(b)];
        const farbe = f(i % 2 ? '#efe6cc' : '#E42441');
        const mitte = (p[0] + q[0]) / 2;
        const tief = (p[1] + q[1]) / 2;
        return (
          <g key={i}>
            <path
              d={`M${r.join(' ')}L${t.join(' ')}L${q.join(' ')}L${p.join(' ')}Z`}
              fill={farbe}
              {...duenn}
              strokeWidth={4}
            />
            <path
              d={`M${r[0] + 8} ${r[1] + 6}L${t[0] - 2} ${t[1] + 3}L${t[0] - 6} ${t[1] + 14}L${r[0] + 4} ${r[1] + 15}Z`}
              fill={heller(farbe, 0.35)}
            />
            <path
              d={`M${p.join(' ')}L${q.join(' ')}L${q[0] + 1} ${q[1] + 15}Q${mitte + 14} ${tief + 33} ${mitte} ${tief + 34}Q${mitte - 16} ${tief + 33} ${p[0] + 1} ${p[1] + 15}Z`}
              fill={dunkler(farbe, 0.24)}
              {...duenn}
              strokeWidth={4}
            />
          </g>
        );
      })}
      <path
        d="M-456 -298Q-310 -272 -172 -270L-172 -260Q-312 -262 -456 -286Z"
        fill={f('#59646a')}
        {...duenn}
      />
    </g>
  );
};
/**
 * Ufo der Campingfamilie, steht auf x/y (Mitte): ein alter Wohnwagen in Tellerform. Die Tür liegt ebenerdig im Mittelteil.
 * offen: Tür auf; licht: Rückfahrlichter an; vorzelt: Markise ausgefahren; in der Tür steht children (Nullpunkt Schwelle Mitte).
 */
export const Ufo = ({ x, y, mass = 1, offen, licht, vorzelt, zeit = 'tag', children }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a22', 0.36));
  return (
    <>
      <Teil x={x} y={y} mass={mass}>
        <Rau kasten={[-640, -820, 1280, 860]} fein={4}>
          <Bein f={f} />
          <g transform="scale(-1 1)">
            <Bein f={f} />
          </g>
          <Mittelteil f={f} offen={offen} />
          <Kuppel f={f} licht={licht} />
          <Gepaeck f={f} />
          <Teller f={f} licht={licht} />
        </Rau>
      </Teil>
      {children && (
        <Ort x={x} y={y} mass={mass}>
          {children}
        </Ort>
      )}
      {vorzelt && (
        <Teil x={x} y={y} mass={mass}>
          <Markise f={f} />
        </Teil>
      )}
    </>
  );
};

/* ---------- Spur ---------- */

/** Reifenspur aus Stollenabdrücken zwischen zwei Punkten, zum Betrachter hin breiter: [x, y, Breite] */
export const Spur = ({ von, bis, farbe = '#1c1a12', zahl = 26 }) => (
  <Flaeche>
    {Array.from({ length: zahl }, (_, i) => {
      const u = (i / zahl) ** 1.35;
      const [x, y, b] = von.map((v, k) => v + (bis[k] - v) * u);
      const s = random(`spur-${i}`) * 0.2 + 0.9;
      return (
        <path
          key={i}
          d={`M${x - b * 0.5 * s} ${y}L${x - b * 0.04} ${y - b * 0.13}L${x - b * 0.04} ${y - b * 0.02}L${x - b * 0.46} ${y + b * 0.12}ZM${x + b * 0.5} ${y + b * 0.05}L${x + b * 0.05} ${y - b * 0.09}L${x + b * 0.05} ${y + b * 0.03}L${x + b * 0.47 * s} ${y + b * 0.17}Z`}
          fill={farbe}
        />
      );
    })}
  </Flaeche>
);
