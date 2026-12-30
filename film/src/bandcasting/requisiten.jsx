import { random } from 'remotion';
import { Muff } from '../Muff.jsx';
import { Socke } from '../klo-vier/requisiten.jsx';
import { Teil } from '../musikwettbewerb/requisiten.jsx';
import { L, duenn, strich } from '../weltstadt/strich.js';
import { useLage } from '../weltstadt/lage.jsx';
import { useMuff } from './gemeinsam.jsx';
import { mitWeg, useRegie } from './leben.jsx';

/* Kleinkram der Geschichte „Bandcasting“ */

const kante = { ...strich, strokeWidth: 3.4 };
const zug = { fill: 'none', ...strich };

/** Wirres Knäuel Paketwolle, Mitte unten */
const Paketwolle = ({ b, h, name }) => {
  const z = (n) => random(`wolle-${name}-${n}`);
  const locken = Array.from({ length: 34 }, (_, i) => {
    const w = Math.PI * z(`w${i}`);
    const r = Math.sqrt(z(`r${i}`));
    const [x, y] = [Math.cos(w) * b * 0.5 * r, -Math.sin(w) * h * r];
    const g = b * (0.08 + 0.07 * z(`g${i}`));
    const s = z(`s${i}`) < 0.5 ? -1 : 1;
    return `M${x - g * s} ${y + g * 0.4}q${g * s} ${-g * 2} ${g * 2 * s} ${-g * 0.4}q${g * 0.2 * s} ${g * 1.4} ${-g * s} ${g}q${-g * 0.9 * s} ${-g * 0.5} ${g * 0.3 * s} ${-g * 1.2}`;
  });
  return (
    <g>
      <path
        d={`M${-b * 0.5} ${h * 0.12}Q${-b * 0.56} ${-h * 0.7} ${-b * 0.1} ${-h}Q${b * 0.5} ${-h * 0.9} ${b * 0.5} ${h * 0.1}Q${b * 0.2} ${-h * 0.14} 0 ${-h * 0.06}Q${-b * 0.24} ${-h * 0.16} ${-b * 0.5} ${h * 0.12}Z`}
        fill="#a5803c"
        {...strich}
      />
      {locken.map((d, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke={L} strokeWidth={9} />
          <path d={d} stroke={['#d9b45c', '#c39a45', '#ecd08a'][i % 3]} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};
/* Augen und Mund je Ansicht in Einheiten des Muffs */
const AUGEN = {
  muff: {
    vorn: [
      [16, -134],
      [69, -134],
    ],
    halb_rechts: [
      [76, -137],
      [119, -137],
    ],
    halb_links: [
      [-98, -138],
      [-48, -138],
    ],
  },
  'breider-muff': {
    vorn: [
      [-46, -196],
      [39, -196],
    ],
    halb_rechts: [
      [58, -196],
      [134, -196],
    ],
    halb_links: [
      [-155, -196],
      [-78, -196],
    ],
  },
};
const Brille = ({ augen: [[ax, ay], [bx, by]], r }) => (
  <g>
    <path
      d={`M${ax - r * 1.5} ${ay - r * 0.7}L${ax} ${ay - r * 0.5}L${bx} ${by - r * 0.5}L${bx + r * 1.5} ${by - r * 0.7}`}
      {...zug}
      strokeWidth={r * 0.36}
    />
    {[
      [ax, ay],
      [bx, by],
    ].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${r / 30})`}>
        <path
          d="M-31 -20Q0 -28 31 -20Q34 18 4 24Q-28 26 -31 -20Z"
          fill="#101417"
          {...strich}
          strokeWidth={4}
        />
        <path d="M-20 -12L-6 -15L-16 8L-22 4Z" fill="#59636b" />
      </g>
    ))}
  </g>
);
/** Muff mit Sonnenbrille und Perücke aus Paketwolle; der breide mit der Tennissocke als Krawatte. bild etwa meckert_vorn */
export const Verkleidet = ({
  figur = 'muff',
  bild: ruhe = 'meckert_vorn',
  x: x0,
  y: y0,
  mass: m0 = 0.6,
  dreh: d0 = 0,
  perruecke = true,
  brille = true,
}) => {
  const { x, y, mass, dreh, bild, quetsch, fort } = useMuff(figur, ruhe, {
    x: x0,
    y: y0,
    mass: m0,
    dreh: d0,
  });
  const blick = ruhe.replace(/^.*?_(vorn|halb_rechts|halb_links)$/, '$1');
  const augen = AUGEN[figur][blick];
  const breit = figur === 'breider-muff';
  if (fort) return null;
  const mitte = blick === 'vorn' ? 0 : blick === 'halb_rechts' ? 1 : -1;
  return (
    <>
      <Muff {...{ figur, bild, x, y, mass, dreh, quetsch }} />
      <Teil {...{ x, y, mass, dreh }}>
        {perruecke && (
          <g
            transform={
              breit ? `translate(${mitte * 30} -262)` : `translate(${mitte * 22 + 8} -196)`
            }
          >
            <Paketwolle b={breit ? 470 : 270} h={breit ? 120 : 92} name={figur} />
            {breit && (
              <g transform="translate(176 74) rotate(20)">
                <Paketwolle b={130} h={110} name="seite" />
              </g>
            )}
          </g>
        )}
        {brille && <Brille augen={augen} r={breit ? 44 : 29} />}
      </Teil>
      {breit && perruecke && (
        <Socke
          lage={0}
          x={x + (mitte * 98 - 4) * mass}
          y={y - 14 * mass}
          mass={mass * 0.95}
          dreh={dreh}
        />
      )}
    </>
  );
};
/** Fluse mit Sonnenbrille, hängt in der Luft */
export const Fluse = (lage) => {
  const r = useRegie('fluse');
  return r.fort ? null : (
    <Teil {...mitWeg(lage, r)}>
      <path
        d="M-30 6Q-42 -24 -10 -30Q24 -38 34 -8Q38 24 8 28Q-22 32 -30 6Z"
        fill="#a0a29a"
        {...kante}
      />
      <path
        d="M-28 -12Q-50 -30 -48 -52M22 -24Q34 -50 58 -46M28 16Q52 24 56 46M-20 24Q-40 40 -60 32"
        {...zug}
        strokeWidth={5}
      />
      <Brille
        augen={[
          [-10, -4],
          [16, -4],
        ]}
        r={13}
      />
    </Teil>
  );
};

/** Klobürste, Nullpunkt in der Mitte der Borsten, Griff nach oben */
export const KlobuersteBild = () => (
  <g>
    <path d="M0 -20L2 -170" stroke={L} strokeWidth={21} strokeLinecap="round" />
    <path d="M0 -20L2 -170" stroke="#e6dcc0" strokeWidth={12} strokeLinecap="round" />
    <path d="M-7 -176Q2 -198 11 -176L10 -156H-6Z" fill="#E42441" {...kante} />
    {[-34, -20, -6, 8, 22, 36].map((y) => (
      <path
        key={y}
        d={`M${-34 + Math.abs(y) * 0.2} ${y}L-12 ${y - 6}L0 ${y + 4}L12 ${y - 6}L${34 - Math.abs(y) * 0.2} ${y}L14 ${y + 10}H-14Z`}
        fill={y % 4 ? '#8fbcc0' : '#d6e8e2'}
        {...duenn}
      />
    ))}
  </g>
);
export const Klobuerste = (lage) => {
  const r = useRegie('buerste');
  return r.fort ? null : (
    <Teil {...mitWeg(lage, r)}>
      <KlobuersteBild />
    </Teil>
  );
};
/** Schaufel für die Hand, Nullpunkt am Stiel */
export const Schaufel = (
  <g>
    <path d="M0 -190L0 210" stroke={L} strokeWidth={24} strokeLinecap="round" />
    <path d="M0 -190L0 210" stroke="#8a6236" strokeWidth={13} strokeLinecap="round" />
    <path
      d="M-62 200Q0 176 62 200L56 300Q30 350 0 356Q-30 350 -56 300Z"
      fill="#8d9698"
      stroke={L}
      strokeWidth={8}
      strokeLinejoin="round"
    />
    <path d="M20 192L62 200L56 300Q30 350 10 355Q36 280 20 192Z" fill="#59676a" />
  </g>
);
export const Handy = (
  <g transform="translate(0 -14)">
    <path
      d="M-34 -64Q0 -70 34 -64L36 58Q0 66 -35 60Z"
      fill="#1d2224"
      stroke={L}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path d="M-25 -50L26 -51L27 42L-26 44Z" fill="#8fbcc0" />
    <path
      d="M-16 -34H14M-16 -16H18M-16 2H8"
      stroke="#0f4a46"
      strokeWidth={7}
      strokeLinecap="round"
    />
  </g>
);
export const Umschlag = (
  <g>
    <path
      d="M-70 -42L68 -46L72 44L-68 46Z"
      fill="#E9B628"
      stroke={L}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path d="M-68 -40L4 10L68 -44" fill="none" stroke={L} strokeWidth={6} />
  </g>
);
export const Kreide = (
  <path d="M-6 -30L8 -31L9 22L-5 23Z" fill="#f7f1df" stroke={L} strokeWidth={6} />
);
export const Hammer = (
  <g>
    <path d="M0 50L0 -80" stroke={L} strokeWidth={22} strokeLinecap="round" />
    <path d="M0 50L0 -80" stroke="#8a6236" strokeWidth={12} strokeLinecap="round" />
    <path
      d="M-46 -110L30 -114L48 -96L46 -72L-46 -74Z"
      fill="#8d9698"
      stroke={L}
      strokeWidth={8}
      strokeLinejoin="round"
    />
  </g>
);
/** Offener Laptop, Standpunkt unten. zahl der neuen E-Mails */
export const Laptop = ({ zahl: ruhe = '4.312', ...ort }) => {
  const { zahl = ruhe } = useRegie('laptop');
  return (
    <Teil {...ort}>
      <path d="M-190 -262Q0 -274 190 -264L196 -22L-192 -18Z" fill="#3b4447" {...strich} />
      <path d="M-172 -244L172 -247L176 -40L-174 -37Z" fill="#0f4a46" {...duenn} />
      <path d="M-158 -226L-30 -228L-28 -132L-157 -130Z" fill="#e6dcc0" {...kante} />
      <path d="M-157 -225L-92 -172L-31 -227" {...zug} />
      <circle cx={-26} cy={-222} r={30} fill="#E42441" {...kante} />
      <text x={-26} y={-211} textAnchor="middle" fontFamily="Alata" fontSize={32} fill="#f2ead2">
        !
      </text>
      <text x={82} y={-160} textAnchor="middle" fontFamily="Alata" fontSize={62} fill="#E9B628">
        {zahl}
      </text>
      <text x={82} y={-122} textAnchor="middle" fontFamily="Alata" fontSize={27} fill="#f2ead2">
        ungelesen
      </text>
      <text x={0} y={-66} textAnchor="middle" fontFamily="Alata" fontSize={33} fill="#f2ead2">
        Betreff: Wir sind anders
      </text>
      <path d="M-196 -22L198 -26L236 34L-234 40Z" fill="#8d9698" {...strich} />
      <path d="M-172 -8L176 -11L190 12L-186 16Z" fill="#3b4447" {...duenn} />
      <path d="M-234 40L236 34L236 46L-234 52Z" fill="#59676a" {...kante} />
    </Teil>
  );
};
/** Die Tafel des Lehrers, bis an den Rand beschrieben. Standpunkt unten in der Mitte, 720 breit, 620 hoch */
export const Systemtafel = (ort) => (
  <Teil {...ort}>
    <path d="M-250 -60L-290 6M250 -62L292 6" {...zug} strokeWidth={24} />
    <path d="M-250 -60L-290 6M250 -62L292 6" {...zug} strokeWidth={13} stroke="#8a6236" />
    <path d="M-370 -620L366 -628L374 -52L-364 -44Z" fill="#8a6236" {...strich} />
    <path d="M-348 -598L346 -606L352 -76L-342 -68Z" fill="#17382b" {...strich} />
    <g fontFamily="Alata" fill="#ece6d2">
      <text x={-326} y={-548} fontSize={40}>
        Bekanntheit = −1
      </text>
      <text x={30} y={-548} fontSize={40}>
        Unbekanntheit = +1
      </text>
      <text x={-326} y={-484} fontSize={40}>
        Bescheidenheit × 2
      </text>
      <text x={64} y={-484} fontSize={30} fill="#E9B628">
        (außer: stolz darauf)
      </text>
      <text x={-326} y={-408} fontSize={34}>
        fühlt sich benachteiligt
      </text>
      <text x={116} y={-408} fontSize={34}>
        → 1 Punkt
      </text>
      <text x={-326} y={-352} fontSize={34}>
        kein Punkt
      </text>
      <text x={-116} y={-352} fontSize={34}>
        → darf sich benachteiligt fühlen
      </text>
      <text x={-316} y={-238} fontSize={58}>
        √
      </text>
      <text x={-262} y={-244} fontSize={36}>
        Demut − Applaus²
      </text>
      <text x={-206} y={-190} fontSize={36}>
        Gefühl + ½
      </text>
      <text x={80} y={-216} fontSize={46}>
        = Bauchgefühl
      </text>
      <text x={-326} y={-108} fontSize={30} fill="#E9B628">
        Rest: siehe Rückseite
      </text>
      <text x={96} y={-108} fontSize={30}>
        Rest vom Rest: offen
      </text>
    </g>
    <path
      d="M-326 -466Q-150 -476 24 -466M-270 -226H40M-272 -276H44M156 -418Q230 -446 316 -416Q330 -392 230 -390Q140 -392 156 -418"
      {...zug}
      stroke="#ece6d2"
      strokeWidth={4}
    />
    <path
      d="M-180 -396Q-240 -386 -250 -376M330 -340Q346 -270 300 -254L314 -270M300 -254L320 -246"
      {...zug}
      stroke="#E42441"
      strokeWidth={5}
    />
    <path d="M190 -62L246 -63L246 -52L190 -51Z" fill="#ece6d2" {...duenn} />
  </Teil>
);
/** Dreckige Trommel und Gitarre der Muffs, mit Fusseln verstopft (voll) */
export const Fusselpfropf = (ort) => (
  <Teil {...ort}>
    <path
      d="M-40 8Q-52 -22 -22 -30Q4 -46 26 -28Q54 -20 44 10Q36 34 0 32Q-34 32 -40 8Z"
      fill="#8f8a4e"
      {...kante}
    />
    <path
      d="M-30 -20Q-50 -40 -64 -36M24 -28Q34 -52 54 -50M42 8Q64 14 70 30M-32 22Q-52 34 -56 50M-16 4q14 -16 30 -4M-4 20q14 4 26 -8"
      {...zug}
      strokeWidth={5}
    />
  </Teil>
);
/** Fliege mit Bahn */
export const Fliege = (lage) => {
  const r = useRegie('fliege');
  return r.fort ? null : (
    <Teil {...mitWeg(lage, r)}>
      <path
        d="M-260 60Q-190 -30 -130 30Q-90 80 -60 30Q-40 -10 -18 0"
        fill="none"
        stroke="#8d9698"
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray="4 13"
      />
      <path
        d="M-2 -8Q-30 -44 -8 -48Q8 -40 6 -10M8 -8Q26 -46 42 -30Q44 -16 14 -4"
        fill="#c9d2cc"
        {...duenn}
      />
      <path
        d="M-20 0Q-14 -14 8 -12Q28 -10 28 0Q26 13 4 13Q-16 12 -20 0Z"
        fill="#23292b"
        {...duenn}
      />
      <circle cx={25} cy={-4} r={6} fill="#E42441" {...duenn} strokeWidth={2} />
      <path d="M-8 12l-4 9M4 13l0 10M14 12l5 9" {...zug} strokeWidth={2.6} />
    </Teil>
  );
};
/** Splitter der Kugel, nach außen verteilt */
export const Splitter = ({ zahl = 26, weit: ziel = 520, name = 's', ...ort }) => {
  const { flug = 1 } = useRegie('splitter');
  const weit = ziel * flug;
  return (
    <Teil {...ort}>
      {Array.from({ length: zahl }, (_, i) => {
        const z = (n) => random(`splitter-${name}-${i}-${n}`);
        const w = z('w') * 6.28;
        const r = weit * (0.45 + 0.55 * z('r'));
        const g = 16 + 34 * z('g');
        return (
          <path
            key={i}
            transform={`translate(${Math.cos(w) * r} ${Math.sin(w) * r * 0.7}) rotate(${z('d') * 360})`}
            d={`M0 ${-g}L${g * 0.7} ${g * 0.5}L${-g * 0.5} ${g * 0.8}Z`}
            fill={i % 2 ? '#a9d3c6' : '#e2f2ea'}
            {...kante}
          />
        );
      })}
    </Teil>
  );
};
/** Wasser und Post am Boden: Schwall mit Schaumkante */
export const Wasser = ({
  von = -40,
  bis = 1960,
  y: ruhe = 860,
  hoehe: welle = 80,
  unten = 1120,
}) => {
  const { film, t } = useLage();
  const r = useRegie('wasser');
  const y = ruhe + (r.y ?? 0);
  const hoehe = film ? welle * Math.cos(t * 3.2) : welle;
  const n = 12;
  const p = Array.from({ length: n + 1 }, (_, i) => [
    von + ((bis - von) * i) / n,
    y + (i % 2 ? -hoehe / 2 : hoehe / 2),
  ]);
  const kamm = p
    .slice(1)
    .map(([x, yy], i) => `Q${(p[i][0] + x) / 2} ${yy - hoehe * 0.4} ${x} ${yy}`)
    .join('');
  return (
    <Teil>
      <path d={`M${p[0]}${kamm}L${bis} ${unten}H${von}Z`} fill="#3f7f8a" {...strich} />
      <path
        d={`M${p[0]}${kamm}`}
        transform="translate(0 16)"
        {...zug}
        stroke="#d6e8e2"
        strokeWidth={13}
      />
      <path
        d={`M${p[0]}${kamm}`}
        transform="translate(0 70)"
        {...zug}
        stroke="#5f9ea6"
        strokeWidth={9}
      />
    </Teil>
  );
};

export const CDBild = (
  <g transform="translate(0 -66)">
    <circle r={44} fill="#b9c4c2" stroke={L} strokeWidth={5} />
    <path d="M0 0L-30 -31A43 43 0 0 1 4 -43ZM0 0L30 31A43 43 0 0 1 -4 43Z" fill="#e2e8e2" />
    <circle r={27} fill="#E42441" stroke={L} strokeWidth={3} />
    <circle r={8} fill="#2b3234" />
  </g>
);

/** Umschlag mit unlesbarem Metal-Logo: ein Dornenknäuel, Mitte im Nullpunkt */
export const Dornenumschlag = (ort) => {
  const z = (n) => random(`dornen-${n}`);
  const zweige = Array.from({ length: 13 }, (_, i) => {
    const x = -150 + i * 25;
    const [a, b, c] = ['a', 'b', 'c'].map((n) => z(`${n}${i}`) - 0.5);
    const punkte = [
      [x + a * 60, 62 + b * 40],
      [x + b * 130, 22 + c * 40],
      [x + c * 150, -20 + a * 40],
      [x + a * 90, -66 + c * 40],
    ];
    const [p, q, r, t] = punkte;
    const dornen = [p, q, r, t].map(([dx, dy], k) => {
      const w = z(`w${i}${k}`) * 360;
      return (
        <path key={k} transform={`translate(${dx} ${dy}) rotate(${w})`} d="M-7 0L0 -30L7 0Z" />
      );
    });
    return (
      <g key={i}>
        <path
          d={`M${p}Q${q} ${(q[0] + r[0]) / 2} ${(q[1] + r[1]) / 2}T${t}`}
          fill="none"
          stroke="#0b1113"
          strokeWidth={7 + a * 5}
          strokeLinecap="round"
        />
        <g fill="#0b1113">{dornen}</g>
      </g>
    );
  });
  return (
    <Teil {...ort}>
      <path d="M-262 -150L256 -156L264 150L-258 156Z" fill="#cfc4a4" {...strich} strokeWidth={7} />
      <path d="M-258 118L263 112L264 150L-258 156Z" fill="#a3936a" />
      <path d="M198 -138L240 -139L241 -88L199 -87Z" fill="#8300E9" {...duenn} />
      <g transform="translate(0 6)">{zweige}</g>
      <path
        d="M-196 20Q-90 -14 0 10T200 -8M-184 -30Q-60 24 40 -28T190 34"
        fill="none"
        stroke="#0b1113"
        strokeWidth={8}
        strokeLinecap="round"
      />
    </Teil>
  );
};
