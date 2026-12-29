import { Img, random, staticFile } from 'remotion';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Element } from '../Element.jsx';
import { Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Rau } from './requisiten.jsx';
import { L, duenn, strich, ton } from './strich.js';
import { Hauskrake, Hausschnecke, Luftcroissant, Riesentaube, Schnappblume } from './unsinn.jsx';

/* Orte der Geschichte „Weltstadt“: Großstadt, Landstraße bei Steiningen, das Innere von Bus und Kofferraum */

const z = (n) => random(`weltstadt-${n}`);
const Landschaft = ({ name, y = 0 }) => (
  <Ort y={y}>
    <Img
      src={staticFile(`umgebungen/${name}.svg`)}
      style={{ position: 'absolute', width: 1920, height: 1080 }}
    />
  </Ort>
);

/* ---------- Paris: schiefe Altbauten, von Hand gezeichnet ---------- */

const PUTZ = ['#8a7a66', '#6f6a72', '#97805a', '#5f6e6c', '#86655a', '#7b7a68'];
const DACH = '#2f3b44';
/** Hohes Fenster mit Läden, Sims und manchmal Gitter; unten Mitte bei x/y */
const Hochfenster = ({ x, y, b = 34, h = 74, putz, n }) => {
  const an = z(`fa${n}`) > 0.62;
  const laden = ['#3d5a55', '#4b3f5c', '#5c3f38'][Math.floor(z(`fl${n}`) * 3)];
  const auf = z(`fo${n}`) > 0.25;
  return (
    <g transform={`translate(${x} ${y}) rotate(${(z(`fr${n}`) - 0.5) * 3})`}>
      <path
        d={`M${-b / 2 - 5} 2V${-h}Q0 ${-h - 13} ${b / 2 + 5} ${-h}V2Z`}
        fill={ton(putz, '#fff3d6', 0.2)}
        {...duenn}
      />
      <path
        d={`M${-b / 2} 0V${-h + 3}Q0 ${-h - 6} ${b / 2} ${-h + 3}V0Z`}
        fill={an ? '#d99f43' : '#222b33'}
        {...duenn}
      />
      {an && (
        <path
          d={`M${-b / 2 + 3} -2V${-h + 8}Q${-b / 4} ${-h * 0.5} ${-b / 2 + 9} -2ZM${b / 2 - 3} -2V${-h + 8}Q${b / 4} ${-h * 0.5} ${b / 2 - 9} -2Z`}
          fill="#a86a35"
        />
      )}
      <path
        d={`M0 0V${-h}M${-b / 2} ${-h * 0.62}H${b / 2}M${-b / 2} ${-h * 0.3}H${b / 2}`}
        {...duenn}
        strokeWidth={2.5}
      />
      {!an && (
        <path
          d={`M${-b / 2 + 5} ${-h * 0.42}l7 -13`}
          stroke="#51636b"
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}
      {auf &&
        [-1, 1].map((s) => (
          <g key={s}>
            <path
              d={`M${s * (b / 2 + 3)} -1V${-h + 2}L${s * (b / 2 + 17)} ${-h - 1}V2Z`}
              fill={laden}
              {...duenn}
            />
            {[0.2, 0.36, 0.52, 0.68, 0.84].map((u) => (
              <path
                key={u}
                d={`M${s * (b / 2 + 6)} ${-h * u}L${s * (b / 2 + 14)} ${-h * u - 1}`}
                stroke={ton(laden, L, 0.45)}
                strokeWidth={3}
              />
            ))}
          </g>
        ))}
      {z(`fg${n}`) > 0.45 ? (
        <path
          d={`M${-b / 2 - 9} 3V-21Q0 -25 ${b / 2 + 9} -21V3M${-b / 2 - 9} -12Q0 -15 ${b / 2 + 9} -12M-15 2V-22M-8 2V-23M0 2V-23M8 2V-23M15 2V-22`}
          fill="none"
          {...duenn}
          strokeWidth={3}
        />
      ) : (
        z(`fb${n}`) > 0.6 && (
          <g>
            <path d="M-17 -10L17 -10L14 2L-14 2Z" fill="#8f4a2c" {...duenn} />
            <path
              d="M-18 -10Q-20 -22 -10 -19Q-6 -28 1 -20Q9 -28 12 -18Q21 -20 18 -10Z"
              fill="#4c6b3a"
              {...duenn}
            />
            <path
              d="M-11 -17h1M1 -19h1M11 -16h1"
              stroke="#E42441"
              strokeWidth={6}
              strokeLinecap="round"
            />
          </g>
        )
      )}
      <path
        d={`M${-b / 2 - 10} 3Q0 0 ${b / 2 + 10} 3L${b / 2 + 8} 9Q0 7 ${-b / 2 - 8} 9Z`}
        fill={ton(putz, '#fff3d6', 0.28)}
        {...duenn}
      />
    </g>
  );
};
/** Schornsteinblock mit Tonrohren */
const Schornstein = ({ x, y, n }) => (
  <g transform={`translate(${x} ${y}) rotate(${(z(`sr${n}`) - 0.5) * 7})`}>
    {[-17, -4, 10].map((r, i) => (
      <path
        key={r}
        d={`M${r - 1} -46L${r} ${-64 - 8 * z(`sh${n}${i}`)}L${r + 9} ${-65 - 6 * z(`sg${n}${i}`)}L${r + 10} -46Z`}
        fill="#9a5434"
        {...duenn}
      />
    ))}
    <path d="M-24 6L-23 -46Q0 -50 25 -46L24 6Z" fill="#6d4a3c" {...duenn} />
    <path d="M8 -47L25 -46L24 6L9 6Z" fill="#4a3129" />
    <path
      d="M-20 -32h12M-14 -18h14M-20 -4h10"
      stroke="#4a3129"
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path d="M-28 -46Q0 -52 29 -46L28 -38Q0 -43 -27 -38Z" fill="#7d5748" {...duenn} />
  </g>
);
const Altbau = ({ x, b, h, n }) => {
  const putz = PUTZ[n % PUTZ.length];
  const [schatten, licht] = [ton(putz, L, 0.3), ton(putz, '#fff3d6', 0.16)];
  const oben = 800 - h;
  const achsen = Math.max(2, Math.round(b / 74));
  const stock = Math.floor((h - 190) / 112) + 1;
  const spitz = 60 + 34 * z(`d${n}`);
  const neig = (z(`n${n}`) - 0.5) * 2.4;
  return (
    <g transform={`rotate(${neig} ${x + b / 2} 800)`}>
      <Schornstein x={x + 30 + 20 * z(`c${n}`)} y={oben - spitz + 14} n={`${n}a`} />
      {b > 170 && <Schornstein x={x + b - 40} y={oben - spitz + 18} n={`${n}b`} />}
      <path
        d={`M${x - 8} ${oben + 4}Q${x + 6} ${oben - spitz * 0.7} ${x + 24} ${oben - spitz}Q${x + b / 2} ${oben - spitz - 9 * z(`f${n}`)} ${x + b - 22} ${oben - spitz + 3}Q${x + b - 4} ${oben - spitz * 0.6} ${x + b + 8} ${oben + 4}Z`}
        fill={DACH}
        {...strich}
      />
      {Array.from({ length: Math.round(b / 15) }, (_, i) => (
        <path
          key={i}
          d={`M${x + 14 + i * 14.4} ${oben - 8 - 8 * z(`dl${n}${i}`)}l${2 - 4 * z(`dm${n}${i}`)} ${-spitz * (0.25 + 0.4 * z(`dn${n}${i}`))}`}
          stroke={i % 3 ? '#1d272e' : '#51636b'}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      ))}
      {Array.from({ length: achsen - 1 }, (_, i) => {
        const gx = x + (b * (i + 1)) / achsen;
        return (
          <g key={i}>
            <path
              d={`M${gx - 20} ${oben + 2}V${oben - 36}Q${gx} ${oben - 58} ${gx + 21} ${oben - 35}V${oben + 2}Z`}
              fill={licht}
              {...duenn}
            />
            <path
              d={`M${gx - 11} ${oben}V${oben - 31}Q${gx} ${oben - 42} ${gx + 12} ${oben - 31}V${oben}Z`}
              fill={z(`g${n}${i}`) > 0.55 ? '#d99f43' : '#222b33'}
              {...duenn}
            />
            <path d={`M${gx} ${oben}V${oben - 36}`} {...duenn} />
          </g>
        );
      })}
      <path
        d={`M${x} 806Q${x - 4} ${800 - h / 2} ${x + 2} ${oben}H${x + b - 2}Q${x + b + 5} ${800 - h / 2} ${x + b} 806Z`}
        fill={putz}
        {...strich}
      />
      <path
        d={`M${x + b - 24} 804Q${x + b - 14} ${800 - h / 2} ${x + b - 22} ${oben + 6}H${x + b - 3}Q${x + b + 4} ${800 - h / 2} ${x + b - 1} 804Z`}
        fill={schatten}
      />
      {/* Putz: abgeplatzte Stellen und kurze Striche */}
      {Array.from({ length: Math.round((b * h) / 3600) }, (_, i) => {
        const [px, py] = [
          x + 10 + z(`px${n}${i}`) * (b - 50),
          oben + 24 + z(`py${n}${i}`) * (h - 200),
        ];
        return i % 5 ? (
          <path
            key={i}
            d={`M${px} ${py}q${7 + 9 * z(`pl${i}`)} ${-3 + 6 * z(`pm${i}`)} ${14 + 14 * z(`pn${i}`)} 1`}
            fill="none"
            stroke={i % 2 ? schatten : licht}
            strokeWidth={3}
            strokeLinecap="round"
          />
        ) : (
          <path
            key={i}
            d={`M${px} ${py}l12 -7l13 4l5 11l-9 9l-15 -1l-8 -7Z`}
            fill="#7a4a3a"
            stroke={schatten}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        );
      })}
      {Array.from({ length: stock }, (_, s) => (
        <g key={s}>
          <path
            d={`M${x + 2} ${oben + 118 + s * 112}Q${x + b / 2} ${oben + 114 + s * 112} ${x + b - 2} ${oben + 119 + s * 112}`}
            fill="none"
            stroke={schatten}
            strokeWidth={5}
          />
          {Array.from({ length: achsen }, (_, i) => (
            <Hochfenster
              key={i}
              x={x + (b * (i + 0.5)) / achsen}
              y={oben + 100 + s * 112}
              putz={putz}
              n={`${n}-${s}-${i}`}
            />
          ))}
        </g>
      ))}
      <path
        d={`M${x - 9} ${oben + 4}Q${x + b / 2} ${oben - 3} ${x + b + 9} ${oben + 4}L${x + b + 5} ${oben + 16}Q${x + b / 2} ${oben + 9} ${x - 5} ${oben + 16}Z`}
        fill={licht}
        {...strich}
      />
    </g>
  );
};
/** Auslagen: Brote, Blumen, Käse und Flaschen, Hüte; Mitte 0, Boden 0, etwa 200 breit */
const AUSLAGE = {
  brot: (
    <g>
      {[-76, -58, -40].map((x, i) => (
        <path
          key={x}
          d={`M${x} 0L${x + 10 + i * 3} -58Q${x + 20 + i * 3} -66 ${x + 24 + i * 3} -56L${x + 15} 0Z`}
          fill="#b87832"
          {...duenn}
        />
      ))}
      <path
        d="M-4 0Q-6 -30 26 -30Q58 -29 56 0ZM60 0Q60 -22 80 -22Q100 -21 98 0Z"
        fill="#a3622a"
        {...duenn}
      />
      <path
        d="M10 -20l8 10M26 -23l8 11M42 -18l5 9M74 -16l6 8"
        stroke="#e2b26a"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  ),
  blumen: (
    <g>
      {[-74, -26, 24, 72].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-15 -26L15 -27L11 0L-11 0Z" fill="#59615f" {...duenn} />
          <path
            d="M-20 -26Q-24 -48 -10 -46Q-2 -60 8 -48Q24 -50 19 -26Z"
            fill="#3f5a34"
            {...duenn}
          />
          <path
            d="M-12 -44h1M0 -54h1M12 -44h1M-4 -38h1M8 -34h1"
            stroke={['#E42441', '#E9B628', '#a45be0', '#efe6cc'][i]}
            strokeWidth={11}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  ),
  kaese: (
    <g>
      <path d="M-80 0L-78 -26L-24 -34L-20 0Z" fill="#d9a83e" {...duenn} />
      <path
        d="M-66 -12h1M-48 -20h1M-36 -8h1"
        stroke="#9c6f1f"
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path d="M-8 0Q-10 -24 22 -25Q52 -24 50 0Z" fill="#e2d5ae" {...duenn} />
      {[64, 84].map((x) => (
        <path
          key={x}
          d={`M${x - 8} 0V-34Q${x - 8} -44 ${x - 3} -46V-62H${x + 4}V-46Q${x + 9} -44 ${x + 9} -34V0Z`}
          fill="#2f5a40"
          {...duenn}
        />
      ))}
    </g>
  ),
  huete: (
    <g>
      {[-66, 0, 66].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-3 0V-30H4V0" fill="#6b4a2e" {...duenn} />
          <path
            d={
              i === 1
                ? 'M-26 -32Q0 -26 27 -32Q24 -40 16 -40L14 -66Q0 -70 -14 -66L-15 -40Q-25 -40 -26 -32Z'
                : 'M-28 -32Q0 -26 29 -33Q20 -56 -2 -55Q-24 -54 -28 -32Z'
            }
            fill={['#8300E9', '#23282d', '#b23a3f'][i]}
            {...duenn}
          />
        </g>
      ))}
    </g>
  ),
};
const Laden = ({ x, b, holz, stoff, ware, schild, n }) => {
  const m = x + b / 2;
  const bogen = Math.round(b / 34);
  const tuer = x + b - 78;
  return (
    <g>
      <path
        d={`M${x} 806L${x + 3} 606Q${m} 599 ${x + b - 3} 607L${x + b} 806Z`}
        fill={holz}
        {...strich}
      />
      <path
        d={`M${x + 10} 634Q${m} 627 ${x + b - 10} 635L${x + b - 11} 612Q${m} 605 ${x + 11} 612Z`}
        fill={ton(holz, L, 0.4)}
        {...duenn}
      />
      <text x={m} y={631} fontFamily="Alata" fontSize={23} textAnchor="middle" fill="#e2c58a">
        {schild}
      </text>
      {/* Schaufenster */}
      <path
        d={`M${x + 20} 770L${x + 22} 664H${tuer - 16}L${tuer - 15} 770Z`}
        fill="#b98336"
        {...strich}
      />
      <path
        d={`M${x + 23} 694Q${(x + tuer) / 2} 688 ${tuer - 18} 695V667H${x + 24}Z`}
        fill="#7d5426"
      />
      <path
        d={`M${x + 22} 726Q${(x + tuer) / 2} 730 ${tuer - 16} 725`}
        fill="none"
        stroke="#7d5426"
        strokeWidth={4}
      />
      <g transform={`translate(${(x + 4 + tuer) / 2} 768) scale(${(tuer - x - 40) / 212})`}>
        {AUSLAGE[ware]}
      </g>
      <path d={`M${(x + tuer) / 2 + 4} 666L${(x + tuer) / 2 + 2} 770`} {...duenn} strokeWidth={4} />
      <path
        d={`M${x + 14} 770H${tuer - 8}L${tuer - 11} 779H${x + 16}Z`}
        fill={ton(holz, '#fff3d6', 0.22)}
        {...duenn}
      />
      <path
        d={`M${x + 26} 787H${m - 40}V801H${x + 26}ZM${m - 28} 787H${tuer - 20}V801H${m - 28}Z`}
        fill={ton(holz, L, 0.3)}
        {...duenn}
      />
      {/* Tür */}
      <path
        d={`M${tuer} 804L${tuer + 2} 662Q${tuer + 28} 656 ${tuer + 56} 662L${tuer + 58} 804Z`}
        fill={ton(holz, L, 0.35)}
        {...strich}
      />
      <path
        d={`M${tuer + 11} 756L${tuer + 12} 674H${tuer + 46}L${tuer + 47} 756Z`}
        fill="#c98f3d"
        {...duenn}
      />
      <path d={`M${tuer + 16} 700l24 1l-1 14l-22 0Z`} fill="#efe6cc" {...duenn} />
      <path d={`M${tuer + 50} 750v12`} stroke="#E9B628" strokeWidth={6} strokeLinecap="round" />
      {/* Markise mit Falten und Bogenrand */}
      {Array.from({ length: bogen }, (_, i) => {
        const [u, w] = [i / bogen, (i + 1) / bogen];
        const [o1, o2] = [x + 10 + u * (b - 20), x + 10 + w * (b - 20)];
        const [u1, u2] = [x - 10 + u * (b + 20), x - 10 + w * (b + 20)];
        const y = 672 + 4 * z(`m${n}${i}`);
        return (
          <path
            key={i}
            d={`M${o1} 638L${u1} ${y}Q${(u1 + u2) / 2} ${y + 21} ${u2} ${y}L${o2} 638Z`}
            fill={i % 2 ? '#d8ccab' : stoff}
            {...duenn}
          />
        );
      })}
      <path d={`M${x + 8} 638Q${m} 632 ${x + b - 8} 638`} fill="none" {...strich} />
    </g>
  );
};
/** Laterne, Fuß auf x/y */
const Laterne = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-5 0Q-7 -120 -4 -262H5Q3 -120 7 0Z" fill="#26382f" {...strich} />
    <path
      d="M-17 2Q-15 -26 -8 -38H9Q15 -24 18 2Q0 7 -17 2ZM-9 -120Q0 -126 10 -120L9 -110Q0 -106 -9 -110Z"
      fill="#26382f"
      {...strich}
    />
    <path d="M-15 -262Q0 -256 16 -262L22 -312Q0 -318 -21 -312Z" fill="#e2b24e" {...strich} />
    <path
      d="M-26 -311Q-8 -322 -4 -338H5Q9 -322 27 -311Q0 -305 -26 -311ZM0 -260V-312"
      fill="#26382f"
      {...strich}
    />
  </g>
);
/** Der Turm von Paris in der Ferne, Fuß auf x/y, 420 hoch */
const Turm = ({ x, y, mass = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${mass})`}>
    <path
      d="M-104 0Q-58 -110 -40 -190Q-16 -300 -7 -402L-3 -424H3L8 -402Q17 -300 41 -190Q60 -110 106 0H62Q46 -66 1 -68Q-44 -66 -60 0Z"
      fill="#54434a"
      {...strich}
    />
    <path
      d="M12 -372Q20 -290 41 -190Q60 -110 106 0H84Q44 -110 28 -190Q16 -280 12 -372Z"
      fill="#392d36"
    />
    <path
      d="M-74 -34L-34 -84M-86 -8L-52 -46M-62 -86L-20 -118M-20 -86L-48 -130M22 -86L-14 -132M64 -86L24 -130M78 -34L38 -84M88 -8L54 -46M-32 -178L22 -222M34 -178L-20 -222M-24 -240L16 -276M26 -240L-14 -276M-14 -300L9 -330M16 -300L-8 -330M-9 -346L6 -370"
      fill="none"
      stroke="#231c24"
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-14 -420Q-46 -432 -30 -452Q6 -470 36 -450Q46 -434 14 -420Z"
      fill="#b8303f"
      {...strich}
    />
    <path d="M3 -458V-472" {...strich} strokeWidth={6} />
    <path
      d="M-66 -96Q0 -102 68 -96L64 -82Q0 -88 -62 -82ZM-42 -196Q0 -201 44 -196L41 -184Q0 -189 -39 -184ZM-13 -404H14V-392H-12Z"
      fill="#6b555c"
      {...duenn}
      strokeWidth={4}
    />
  </g>
);
/** Straße in Paris, Gehweg ab 800, Fahrbahn ab 900; turm: Neigung des Turms in Grad */
export const Stadt = ({ blume = 622, turm = 0, children }) => (
  <>
    <Ort x={-420} y={-60} mass={1.55}>
      <Img
        src={staticFile('umgebungen/landschaften/steiningen_tag.svg')}
        style={{ position: 'absolute', width: 1920, height: 1080 }}
      />
    </Ort>
    <Flaeche>
      <Luftcroissant x={890} y={120} mass={0.72} dreh={-5} />
      <Rau kasten={[-60, -60, 2040, 1220]} fein={6} weit={26}>
        {/* ferne Dächer */}
        <path
          d="M-20 470L40 428L70 432L72 396L92 396L94 440L160 470L230 410L300 452L306 420L330 420L332 462L420 430L480 372L540 440L610 452L640 418L664 420L668 456L760 430L840 470L900 410L960 446L1040 430L1046 392L1070 392L1074 440L1150 470L1220 420L1300 450L1390 404L1470 452L1560 430L1566 398L1590 398L1594 444L1690 470L1760 414L1850 452L1940 430V820H-20Z"
          fill="#3b3745"
          {...strich}
        />
        {Array.from({ length: 70 }, (_, i) => (
          <path
            key={i}
            d={`M${z(`qx${i}`) * 1920} ${480 + z(`qy${i}`) * 120}l${10 + 22 * z(`qz${i}`)} ${-6 + 12 * z(`qw${i}`)}`}
            stroke={i % 6 ? '#292632' : '#c08c3c'}
            strokeWidth={i % 6 ? 4 : 7}
            strokeLinecap="round"
          />
        ))}
        <g transform={`rotate(${turm} 1105 560)`}>
          <Turm x={1105} y={560} mass={1.12} />
        </g>
        {[
          [-40, 226, 452],
          [190, 168, 520],
          [362, 250, 430],
          [618, 176, 498],
          [798, 212, 408],
          [1196, 186, 424],
          [1386, 236, 506],
          [1626, 172, 446],
          [1802, 190, 520],
        ].map(([x, b, h], i) => (
          <Altbau key={x} x={x} b={b} h={h} n={i} />
        ))}
        <Hausschnecke x={1470} y={372} mass={0.78} dreh={3} />
        <Riesentaube x={128} y={270} mass={1} />
        <Hauskrake x={486} y={432} mass={1} />
        <Schnappblume x={836} y={blume} mass={0.88} />
        {/* Durchblick zum Turm: niedrige Mauer mit Baum */}
        <path d="M1008 806L1010 690Q1100 682 1198 690V806Z" fill="#6f6a5e" {...strich} />
        <path
          d="M1022 712h40M1080 708h50M1146 714h38M1016 742h30M1062 744h56M1136 740h46M1026 772h46M1090 774h40M1148 770h40"
          stroke="#4d493f"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d="M1090 694Q1098 640 1088 596L1108 594Q1106 640 1118 694Z"
          fill="#4a3a2c"
          {...strich}
        />
        <path
          d="M1020 610Q1004 566 1046 556Q1052 516 1094 526Q1130 506 1148 544Q1190 548 1184 590Q1196 628 1150 632Q1126 654 1098 636Q1062 652 1046 630Q1022 632 1020 610Z"
          fill="#44522f"
          {...strich}
        />
        <path
          d="M1044 586q12 -12 24 0M1086 556q12 -12 24 0M1126 586q12 -12 24 0M1066 616q12 -12 24 0M1112 616q12 -10 22 0"
          fill="none"
          stroke="#6f7c42"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <Laden x={-14} b={300} holz="#4d3a2c" stoff="#8300E9" ware="kaese" schild="Fromage" n="a" />
        <Laden
          x={330}
          b={318}
          holz="#2f4a45"
          stoff="#b8303f"
          ware="brot"
          schild="Boulangerie"
          n="b"
        />
        <Laden x={690} b={306} holz="#57352f" stoff="#3f7a52" ware="blumen" schild="Fleurs" n="c" />
        <Laden
          x={1214}
          b={300}
          holz="#33405a"
          stoff="#b8303f"
          ware="huete"
          schild="Chapeaux"
          n="d"
        />
        <Laden x={1560} b={344} holz="#4c3558" stoff="#c9942b" ware="brot" schild="Café" n="e" />
        {/* Gehweg aus ungleichen Platten */}
        <path d="M-20 804Q500 796 960 802T1940 799V912H-20Z" fill="#77736a" {...strich} />
        {Array.from({ length: 3 }, (_, r) =>
          Array.from({ length: 21 }, (_, i) => {
            const px = -30 + i * 96 + (r % 2) * 44 + 18 * z(`gx${r}${i}`);
            const py = 806 + r * 31;
            return (
              <g key={`${r}${i}`}>
                {i % 4 === r && (
                  <path
                    d={`M${px + 4} ${py + 3}l86 -1l-4 25l-84 1Z`}
                    fill={i % 3 ? '#858177' : '#6a665e'}
                  />
                )}
                <path
                  d={`M${px} ${py}l-5 30M${px} ${py + 30}q46 ${-3 + 6 * z(`gy${i}`)} 92 1`}
                  fill="none"
                  stroke="#514e48"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              </g>
            );
          }),
        )}
        <path d="M-20 898Q900 888 1940 896V924Q900 914 -20 924Z" fill="#a39f92" {...strich} />
        <path
          d="M130 896l-3 24M330 894l2 24M560 893l-2 24M790 892l3 24M1040 891l-2 24M1270 892l2 24M1500 893l-3 24M1720 894l2 24"
          {...duenn}
        />
        <path d="M-20 922Q900 912 1940 922V1100H-20Z" fill="#2f3035" />
        {Array.from({ length: 150 }, (_, i) => {
          const u = z(`sy${i}`);
          return (
            <path
              key={i}
              d={`M${z(`sx${i}`) * 1920} ${938 + u * 140}q${12 + 14 * u} ${-7 - 5 * u} ${26 + 26 * u} 0`}
              fill="none"
              stroke={i % 3 ? '#1f2024' : '#4a4b50'}
              strokeWidth={3 + 2 * u}
              strokeLinecap="round"
            />
          );
        })}
        <path
          d="M60 1012L260 1008L262 1022L56 1026ZM480 1008L700 1006L702 1020L478 1022ZM920 1006L1140 1006L1142 1020L918 1020ZM1360 1006L1580 1008L1584 1022L1360 1020ZM1780 1008L1940 1010V1024L1782 1022Z"
          fill="#b9b3a0"
        />
        <Laterne x={655} y={842} />
        <Laterne x={1545} y={842} />
      </Rau>
    </Flaeche>
    {children}
  </>
);

/** Landstraße quer durchs Bild, Fahrbahn 800 bis 990 */
export const Strasse = ({ zeit = 'tag', children }) => (
  <Wiesenblick zeit={zeit}>
    <Flaeche>
      <path
        d="M-20 806Q500 782 980 794T1940 786V990Q1400 1006 900 996T-20 1004Z"
        fill={zeit === 'tag' ? '#3a3c40' : '#1f262b'}
        {...strich}
      />
      <path
        d="M-20 822Q500 799 980 811T1940 803M-20 988Q500 976 900 981T1940 974"
        fill="none"
        stroke={zeit === 'tag' ? '#d8d2bd' : '#7f8a86'}
        strokeWidth={7}
      />
      <path
        d="M40 902L250 893L252 905L42 914ZM440 890L660 889L660 901L440 902ZM860 891L1080 894L1079 906L859 903ZM1280 892L1500 888L1501 900L1281 904ZM1700 884L1900 880V892L1701 896Z"
        fill={zeit === 'tag' ? '#d8d2bd' : '#7f8a86'}
      />
    </Flaeche>
    {children}
  </Wiesenblick>
);

/** Landstraße, die aus der Tiefe auf uns zukommt: Fluchtpunkt etwa 960/500 */
export const StrasseTief = ({ zeit = 'tag', children }) => (
  <Wiesenblick zeit={zeit}>
    <Flaeche>
      <path
        d="M900 508Q820 640 560 800T-120 1100H2040Q1640 950 1380 800T1020 508Z"
        fill="#3a3c40"
        {...strich}
      />
      <path
        d="M908 512Q830 650 580 804T-60 1100M1012 512Q1090 650 1360 804T1980 1100"
        fill="none"
        stroke="#d8d2bd"
        strokeWidth={8}
      />
      <path
        d="M957 520L963 520L965 556L955 556ZM953 590L967 590L971 650L949 650ZM946 700L974 700L980 800L940 800ZM936 870L984 870L992 1040L928 1040Z"
        fill="#d8d2bd"
      />
    </Flaeche>
    {children}
  </Wiesenblick>
);

/** Maar mit Liegewiese vorn, Ufer ab 800 */
export const Maar = ({ children }) => (
  <>
    <Landschaft name="landschaften/maar_tag" y={-90} />
    <Flaeche>
      <path d="M-20 850Q300 800 760 822T1500 806T1940 830V1100H-20Z" fill="#4a5130" {...strich} />
      <path d="M-20 900Q500 866 1000 890T1940 880V940Q1200 970 700 944T-20 960Z" fill="#3a4227" />
      {Array.from({ length: 90 }, (_, i) => {
        const [x, u] = [z(`x${i}`) * 1920, z(`y${i}`)];
        return (
          <path
            key={i}
            d={`M${x} ${850 + u * 210}q${10 + 16 * u} -4 ${20 + 30 * u} 1`}
            fill="none"
            stroke={i % 3 ? '#6b7340' : '#1d2414'}
            strokeWidth={2.5 + u * 2}
            strokeLinecap="round"
          />
        );
      })}
    </Flaeche>
    {children}
  </>
);
/** Gestreiftes Handtuch, liegt auf der Wiese */
export const Handtuch = ({ x, y, farbe = '#E42441', b = 300 }) => (
  <Flaeche>
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M${-b / 2 + 26} -34Q0 -40 ${b / 2 + 20} -32L${b / 2 - 14} 26Q0 34 ${-b / 2 - 16} 24Z`}
        fill={farbe}
        {...strich}
      />
      <path
        d={`M${-b / 4 + 20} -36L${-b / 4 - 10} 28M${b / 4 + 14} -34L${b / 4 - 8} 29M12 -37L0 30`}
        stroke="#efe6cc"
        strokeWidth={12}
      />
    </g>
  </Flaeche>
);

/** Innenraum des Busses, Blick auf die Fensterseite: Fenster 230 bis 560, Boden ab 880. children stehen im Gang. */
export const Innenraum = ({ buehne, children }) => (
  <>
    <Landschaft name="landschaften/steiningen_tag" y={-110} />
    {buehne && (
      <Ort x={352} y={-28} mass={0.63}>
        <Img
          src={staticFile('umgebungen/buehne_tag.svg')}
          style={{ position: 'absolute', width: 1920, height: 1080 }}
        />
      </Ort>
    )}
    <Flaeche>
      <path
        fillRule="evenodd"
        d="M-20 -20H1940V900H-20ZM60 232Q300 222 600 230L604 566Q330 574 58 566ZM680 230Q960 224 1240 230L1242 566Q960 572 678 566ZM1320 230Q1580 224 1864 232L1862 566Q1600 574 1318 566Z"
        fill="#c9bd9a"
        {...strich}
      />
      <path d="M-20 -20H1940V96Q960 116 -20 98Z" fill="#e4dabb" {...strich} />
      <path
        d="M60 232Q300 222 600 230L604 566Q330 574 58 566ZM680 230Q960 224 1240 230L1242 566Q960 572 678 566ZM1320 230Q1580 224 1864 232L1862 566Q1600 574 1318 566Z"
        fill="none"
        stroke="#2b3034"
        strokeWidth={20}
        strokeLinejoin="round"
      />
      <path
        d="M60 330L602 328M680 328L1240 328M1320 328L1863 330"
        stroke="#2b3034"
        strokeWidth={10}
      />
      <path d="M-20 160Q960 178 1940 160" fill="none" stroke={L} strokeWidth={22} />
      <path d="M-20 160Q960 178 1940 160" fill="none" stroke="#E9B628" strokeWidth={13} />
      {[150, 520, 1010, 1420, 1790].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 170L${x - 3} 214`} {...strich} strokeWidth={8} />
          <path
            d={`M${x - 3} 212L${x - 30} 258L${x + 25} 259Z`}
            fill="none"
            stroke={i % 2 ? '#8b9492' : '#8b9492'}
            strokeWidth={10}
            strokeLinejoin="round"
          />
        </g>
      ))}
      <path d="M-20 700Q960 690 1940 700V890H-20Z" fill="#a3966f" {...duenn} />
      <path d="M-20 880Q960 868 1940 880V1100H-20Z" fill="#4c4f50" {...strich} />
      <path
        d="M-20 950Q960 936 1940 950M-20 1030Q960 1016 1940 1030"
        fill="none"
        stroke="#3a3d3f"
        strokeWidth={6}
      />
      {[250, 640, 1030, 1420].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 84} 850L${x - 88} 900M${x + 92} 850L${x + 96} 900`}
            {...strich}
            strokeWidth={14}
          />
          <path
            d={`M${x - 96} 780Q${x - 104} 650 ${x - 82} 632Q${x} 612 ${x + 88} 630Q${x + 108} 652 ${x + 102} 780Z`}
            fill="#6a2f86"
            {...strich}
          />
          <path d={`M${x + 4} 622L${x + 4} 780`} {...duenn} />
          <path
            d={`M${x - 60} 700L${x - 44} 680L${x - 28} 700L${x - 44} 720ZM${x + 34} 700L${x + 50} 680L${x + 66} 700L${x + 50} 720Z`}
            fill="#E9B628"
          />
          <path
            d={`M${x - 112} 778Q${x} 760 ${x + 118} 776Q${x + 128} 830 ${x + 116} 856Q${x} 868 ${x - 110} 858Q${x - 124} 830 ${x - 112} 778Z`}
            fill="#7d3b9c"
            {...strich}
          />
          <path
            d={`M${x - 116} 832Q${x} 846 ${x + 122} 830L${x + 116} 856Q${x} 868 ${x - 110} 858Z`}
            fill="#4a1f60"
          />
        </g>
      ))}
    </Flaeche>
    {children}
  </>
);

/** Platz am Steuer, verdeckt die Beine der Fahrerin; fährt nach rechts */
export const Fahrerplatz = ({ x }) => (
  <Flaeche>
    <g transform={`translate(${x} 0)`}>
      <path d="M118 760L196 690" {...strich} strokeWidth={20} />
      <path d="M154 610L226 722" stroke={L} strokeWidth={26} strokeLinecap="round" />
      <path d="M154 610L226 722" stroke="#4c5254" strokeWidth={14} strokeLinecap="round" />
      <path d="M-150 742Q30 728 300 738V1100H-154Q-140 900 -150 742Z" fill="#8f845f" {...strich} />
      <path d="M-150 742Q30 728 300 738V772Q30 762 -150 776Z" fill="#b5a97f" {...duenn} />
    </g>
  </Flaeche>
);

/** Im Kofferraum: Teppich, Deckel, ein Spalt Licht */
export const Kofferraum = ({ children, spalt = 20 }) => (
  <>
    <Flaeche>
      <path d="M-20 -20H1940V1100H-20Z" fill="#1b1f24" />
      <path d="M-20 -20H1940V150Q960 220 -20 160Z" fill="#101316" {...strich} />
      <path
        d={`M120 196Q960 262 1800 190L1796 ${190 + spalt}Q960 ${262 + spalt} 124 ${196 + spalt}Z`}
        fill="#e9b45a"
        {...duenn}
      />
      <path d="M-20 820Q900 780 1940 826V1100H-20Z" fill="#3a2e3e" {...strich} />
      <path
        d="M-20 260L130 330L110 800L-20 900ZM1940 260L1800 330L1820 800L1940 900Z"
        fill="#14181b"
        {...strich}
      />
      {Array.from({ length: 90 }, (_, i) => (
        <path
          key={i}
          d={`M${z(`k${i}`) * 1920} ${850 + z(`l${i}`) * 220}l${8 + 8 * z(`m${i}`)} ${-6 + 12 * z(`n${i}`)}`}
          stroke={i % 2 ? '#524359' : '#241c28'}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
    </Flaeche>
    {children}
  </>
);

/** Steiningen klein am Horizont, für Bilder ohne Landschaftskulisse */
export const DorfFern = (ort) => <Element name="dorf-steiningen" zeit="tag" {...ort} />;
