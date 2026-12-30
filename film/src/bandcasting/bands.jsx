import { Element } from '../Element.jsx';
import { Ort } from '../danke-fuers-holz/helfer.jsx';
import { Sofa } from '../luftnummer/requisiten.jsx';
import { tut } from '../musikwettbewerb/bilder.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { useLage } from '../weltstadt/lage.jsx';
import { L, duenn, strich, ton } from '../weltstadt/strich.js';
import { Bewegt, Lebt } from './gemeinsam.jsx';
import { mitWeg, useRegie } from './leben.jsx';

/* Die Bands der Geschichte „Bandcasting“, gezeichnet um ihren Standpunkt unten in der Mitte */

const kante = { ...strich, strokeWidth: 3.4 };
const zug = { fill: 'none', ...strich };

/* ---------- Gullykinder: Wal, Fische, Krebse ---------- */

const WAL = {
  haut: '#2f5f6e',
  tief: '#1d424e',
  hell: '#4c8494',
  bauch: '#d9d2b4',
  falte: '#a59d7c',
};

/** Fisch, steht auf der Schwanzflosse und schaut nach links */
const Fisch = ({ farbe, kamm, children }) => {
  const tief = ton(farbe, L, 0.35);
  return (
    <g>
      <path d="M-4 -22Q-30 -6 -34 4Q-14 0 0 -6Q16 2 36 2Q30 -10 8 -22Z" fill={tief} {...kante} />
      <path d="M14 -92L38 -112L30 -88L46 -86L32 -70L44 -58L22 -48Z" fill={kamm} {...kante} />
      <path
        d="M-6 -120Q-36 -104 -34 -70Q-32 -30 0 -16Q28 -30 28 -70Q26 -112 -6 -120Z"
        fill={farbe}
        {...kante}
      />
      <path d="M6 -112Q26 -100 28 -70Q28 -30 0 -16Q14 -40 14 -68Q14 -96 6 -112Z" fill={tief} />
      <circle cx={-14} cy={-88} r={10} fill="#f2ead2" {...duenn} />
      <circle cx={-17} cy={-87} r={3.6} fill={L} />
      <path d="M-25 -98L-3 -95" {...zug} strokeWidth={4} />
      <path d="M-36 -68Q-26 -62 -18 -68" {...zug} strokeWidth={4} />
      {children}
    </g>
  );
};
/** Kleine Gitarre quer vor dem Fisch; saiten: 6 oder 4 */
const Klampfe = ({ saiten, farbe }) => (
  <g transform="translate(2 -46) rotate(14)">
    <path d="M-10 -7L-86 -8L-104 -14L-106 8L-86 7L-10 7Z" fill="#6b4424" {...kante} />
    <path
      d="M44 -24L12 -10Q-10 -30 -18 -16Q-10 0 -18 14Q-10 28 10 14L42 26L30 0Z"
      fill={farbe}
      {...kante}
    />
    {Array.from({ length: saiten }, (_, i) => {
      const y = -5 + (10 * i) / (saiten - 1);
      return <path key={i} d={`M-100 ${y}L20 ${y}`} stroke="#e6dcc0" strokeWidth={0.9} />;
    })}
    <path d="M-4 10Q6 -2 14 4" {...zug} strokeWidth={10} />
    <path
      d="M-4 10Q6 -2 14 4"
      {...zug}
      strokeWidth={5}
      stroke={farbe === '#E9B628' ? '#c9561c' : '#8f5bd0'}
    />
  </g>
);
const Klavier = () => (
  <g>
    <path d="M-66 0L-64 -72L-40 -78L-40 -118L34 -122L38 2Z" fill="#5a2418" {...kante} />
    <path d="M10 -118L34 -122L38 2L14 2Z" fill="#3a1710" />
    <path d="M-72 -64L-34 -70L-34 -54L-72 -48Z" fill="#f2ead2" {...kante} />
    <path d="M-62 -66V-51M-52 -67V-52M-43 -68V-53" stroke={L} strokeWidth={4} />
    <path d="M-28 -104L4 -106L5 -84L-27 -82Z" fill="#8c3a26" {...duenn} />
  </g>
);
export const Krebs = ({ haut = '#d0402c', wuetend, ...ort }) => {
  const tief = ton(haut, L, 0.35);
  return (
    <Teil {...ort}>
      <path
        d="M-34 -14L-54 -4L-58 6M-28 -8L-40 6M34 -14L54 -4L58 6M28 -8L40 6"
        {...zug}
        strokeWidth={9}
      />
      <path
        d="M-34 -14L-54 -4L-58 6M-28 -8L-40 6M34 -14L54 -4L58 6M28 -8L40 6"
        {...zug}
        strokeWidth={4}
        stroke={haut}
      />
      <path d="M-36 -34L-60 -62M36 -34L60 -62" {...zug} strokeWidth={13} />
      <path d="M-36 -34L-60 -62M36 -34L60 -62" {...zug} strokeWidth={7} stroke={haut} />
      {[-1, 1].map((s) => (
        <path
          key={s}
          transform={`translate(${s * 62} -66) scale(${s} 1)`}
          d="M-10 6Q-22 -12 -6 -30Q-6 -16 4 -14Q6 -28 18 -32Q26 -8 12 8Q0 14 -10 6Z"
          fill={haut}
          {...kante}
        />
      ))}
      <path d="M-14 -46L-16 -66M14 -46L16 -66" {...zug} strokeWidth={6} />
      <path
        d="M-46 -30Q-34 -54 0 -54Q34 -54 46 -30Q38 -4 0 -2Q-38 -4 -46 -30Z"
        fill={haut}
        {...kante}
      />
      <path d="M-45 -26Q0 -10 45 -26Q38 -4 0 -2Q-38 -4 -45 -26Z" fill={tief} />
      <circle cx={-16} cy={-70} r={9} fill="#f2ead2" {...duenn} />
      <circle cx={16} cy={-70} r={9} fill="#f2ead2" {...duenn} />
      <circle cx={-14} cy={-69} r={3.4} fill={L} />
      <circle cx={14} cy={-69} r={3.4} fill={L} />
      {wuetend && <path d="M-28 -84L-8 -76M28 -84L8 -76" {...zug} strokeWidth={4.4} />}
      <path d="M-14 -24Q0 -30 14 -24" {...zug} strokeWidth={4} />
    </Teil>
  );
};
const Schiessbude = () => (
  <g>
    <path d="M-66 -58L-66 0M-66 -58L-94 -52L-38 -66Z" fill="#E9B628" {...kante} />
    <path d="M62 -66L62 0M62 -66L32 -72L92 -60Z" fill="#E9B628" {...kante} />
    <circle cy={-32} r={34} fill="#8300E9" {...kante} />
    <circle cy={-32} r={25} fill="#e6dcc0" {...duenn} />
    <path d="M-13 -40L-4 -30L-13 -22M4 -24L15 -40" {...zug} strokeWidth={4} />
  </g>
);
/** mund 0 bis 1. band: Fische und Krebse sitzen obenauf. blaeht: holt Luft */
export const Wal = ({
  mund: ruhe = 0.3,
  band = true,
  wach: lid = 0.45,
  blaeht: luft = 0,
  ...lage
}) => {
  const { film, t, spur, laut } = useLage();
  const r = useRegie('wal');
  const singt = film && spur('Wal').length > 0;
  const mund = r.mund ?? (singt ? 0.12 + 0.85 * laut('Wal') : ruhe);
  const wach = r.wach ?? (film ? lid * (Math.sin(t * 0.9) > 0.96 ? 0.2 : 1) : lid);
  const blaeht = r.blaeht ?? (film ? luft + 0.09 * Math.sin(t * 1.1) : luft);
  const ort = mitWeg(lage, r);
  /** Die Kapelle wiegt sich träge, jeder etwas später */
  const wiege = (n) => (film ? 6 * Math.sin(t * (r.takt ?? 2.2) - n * 0.6) : 0);
  if (r.fort) return null;
  const k = 60 * mund;
  return (
    <Teil {...ort}>
      <path d="M-450 4Q0 -16 470 0Q300 26 0 26Q-300 24 -450 4Z" fill="#12180f" />
      {/* Fluke */}
      <path
        d="M320 -200Q400 -210 420 -270Q380 -330 390 -372Q440 -362 462 -318Q500 -352 556 -346Q540 -290 486 -262Q470 -150 330 -90Z"
        fill={WAL.haut}
        {...strich}
      />
      <path
        d="M462 -318Q474 -290 486 -262Q470 -150 330 -90L326 -120Q430 -170 446 -262Z"
        fill={WAL.tief}
      />
      <path
        d={`M-452 -186C-452 ${-330 - 40 * blaeht} -320 ${-402 - 50 * blaeht} -130 ${-402 - 60 * blaeht}C70 ${-402 - 60 * blaeht} 240 -330 340 -210Q380 -120 300 -50Q200 4 0 2L-200 2Q-400 0 -446 ${-110 + k * 0.4}Z`}
        fill={WAL.haut}
        {...strich}
      />
      <path
        d="M340 -210Q380 -120 300 -50Q200 4 0 2L-60 2Q180 -40 250 -130Q290 -190 280 -262Q316 -236 340 -210Z"
        fill={WAL.tief}
      />
      {/* Maul innen, Unterkiefer mit Bauchfalten */}
      <path
        d={`M-452 -186Q-330 -150 -190 -164L-196 ${-150 + k}Q-330 ${-130 + k} -446 ${-160 + k}Z`}
        fill="#4a1420"
        {...kante}
      />
      {mund > 0.25 && (
        <path
          d={`M-400 ${-152 + k * 0.7}Q-330 ${-172 + k * 0.7} -240 ${-146 + k * 0.9}Q-320 ${-130 + k} -400 ${-152 + k * 0.7}Z`}
          fill="#b8465a"
        />
      )}
      <path
        d={`M-452 ${-168 + k}Q-330 ${-128 + k} -190 ${-156 + k}Q-90 -110 -40 2L-200 2Q-400 0 -446 -80Z`}
        fill={WAL.bauch}
        {...strich}
      />
      <path
        d={`M-440 ${-128 + k * 0.8}Q-320 ${-92 + k * 0.7} -176 ${-118 + k * 0.6}M-428 ${-92 + k * 0.5}Q-300 ${-58 + k * 0.3} -140 ${-82 + k * 0.3}M-396 ${-56 + k * 0.2}Q-270 -30 -106 -46M-330 -24Q-220 -12 -76 -20`}
        {...zug}
        stroke={WAL.falte}
        strokeWidth={5}
      />
      <path d="M-190 -160Q-176 -180 -186 -198" {...zug} />
      {/* Auge, halb zu */}
      <circle cx={-232} cy={-232} r={25} fill="#f2ead2" {...strich} strokeWidth={4} />
      <circle cx={-238} cy={-224} r={10} fill={L} />
      <path
        d={`M-259 -232A27 27 0 0 1 -205 -232Q-232 ${-246 + 40 * (1 - wach)} -259 -232Z`}
        fill={WAL.tief}
        {...strich}
        strokeWidth={4}
      />
      <path d="M-262 -276Q-230 -286 -200 -266" {...zug} strokeWidth={6} />
      {/* Nietenband und Sicherheitsnadel: der Punk im Wal */}
      <path d="M-96 -404Q-60 -230 -66 -56L-26 -50Q-16 -240 -52 -404Z" fill="#23292b" {...kante} />
      {[-360, -308, -256, -204, -152, -100].map((y, i) => (
        <path
          key={y}
          transform={`translate(${-70 + i * 5 - (i > 3 ? (i - 3) * 6 : 0)} ${y})`}
          d="M-10 8L0 -12L10 8Z"
          fill="#c9cfca"
          {...duenn}
          strokeWidth={2.4}
        />
      ))}
      <path
        d="M40 -110Q70 -120 100 -86Q130 -30 210 -4Q130 26 60 -10Q24 -50 40 -110Z"
        fill={WAL.hell}
        {...strich}
      />
      <path d="M60 -10Q24 -50 40 -110Q50 -50 210 -4Q130 26 60 -10Z" fill={WAL.tief} />
      <path
        d="M86 -60L148 -34Q160 -28 152 -18Q144 -12 132 -20L80 -44Q70 -58 86 -60Z"
        {...zug}
        stroke="#c9cfca"
        strokeWidth={5}
      />
      <path
        d="M130 -286l26 8M176 -250l22 12M-330 -318l-22 14M20 -330l30 2M200 -160l16 14"
        {...zug}
        stroke={WAL.hell}
        strokeWidth={7}
      />
      <path d="M-20 -404Q0 -396 24 -402" {...zug} strokeWidth={9} />
      {band && (
        <g transform={`translate(0 ${-46 * blaeht})`}>
          <g transform="translate(-262 -372) rotate(-13)">
            <g transform="translate(58 0)">
              <Klavier />
            </g>
          </g>
          <g transform={`translate(-106 -398) rotate(${-2 + wiege(0)}) scale(1.06)`}>
            <Fisch farbe="#d9701c" kamm="#8fc044">
              <path d="M-22 -54L-66 -52" {...zug} strokeWidth={13} />
              <path d="M-22 -54L-66 -52" {...zug} strokeWidth={7} stroke="#d9701c" />
            </Fisch>
          </g>
          <g transform={`translate(20 -398) rotate(${3 + wiege(1)}) scale(1.06)`}>
            <Fisch farbe="#c9561c" kamm="#E42441">
              <Klampfe saiten={6} farbe="#E9B628" />
            </Fisch>
          </g>
          <g transform={`translate(132 -372) rotate(${16 + wiege(2)}) scale(1.06)`}>
            <Fisch farbe="#8f5bd0" kamm="#E9B628">
              <Klampfe saiten={4} farbe="#1f6f63" />
            </Fisch>
          </g>
          <g transform={`translate(246 -312) rotate(${33 + wiege(3) * 0.4})`}>
            <Schiessbude />
          </g>
        </g>
      )}
      {band && <Krebsreihe hoch={46 * blaeht} />}
    </Teil>
  );
};
const Krebsreihe = ({ hoch }) => {
  const { t } = useLage();
  const huepft = (i) => 16 * Math.max(0, Math.sin(t * 5.6 + i * Math.PI)) ** 2;
  return (
    <>
      <g transform={`translate(262 ${-392 - hoch - huepft(0)}) rotate(28) scale(0.8)`}>
        <KrebsNur />
      </g>
      <g transform={`translate(338 ${-250 - hoch - huepft(1)}) rotate(46) scale(0.62)`}>
        <KrebsNur haut="#E9782c" />
      </g>
    </>
  );
};
const KrebsNur = (p) => (
  <foreignObject x={-90} y={-120} width={180} height={140} style={{ overflow: 'visible' }}>
    <div style={{ position: 'absolute', left: 90, top: 120 }}>
      <Krebs {...p} />
    </div>
  </foreignObject>
);
/** Fontäne aus dem Blasloch, Fußpunkt 0/0 */
export const Fontaene = (ort) => (
  <Bewegt regie="fontaene" um={[ort.x, ort.y]}>
    <Teil {...ort}>
      <path
        d="M-16 0Q-22 -120 -60 -190Q-130 -290 -230 -270Q-300 -250 -330 -150Q-380 -300 -260 -350Q-150 -380 -60 -300Q-80 -420 20 -430Q110 -420 90 -300Q180 -390 290 -340Q390 -290 360 -140Q320 -240 240 -264Q130 -280 70 -180Q26 -110 20 0Z"
        fill="#8fbcc0"
        {...strich}
      />
      <path
        d="M4 0Q2 -160 -10 -240Q-20 -330 20 -390Q50 -320 36 -230Q22 -120 20 0Z"
        fill="#d6e8e2"
      />
      <path
        d="M-250 -300Q-180 -320 -110 -270M280 -300Q210 -320 140 -270"
        {...zug}
        stroke="#d6e8e2"
        strokeWidth={14}
      />
      {[
        [-350, -90],
        [-300, -60],
        [-250, -120],
        [380, -80],
        [310, -50],
        [260, -130],
        [-160, -430],
        [150, -440],
        [-60, -480],
        [200, -200],
        [-190, -190],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={`translate(${x} ${y})`}
          d="M0 -22Q16 2 10 14Q0 24 -10 14Q-16 2 0 -22Z"
          fill="#8fbcc0"
          {...kante}
        />
      ))}
    </Teil>
  </Bewegt>
);
/** Flacher Anhänger, 1000 breit; Ladefläche bei y -70 */
export const Anhaenger = (ort) => (
  <Teil {...ort}>
    <path d="M-520 4Q0 -16 540 4Q300 24 0 24Q-300 24 -520 4Z" fill="#12180f" />
    <path d="M-640 -44L-500 -58L-500 -44L-640 -30Z" fill="#4a5356" {...strich} />
    <path d="M-510 -78L510 -84L514 -50L-508 -44Z" fill="#7d5732" {...strich} />
    <path d="M-508 -58L514 -64L514 -50L-508 -44Z" fill="#4f341f" />
    {[-330, -220, 230, 340].map((x) => (
      <g key={x} transform={`translate(${x} -36)`}>
        <circle r={40} fill="#1d2224" {...strich} />
        <circle r={19} fill="#a5301b" {...kante} />
      </g>
    ))}
  </Teil>
);

/* ---------- Grimmgurke: nur noch auf Video ---------- */

const kutte = (liste) => (svg) =>
  svg
    .replace(/#[0-9a-f]{6}/gi, (f) => liste[f.toUpperCase()] ?? f)
    .replace(/(<g[^>]*data-druck[^>]*)>/g, '$1 display="none">');
const VERWASCHEN = kutte({ '#EFEBE0': '#4a4f4c', '#C9C2AE': '#363b38' });
const Mottenloch = ({ x, y, r = 5 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${r / 6})`}
    d="M-6 -2Q-7 -8 0 -7Q7 -8 6 0Q8 6 1 6Q-6 8 -6 -2Z"
    fill="#8a8672"
    stroke={L}
    strokeWidth={2.4}
  />
);
/** Das Bild im Fernseher, 400 × 290: steht, singt, liegt, rauscht oder aus */
export const Videobild = ({ art: ruhe = 'steht' }) => {
  const { film, t } = useLage();
  const { art = ruhe, sinkt = 1 } = useRegie('video');
  const flimmer = film ? Math.floor(t * 15) * 37 : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: -200,
        top: -145,
        width: 400,
        height: 290,
        overflow: 'hidden',
        background: art === 'rauscht' ? '#8d9698' : '#3f4a48',
      }}
    >
      {art === 'rauscht' ? (
        <Teil>
          {Array.from({ length: 260 }, (_, i) => {
            const [x, y] = [(i * 137.5 + flimmer) % 400, (i * 61.8 * 1.7 + flimmer * 2.3) % 290];
            return (
              <path
                key={i}
                d={`M${x} ${y}h${10 + ((i * 7) % 22)}v6h${-(10 + ((i * 7) % 22))}Z`}
                fill={i % 3 ? '#22292b' : '#dfe3da'}
              />
            );
          })}
        </Teil>
      ) : art === 'aus' ? (
        <Teil>
          <path d="M0 0H400V290H0Z" fill="#1b2422" />
          <path d="M30 40L110 26L70 130L30 150Z" fill="#2f3d3a" />
        </Teil>
      ) : (
        <div style={{ filter: 'saturate(0.25) contrast(1.1)' }}>
          <Teil>
            <path d="M0 0H400V214H0Z" fill="#5d6a62" />
            <path d="M0 212H400V290H0Z" fill="#39413c" stroke={L} strokeWidth={3} />
            <path d="M40 0L44 212M130 0L128 212M300 0L304 212" stroke="#4a564f" strokeWidth={5} />
          </Teil>
          <div style={{ position: 'absolute', left: 0, top: 0 }}>
            <Element name="band-gurke" zeit="tag" x={200} y={44} mass={0.9} />
            <Teil x={318} y={250} mass={1.35}>
              <circle cy={-34} r={33} fill="#23292b" {...kante} />
              <circle cy={-34} r={24} fill="#b9b39a" {...duenn} />
              <path
                d="M-52 -66L-24 -74M52 -70L26 -76M-40 -70V0M42 -72V0"
                {...zug}
                strokeWidth={5}
              />
            </Teil>
            {art === 'liegt' ? (
              <Ort x={334 + 62 * sinkt} y={244 + 28 * sinkt} dreh={-84 * sinkt}>
                <Lebt
                  n="buerger-2"
                  x={0}
                  y={0}
                  basis={190}
                  licht={undefined}
                  pose={tut({}, { lid: 1, winkel: -0.4 })}
                  kleide={VERWASCHEN}
                  frei
                />
              </Ort>
            ) : (
              <Lebt
                n="buerger-2"
                x={334}
                y={244}
                basis={205}
                licht={undefined}
                pose={tut(
                  { oberarm_rechts: 14, unterarm_rechts: -60 },
                  { lid: 0.6, winkel: -0.7 },
                  -0.3,
                  8,
                )}
                kleide={VERWASCHEN}
              />
            )}
            <Lebt
              n="blondfigur"
              regie="videogitarre"
              x={78}
              y={272}
              basis={245}
              licht={undefined}
              pose={tut({}, { lid: 0.55, winkel: -0.8 }, 0.4, -6)}
              kleide={VERWASCHEN}
            />
            <Lebt
              n="lederfigur"
              wer="Sänger im Video"
              regie="videosaenger"
              x={196}
              y={284}
              basis={262}
              licht={undefined}
              pose={tut(
                { oberarm_rechts: 24, unterarm_rechts: 118, hand_form_rechts: 'faust' },
                art === 'singt'
                  ? { lid: 0.5, auf: 0.7, winkel: -0.5 }
                  : { lid: 0.55, winkel: -0.9 },
                0,
                4,
              )}
              haelt={{
                hand: 'hand_rechts',
                inhalt: <Element name="mikro" x={0} y={16} mass={0.5} />,
              }}
              kleide={VERWASCHEN}
            />
            <Teil>
              <Mottenloch x={66} y={152} r={5} />
              <Mottenloch x={92} y={170} r={6} />
              <Mottenloch x={86} y={214} r={4} />
              <Mottenloch x={68} y={238} r={4} />
              <Mottenloch x={176} y={140} r={5} />
              <Mottenloch x={222} y={150} r={6} />
              <Mottenloch x={186} y={206} r={5} />
              <Mottenloch x={207} y={236} r={4} />
            </Teil>
          </div>
        </div>
      )}
      <Teil>
        <path
          d={Array.from({ length: 24 }, (_, i) => `M0 ${i * 12 + 6}H400`).join('')}
          stroke={L}
          strokeWidth={1.3}
        />
        <text
          x={16}
          y={276}
          fontFamily="Alata"
          fontSize={22}
          fill="#f2ead2"
          stroke={L}
          strokeWidth={5}
          paintOrder="stroke"
        >
          1994
        </text>
      </Teil>
    </div>
  );
};
/** Röhrenfernseher auf Rollwagen, Standpunkt unten. ohneWagen: Standpunkt ist der Boden des Geräts */
export const Fernseher = ({ art, ohneWagen, ...lage }) => {
  const r = useRegie('fernseher');
  if (r.fort) return null;
  return (
    <Ort {...mitWeg(lage, r)}>
      {!ohneWagen && (
        <Teil>
          <path d="M-230 4Q0 -12 240 4Q0 22 -230 4Z" fill="#12180f" />
          <path
            d="M-196 -168L-190 -20M196 -170L190 -20M-194 -70L194 -74"
            {...zug}
            strokeWidth={16}
          />
          <path
            d="M-196 -168L-190 -20M196 -170L190 -20M-194 -70L194 -74"
            {...zug}
            strokeWidth={8}
            stroke="#8d9698"
          />
          <path d="M-226 -188L226 -192L228 -166L-224 -162Z" fill="#7d5732" {...strich} />
          {[-190, 190].map((a) => (
            <circle key={a} cx={a} cy={-14} r={16} fill="#23292b" {...kante} />
          ))}
        </Teil>
      )}
      <Ort x={0} y={ohneWagen ? 0 : -186}>
        <Teil>
          <path d="M-60 -384L-130 -510M30 -384L110 -520" {...zug} strokeWidth={9} />
          <path
            d="M-60 -384L-130 -510M30 -384L110 -520"
            {...zug}
            strokeWidth={4}
            stroke="#c9cfca"
          />
          <path d="M-262 -378Q0 -396 262 -380L268 -6Q0 8 -266 -2Z" fill="#6b4424" {...strich} />
          <path d="M-264 -40Q0 -28 267 -42L268 -6Q0 8 -266 -2Z" fill="#45290f" />
          <path
            d="M-232 -352Q-20 -368 190 -354L194 -42Q-20 -30 -234 -40Z"
            fill="#23292b"
            {...strich}
          />
          {[-310, -254, -198].map((a) => (
            <circle key={a} cx={228} cy={a} r={15} fill="#c9a24a" {...kante} />
          ))}
          <path d="M212 -140H246M212 -122H246M212 -104H246" {...zug} strokeWidth={5} />
        </Teil>
        <Ort x={-20} y={-198}>
          <Videobild art={art} />
          <Teil>
            <path d="M-200 -145H200V145H-200Z" fill="none" stroke="#23292b" strokeWidth={20} />
            <path
              d="M-190 -132Q0 -144 190 -132Q198 0 190 134Q0 144 -190 134Q-198 0 -190 -132Z"
              fill="none"
              {...strich}
            />
          </Teil>
        </Ort>
      </Ort>
    </Ort>
  );
};

/* ---------- Arsch zu buchen: vom Frühstück weg ---------- */

const UNTERHOSE = '#e6dcc0';
/** Hosen werden lange Unterhosen, Stiefel Wollsocken; Oberteile bleiben */
const schlafanzug = kutte({
  '#2A2A31': UNTERHOSE,
  '#1D1D22': '#b9ad8a',
  '#30374C': UNTERHOSE,
  '#232837': '#b9ad8a',
});
export const HARDCORE = ['tollenfigur', 'lederfigur', 'blondfigur'];
const Schuessel = (
  <g transform="translate(0 6)">
    <path
      d="M-52 -34Q0 -50 52 -34Q44 16 0 18Q-44 16 -52 -34Z"
      fill="#E9B628"
      stroke={L}
      strokeWidth={6}
    />
    <path d="M-52 -34Q0 -50 52 -34Q0 -20 -52 -34Z" fill="#f2ead2" stroke={L} strokeWidth={5} />
    <circle cx={-14} cy={-36} r={6} fill="#a5472f" />
    <circle cx={12} cy={-34} r={6} fill="#a5472f" />
  </g>
);
const Loeffel = (
  <g transform="rotate(10)">
    <path d="M0 40L2 -40" stroke={L} strokeWidth={15} strokeLinecap="round" />
    <path d="M0 40L2 -40" stroke="#c9cfca" strokeWidth={7} strokeLinecap="round" />
    <path
      d="M2 -84Q24 -76 18 -50Q4 -34 -12 -50Q-20 -76 2 -84Z"
      fill="#c9cfca"
      stroke={L}
      strokeWidth={6}
    />
  </g>
);
/** Ein Bein im Sitzen: Knie zum Betrachter, Schienbein hängt herab */
const Knie = ({ x, s }) => (
  <g transform={`translate(${x} -88) scale(${s * 0.8} 0.78)`}>
    <path d="M-26 8Q-28 -30 2 -32Q30 -28 27 8L24 92L-20 92Z" fill={UNTERHOSE} {...kante} />
    <path d="M6 -14Q22 -10 27 8L24 92L6 92Q14 40 6 -14Z" fill="#b9ad8a" />
    <path
      d="M-16 -8Q0 -2 12 -10M-14 30L8 26M-12 58L10 55"
      {...zug}
      stroke="#8e8465"
      strokeWidth={3}
    />
    <path
      d="M-20 86L24 86L26 104Q50 108 52 124L-22 124Q-26 104 -20 86Z"
      fill="#a5301b"
      {...kante}
    />
    <path d="M-20 98L25 98" {...zug} stroke="#e6dcc0" strokeWidth={6} />
  </g>
);
/** Schneidet die Beine der Sitzenden ab, die Knie sind eigens gezeichnet */
const Sitzt = ({ an, children }) => (
  <div
    style={
      an
        ? {
            position: 'absolute',
            left: -400,
            top: -700,
            width: 800,
            height: 630,
            overflow: 'hidden',
          }
        : undefined
    }
  >
    <div style={an ? { position: 'absolute', left: 400, top: 700 } : undefined}>{children}</div>
  </div>
);
/** art: isst, schaut, steht (dann schreit der Sänger) */
export const Sofaband = ({
  art: ruhe = 'isst',
  tapete = true,
  licht,
  wer,
  x = 0,
  y = 0,
  mass = 1,
  dreh = 0,
}) => {
  const { film, t, spur } = useLage();
  const r = useRegie('sofa');
  const art = r.art ?? ruhe;
  const singt = film && spur('Sänger').length > 0;
  /** Der Löffel wandert zum Mund und zurück */
  const loeffelt = (i) => (film && art === 'isst' ? 22 * Math.sin(t * 3 + i * 2.1) : 0);
  const sitz = [-138, 0, 138];
  const steht = art === 'steht';
  const miene = {
    isst: { lid: 0.35, winkel: -0.2, auf: 0.15 },
    schaut: { braue: 0.6, lid: -0.1, winkel: -0.3 },
  }[art] ?? { lid: 0.1, winkel: -0.5 };
  return (
    <Ort {...mitWeg({ x, y, mass, dreh }, r)}>
      {tapete && (
        <Teil>
          <path
            d="M-210 -170L-214 -410L-150 -388L-104 -424L-60 -384L-8 -414L40 -376L86 -408L132 -380L170 -400L176 -170Z"
            fill="#c9a24a"
            {...strich}
          />
          {[-180, -110, -40, 30, 100, 150].map((a, i) => (
            <path
              key={a}
              d={`M${a} -190L${a - 2} ${-352 - (i % 2) * 14}`}
              stroke="#a5472f"
              strokeWidth={9}
            />
          ))}
          <path d="M70 -330L132 -336L136 -262L74 -258Z" fill="#e6dcc0" {...kante} />
          <path d="M80 -272L98 -304L110 -286L118 -296L130 -270Z" fill="#1f6f63" {...duenn} />
        </Teil>
      )}
      <Sofa x={0} y={0} />
      <Sitzt an={!steht}>
        {HARDCORE.map((n, i) => (
          <Lebt
            key={`${n}${steht}`}
            wer={i === (wer ?? 0) && singt ? 'Sänger' : undefined}
            regie={`sofa${i}`}
            n={n}
            x={sitz[i]}
            y={steht ? 22 : 66}
            basis={steht ? 390 : 400}
            licht={licht}
            kleide={schlafanzug}
            frei={!steht}
            pose={
              steht
                ? tut(
                    i === 0
                      ? {
                          oberarm: 0,
                          oberarm_links: 130,
                          unterarm_links: 20,
                          oberarm_rechts: 62,
                          unterarm_rechts: 80,
                          hand_form: 'faust',
                        }
                      : {
                          oberarm_links: 40 + i * 20,
                          unterarm_links: 90,
                          oberarm_rechts: 60,
                          unterarm_rechts: 84,
                          hand_form: 'faust',
                        },
                    { zorn: 0.9, braue: -0.4, auf: 1, zaehne: 1, winkel: -0.6 },
                    0,
                    [-8, 6, 9][i],
                  )
                : tut(
                    {
                      oberarm_links: 10,
                      unterarm_links: -78,
                      hand_form: 'faust',
                      oberarm_rechts: 22,
                      unterarm_rechts: (i === 1 ? 120 : 96) + loeffelt(i),
                    },
                    { ...miene, ...(wer === i ? { auf: 0.6, zaehne: 0.6 } : {}) },
                    [0.5, 0.1, -0.5][i],
                    [4, -3, -6][i],
                  )
            }
            haelt={
              steht
                ? { hand: 'hand_rechts', inhalt: <Teil mass={0.34}>{Loeffel}</Teil> }
                : [
                    { hand: 'hand_links', inhalt: <Teil mass={0.4}>{Schuessel}</Teil> },
                    { hand: 'hand_rechts', inhalt: <Teil mass={0.34}>{Loeffel}</Teil> },
                  ]
            }
          />
        ))}
      </Sitzt>
      {!steht && (
        <Teil>
          <path
            d="M-214 -84C-100 -92 100 -94 216 -86L220 -12L-218 -8Z"
            fill="#7d3446"
            {...strich}
          />
          <path d="M0 -88L2 -14" {...zug} strokeWidth={4} />
          <path d="M-218 -42L220 -46L220 -12L-218 -8Z" fill="#541f2d" />
          {sitz.map((a) => (
            <g key={a}>
              <Knie x={a - 24} s={-1} />
              <Knie x={a + 24} s={1} />
            </g>
          ))}
        </Teil>
      )}
    </Ort>
  );
};
/** Palettengabel, trägt bei y 0; Mast links */
export const Gabel = (ort) => (
  <Teil {...ort}>
    <path d="M-330 -330L-296 -330L-296 40L-330 40Z" fill="#a5301b" {...strich} />
    <path d="M-308 -330L-296 -330L-296 40L-308 40Z" fill="#641f16" />
    <path d="M-420 -170L-320 -180M-420 -60L-320 -30" {...zug} strokeWidth={24} />
    <path d="M-420 -170L-320 -180M-420 -60L-320 -30" {...zug} strokeWidth={14} stroke="#a5301b" />
    <path d="M-300 6L250 10L262 22L-300 32Z" fill="#59676a" {...strich} />
  </Teil>
);

/* ---------- Update verfügbar: Brett, Winzling, Roboter ---------- */

const HAUT = { haut: '#c98f62', tief: '#8f5f3c' };
const Hand = ({ x, y, dreh = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${s} 1)`}>
    <path d="M-40 -34Q-10 -52 36 -36L44 6L-44 8Z" fill={HAUT.tief} {...kante} />
    {[-33, -11, 11, 33].map((a, i) => (
      <path
        key={a}
        d={`M${a - 11} -18Q${a} -30 ${a + 11} -18L${a + 10} ${34 + [2, 12, 10, 0][i]}Q${a} ${48 + [2, 12, 10, 0][i]} ${a - 10} ${34 + [2, 12, 10, 0][i]}Z`}
        fill={HAUT.haut}
        {...kante}
      />
    ))}
    {[-33, -11, 11, 33].map((a, i) => (
      <path
        key={a}
        d={`M${a - 5} ${30 + [2, 12, 10, 0][i]}Q${a} ${24 + [2, 12, 10, 0][i]} ${a + 5} ${30 + [2, 12, 10, 0][i]}`}
        {...zug}
        strokeWidth={2}
      />
    ))}
  </g>
);
/** Gitarre mit vierzig Saiten, 1100 breit, 400 hoch; nur Hände und Füße des Gitarristen. streicht 0 bis 1 */
export const Brett = ({ streicht: ruhe = 0.1, fuesse = true, haende = true, ...lage }) => {
  const r = useRegie('brett');
  if (r.fort) return null;
  const streicht = r.streicht ?? ruhe;
  const ort = mitWeg(lage, r);
  return (
    <Teil {...ort}>
      {fuesse && (
        <>
          <path d="M-330 6Q0 -14 340 6Q0 24 -330 6Z" fill="#12180f" />
          {[-110, 60].map((a) => (
            <g key={a} transform={`translate(${a} 0)`}>
              <path
                d="M-26 -110L30 -110L30 -44Q70 -34 76 -6L76 2L-30 2Z"
                fill="#8c1f30"
                {...strich}
              />
              <path d="M-30 -14L76 -14L76 2L-30 2Z" fill="#e6dcc0" {...kante} />
              <path d="M8 -84L32 -80M8 -64L34 -58" {...zug} stroke="#e6dcc0" strokeWidth={5} />
            </g>
          ))}
        </>
      )}
      {haende && (
        <>
          <path
            d="M-190 -478Q-150 -520 -100 -478L-104 -440L-186 -440Z"
            fill={HAUT.tief}
            {...strich}
          />
        </>
      )}
      <path d="M40 -430L500 -436L500 -106L40 -110Z" fill="#6b4424" {...strich} />
      <path d="M40 -140L500 -138L500 -106L40 -110Z" fill="#45290f" />
      {[100, 160, 220, 280, 335, 385, 430, 470].map((a) => (
        <path key={a} d={`M${a} -432L${a} -110`} stroke="#c9cfca" strokeWidth={4} />
      ))}
      {[190, 308, 408].map((a) => (
        <path key={a} d={`M${a - 7} -280L${a} -296L${a + 8} -278L${a} -262Z`} fill="#E9B628" />
      ))}
      <path
        d="M500 -470L640 -452L664 -380L640 -300L664 -200L636 -92L500 -70Z"
        fill="#23292b"
        {...strich}
      />
      {Array.from({ length: 20 }, (_, i) => (
        <g key={i}>
          <circle
            cx={522 + (i % 5) * 26}
            cy={-452 + Math.floor(i / 5) * 26 + (i % 5) * 4}
            r={6.4}
            fill="#E9B628"
            stroke={L}
            strokeWidth={2.2}
          />
          <circle
            cx={522 + (i % 5) * 26}
            cy={-98 - Math.floor(i / 5) * 26 - (i % 5) * 3}
            r={6.4}
            fill="#E9B628"
            stroke={L}
            strokeWidth={2.2}
          />
        </g>
      ))}
      <path
        d="M60 -462Q-30 -420 -90 -470Q-260 -540 -420 -470Q-370 -380 -400 -274Q-380 -160 -440 -80Q-260 -10 -110 -70Q-40 -110 60 -76Z"
        fill="#8300E9"
        {...strich}
      />
      <path
        d="M-440 -80Q-260 -10 -110 -70Q-40 -110 60 -76L60 -116Q-40 -150 -120 -110Q-260 -54 -424 -112Z"
        fill="#4c0a86"
      />
      <path d="M-280 -444L-236 -446L-234 -96L-280 -94Z" fill="#23292b" {...kante} />
      <path d="M-120 -440L-76 -441L-75 -100L-119 -99Z" fill="#c9cfca" {...kante} />
      <path
        d={Array.from(
          { length: 40 },
          (_, i) => `M-258 ${-436 + i * 8.35}L${540 + (i % 5) * 20} ${-428 + i * 7.95}`,
        ).join('')}
        stroke="#efe6cc"
        strokeWidth={1.9}
        fill="none"
      />
      {haende && (
        <>
          <Hand x={330} y={-436} />
          <g transform={`translate(-160 ${-430 + 330 * streicht})`}>
            <Hand x={0} y={0} dreh={streicht ? -10 : 0} />
            <path d="M-6 44L22 44L8 72Z" fill="#E42441" {...kante} />
          </g>
        </>
      )}
    </Teil>
  );
};
export const TelefonBild = ({ bild = '♪', aus }) => (
  <g>
    <path d="M-62 -122Q0 -128 62 -122L66 120Q0 128 -64 122Z" fill="#1d2224" {...strich} />
    <path d="M-50 -100L51 -102L54 96L-51 98Z" fill={aus ? '#2b3436' : '#0f4a46'} {...duenn} />
    {!aus && (
      <text y={26} textAnchor="middle" fontFamily="Alata" fontSize={84} fill="#E9B628">
        {bild}
      </text>
    )}
    {aus && (
      <>
        <path d="M-30 -22H22V22H-30ZM22 -9H32V9H22Z" fill="none" stroke="#8d9698" strokeWidth={5} />
        <path d="M-25 -17H-17V17H-25Z" fill="#E42441" />
      </>
    )}
    <circle cy={109} r={5} fill="#59676a" />
  </g>
);
/** Schwebender Roboter, Mitte 0/0, etwa 220 hoch */
export const Roboter = ({ mund: ruhe = 0.6, blick = 0, aus, ...lage }) => {
  const { film, t, laut } = useLage();
  const r = useRegie('roboter');
  if (r.fort) return null;
  const ort = mitWeg(lage, r);
  if (film) ort.y += 9 * Math.sin(t * 2.3) * (lage.mass ?? 1);
  const mund = film ? Math.round(laut('Roboter') * 4) / 4 : ruhe;
  const feuer = film ? 1 + 0.16 * Math.sin(t * 31) : 1;
  return (
    <Teil {...ort}>
      <path
        transform={`translate(0 ${92 - 92 * feuer}) scale(1 ${feuer})`}
        d="M-38 92L-52 130L-30 118L-14 142L0 118L16 142L30 118L52 130L38 92Z"
        fill="#d9701c"
        {...kante}
      />
      <path d="M-20 96L-22 118L0 106L22 118L20 96Z" fill="#E9B628" />
      <path d="M0 -106L0 -134" {...zug} strokeWidth={7} />
      <circle cy={-142} r={11} fill="#E42441" {...kante} />
      <path d="M-70 26Q-116 20 -118 62M70 26Q116 20 118 62" {...zug} strokeWidth={17} />
      <path
        d="M-70 26Q-116 20 -118 62M70 26Q116 20 118 62"
        {...zug}
        strokeWidth={9}
        stroke="#8d9698"
      />
      {[-118, 118].map((a) => (
        <path
          key={a}
          d={`M${a - 18} 86Q${a - 22} 60 ${a} 58Q${a + 22} 60 ${a + 18} 86L${a + 7} 80L${a} 90L${a - 7} 80Z`}
          fill="#c9cfca"
          {...kante}
        />
      ))}
      <path d="M-56 -2Q-72 60 -40 96Q0 108 40 96Q72 60 56 -2Z" fill="#aeb9b4" {...strich} />
      <path d="M20 -2L56 -2Q72 60 40 96Q22 102 8 102Q36 60 20 -2Z" fill="#7a8784" />
      <path d="M-30 34L26 32L28 66L-29 68Z" fill="#23292b" {...kante} />
      <path d="M-20 58V48M-8 58V40M4 58V46M16 57V38" stroke="#8fc044" strokeWidth={6} />
      <path
        d="M-84 -78Q-80 -108 0 -110Q80 -108 84 -78L82 -14Q76 8 0 10Q-76 8 -82 -14Z"
        fill="#c9d2cc"
        {...strich}
      />
      <path
        d="M50 -102Q82 -96 84 -78L82 -14Q76 8 0 10Q56 -4 60 -40Q62 -80 50 -102Z"
        fill="#8f9c98"
      />
      <path d="M-66 -84Q0 -94 64 -84L62 -20Q0 -8 -64 -20Z" fill="#12302c" {...kante} />
      {aus ? (
        <path d="M-40 -60H-16M16 -60H40" stroke="#8fc044" strokeWidth={8} />
      ) : (
        <path
          d={`M${-40 + blick * 8} -72H${-20 + blick * 8}V-52H${-40 + blick * 8}ZM${20 + blick * 8} -72H${40 + blick * 8}V-52H${20 + blick * 8}Z`}
          fill="#8fc044"
        />
      )}
      <path d={`M-26 -36H26V${-34 + 16 * mund}H-26Z`} fill="#8fc044" />
    </Teil>
  );
};
