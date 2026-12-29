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
const dunkler = (f, a = 0.35) => ton(f, L, a);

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

/** Trecker; ohneRad: das Hinterrad fehlt, die Achse schleift */
export const Trecker = ({ ohneRad = true, zeit = 'tag', x, y, mass = 1, ...mehr }) => (
  <div className={ohneRad ? 'reifen-weg' : undefined}>
    <style>{'.reifen-weg .rad[style*="130px"]{display:none}'}</style>
    <Element name="traktor" zeit={zeit} x={x} y={y} mass={mass} {...mehr} />
    {ohneRad && (
      <Teil x={x + (mehr.spiegeln ? -73 : 73) * mass} y={y - 55 * mass} mass={mass}>
        <circle r={17} fill="#5d2b22" stroke={L} strokeWidth={3} />
        <circle r={8} fill="#8d9698" stroke={L} strokeWidth={2.4} />
        {[0, 72, 144, 216, 288].map((w) => (
          <circle
            key={w}
            transform={`rotate(${w})`}
            cy={-12.4}
            r={2}
            fill="#c9cfca"
            stroke={L}
            strokeWidth={1.2}
          />
        ))}
      </Teil>
    )}
  </div>
);

/** Die Nabe ganz nah, Mitte 0/0; fehlt: Winkel, an dem die Mutter schon ab ist */
export const Achse = ({ nacht, fehlt = 60, ...ort }) => {
  const f = (farbe) => (nacht ? ton(farbe, '#0b1a1c', 0.42) : farbe);
  return (
    <Teil {...ort}>
      <path
        d="M-236 -20Q-240 -180 -96 -226Q60 -262 180 -152Q258 -60 226 70Q180 214 20 232Q-170 232 -220 90Z"
        fill={f('#8a2f22')}
        {...strich}
      />
      <path
        d="M190 -140Q258 -60 226 70Q180 214 20 232Q-60 232 -120 204Q80 200 150 80Q206 -30 160 -170Z"
        fill={f('#5d1f18')}
      />
      <circle r={92} fill={f('#7f8a8c')} {...strich} />
      <path d="M70 -60A92 92 0 0 1 -50 78A110 110 0 0 0 70 -60Z" fill={f('#566164')} />
      <circle r={40} fill={f('#3c4548')} {...strich} />
      {[0, 60, 120, 180, 240, 300].map((w) => (
        <g key={w} transform={`rotate(${w}) translate(0 -152)`}>
          <circle r={24} fill={f('#4a1812')} {...strich} />
          {w !== fehlt && (
            <path d="M-19 -10L0 -21L19 -10L19 10L0 21L-19 10Z" fill={f('#a9b2b0')} {...duenn} />
          )}
          <path d="M-10 -10L10 -10L10 10L-10 10Z" fill={f('#5d686b')} {...duenn} />
        </g>
      ))}
    </Teil>
  );
};
/** Schraubenmutter, Mitte 0/0 */
export const Mutter = ({ nacht, ...ort }) => {
  const f = (farbe) => (nacht ? ton(farbe, '#0b1a1c', 0.3) : farbe);
  return (
    <Teil {...ort}>
      <path
        d="M-56 -30L0 -60L58 -28L56 34L2 62L-58 30Z"
        fill={f('#a9b2b0')}
        {...strich}
        strokeWidth={6}
      />
      <path d="M58 -28L56 34L2 62L0 34L34 16L34 -16Z" fill={f('#6c777a')} />
      <circle r={27} fill="#101619" {...strich} />
      <path
        d="M-40 -24L0 -46"
        stroke={f('#e6ebe4')}
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
      />
    </Teil>
  );
};

/* ---------- Campingzeug ---------- */

export const Kuehlbox = (ort) => (
  <Teil {...ort}>
    <path d="M-46 -78Q-46 -108 0 -108Q46 -108 46 -78" fill="none" {...strich} strokeWidth={15} />
    <path
      d="M-46 -78Q-46 -108 0 -108Q46 -108 46 -78"
      fill="none"
      stroke="#e9e4d4"
      strokeWidth={7}
    />
    <path d="M-64 -62L64 -64L58 0L-58 2Z" fill="#2f7f8f" {...strich} />
    <path d="M36 -63L64 -64L58 0L32 1Z" fill="#205a68" />
    <path d="M-70 -84Q0 -92 70 -85L68 -60Q0 -56 -68 -60Z" fill="#e9e4d4" {...strich} />
    <path
      d="M-30 -28L-10 -44L2 -30L16 -44L30 -26"
      fill="none"
      stroke="#e9e4d4"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M-10 -68L12 -68L12 -52L-10 -52Z" fill="#E9B628" {...duenn} />
  </Teil>
);

export const Klappstuhl = ({ farbe = '#E42441', ...ort }) => (
  <Teil {...ort}>
    <path
      d="M-50 0L40 -86M52 0L-42 -88M-46 -88L-58 -190M48 -88L56 -190"
      {...strich}
      strokeWidth={13}
    />
    <path
      d="M-50 0L40 -86M52 0L-42 -88M-46 -88L-58 -190M48 -88L56 -190"
      fill="none"
      stroke="#b9c1bd"
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path d="M-60 -192Q0 -182 58 -194L54 -122Q0 -112 -53 -122Z" fill={farbe} {...strich} />
    <path d="M-54 -96Q0 -82 54 -97L58 -78Q0 -64 -58 -77Z" fill={dunkler(farbe, 0.2)} {...strich} />
    <path d="M-20 -188L-18 -118M20 -189L19 -118" stroke="#efe6cc" strokeWidth={12} />
  </Teil>
);

/** Lupe, Mitte des Glases 0/0; children liegen hinter dem Glas */
export const Lupe = ({ children, ...ort }) => {
  const id = `lupe${useId().replace(/\W/g, '')}`;
  return (
    <Teil {...ort}>
      <path
        d="M150 168L190 134L356 316Q372 350 344 366Q316 376 300 350Z"
        fill="#7a4a28"
        {...strich}
        strokeWidth={8}
      />
      <path d="M176 146L190 134L356 316L344 338Z" fill="#a3683a" />
      <clipPath id={id}>
        <circle r={216} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle r={220} fill="none" stroke={L} strokeWidth={40} />
      <circle r={220} fill="none" stroke="#c49a34" strokeWidth={25} />
      <path
        d="M-206 -92A226 226 0 0 1 -96 -204"
        fill="none"
        stroke="#f1d784"
        strokeWidth={10}
        strokeLinecap="round"
      />
    </Teil>
  );
};
/** Riesiges Auge für die Lupe */
export const Lupenauge = ({ haut, iris }) => (
  <g>
    <rect x={-230} y={-230} width={460} height={460} fill={haut} />
    <path d="M-230 -230H230V-128Q60 -196 -230 -110Z" fill={dunkler(haut, 0.2)} />
    <path d="M-190 -146Q-20 -226 186 -140L176 -108Q-10 -178 -180 -108Z" fill="#23222A" />
    <path
      d="M-196 16Q-120 -108 10 -106Q140 -100 198 22Q110 118 0 116Q-126 112 -196 16Z"
      fill="#f4f1e6"
      {...strich}
      strokeWidth={9}
    />
    <circle cx={4} cy={6} r={86} fill={iris} {...strich} strokeWidth={8} />
    <circle cx={4} cy={6} r={42} fill={L} />
    <circle cx={34} cy={-28} r={17} fill="#fff" />
    <path d="M-196 16Q-120 -108 10 -106Q140 -100 198 22" fill="none" {...strich} strokeWidth={17} />
    <path
      d="M-150 -62L-184 -96M-80 -98L-98 -140M20 -108L26 -152M116 -76L144 -112"
      {...strich}
      strokeWidth={11}
    />
    <path d="M-150 128Q-10 184 146 130" fill="none" {...strich} />
  </g>
);

/** Verschnürtes Paket, zwei Augenpaare schauen durch den Schlitz; Standpunkt unten Mitte */
export const Paket = ({ zettel, ...ort }) => (
  <Teil {...ort}>
    <path d="M-212 -250L196 -262L214 -4L-204 4Z" fill="#a87b48" {...strich} />
    <path d="M196 -262L262 -300L276 -52L214 -4Z" fill="#7c5730" {...strich} />
    <path d="M-212 -250L-140 -294L262 -300L196 -262Z" fill="#c4975e" {...strich} />
    {/* Schlitz mit Augen: links der Breite, rechts der Kleine */}
    <path d="M-174 -196L160 -204L163 -118L-171 -112Z" fill="#14110d" {...strich} />
    {[
      [-118, -152, 25, '#d9d28a'],
      [-56, -154, 25, '#d9d28a'],
      [66, -162, 18, '#f0efe6'],
      [112, -164, 18, '#f0efe6'],
    ].map(([x, y, r, f], i) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill={f} {...duenn} />
        <circle cx={x + (i < 2 ? 8 : -6)} cy={y + (i < 2 ? 4 : 0)} r={r * 0.4} fill={L} />
        <path
          d={`M${x - r - 3} ${y - r * 0.35}L${x + r + 3} ${y - r * (i % 2 ? 0.75 : 0.35) + (i % 2 ? 0 : 6)}L${x + r} ${y - r - 6}L${x - r} ${y - r - 6}Z`}
          fill={i < 2 ? '#767240' : '#8b8d86'}
          {...duenn}
        />
      </g>
    ))}
    {/* Schnur */}
    {['M8 -258L16 0M-172 -272L8 -258M8 -258L62 -297', 'M-208 -62L212 -72L272 -112'].map((d) => (
      <g key={d} fill="none" strokeLinejoin="round">
        <path d={d} stroke={L} strokeWidth={17} />
        <path d={d} stroke="#e2cfa0" strokeWidth={8} />
      </g>
    ))}
    <path
      d="M10 -276Q-52 -332 -62 -292Q-60 -262 10 -276Q74 -338 84 -298Q80 -266 10 -276L-24 -238M10 -276L44 -236"
      fill="none"
      stroke={L}
      strokeWidth={17}
      strokeLinecap="round"
    />
    <path
      d="M10 -276Q-52 -332 -62 -292Q-60 -262 10 -276Q74 -338 84 -298Q80 -266 10 -276L-24 -238M10 -276L44 -236"
      fill="none"
      stroke="#e2cfa0"
      strokeWidth={8}
      strokeLinecap="round"
    />
    {zettel && <Aufkleber x={104} y={-48} dreh={-5} mass={0.42} />}
  </Teil>
);
/** Aufkleber der Rückgabe */
export const Aufkleber = (ort) => (
  <Teil {...ort}>
    <path d="M-196 -92L190 -98L200 88L-60 96L-190 90Z" fill="#efe6cc" {...strich} />
    <path d="M-196 -92L190 -98L191 -64L-195 -58Z" fill="#E42441" />
    <g fontFamily="Alata" textAnchor="middle" fill="#1c2a22" fontSize={61}>
      <text y={8}>Annahme</text>
      <text y={70}>verweigert.</text>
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

const NIETEN = [-380, -300, -215, 215, 300, 380];
/**
 * Ufo der Campingfamilie, steht auf x/y (Mitte). Die Tür liegt ebenerdig im Mittelteil.
 * offen: Tür auf; licht: Rückfahrlichter an; vorzelt: Markise ausgefahren; in der Tür steht children (Nullpunkt Schwelle Mitte).
 */
export const Ufo = ({ x, y, mass = 1, offen, licht, vorzelt, zeit = 'tag', children }) => {
  const f = (farbe) => (zeit === 'tag' ? farbe : ton(farbe, '#0b1a22', 0.36));
  return (
    <>
      <Teil x={x} y={y} mass={mass}>
        <Rau kasten={[-620, -820, 1240, 860]} fein={5}>
          {/* Beine */}
          {[-1, 1].map((s) => (
            <g key={s} transform={`scale(${s} 1)`}>
              <path d="M250 -190L300 -200L372 -14L340 -8Z" fill={f('#59646a')} {...strich} />
              <path d="M312 -14Q356 -30 404 -12L408 2L308 4Z" fill={f('#2f373b')} {...strich} />
            </g>
          ))}
          {/* Mittelteil bis zum Boden */}
          <path d="M-176 -230L176 -230L158 0L-158 2Z" fill={f('#7d8b8c')} {...strich} />
          <path d="M112 -230L176 -230L158 0L104 0Z" fill={f('#56656a')} />
          {/* Kuppel: Wohnwagenfenster mit Vorhang */}
          <path
            d="M-226 -430Q-216 -640 0 -650Q216 -640 226 -430Z"
            fill={f('#d9d4c0')}
            {...strich}
          />
          <path d="M120 -624Q214 -580 226 -430L150 -430Q160 -550 120 -624Z" fill={f('#aca78f')} />
          {[-122, 0, 122].map((a) => (
            <g key={a} transform={`translate(${a} ${a ? -500 : -512})`}>
              <path d="M-46 -48Q0 -58 46 -48L48 42L-48 42Z" fill="#E9B628" {...strich} />
              <path
                d="M-46 -48Q-10 -54 -8 -52Q-14 -10 -46 12ZM46 -48Q10 -54 8 -52Q14 -10 46 12Z"
                fill={f('#E42441')}
                {...duenn}
              />
              {a === 0 && (
                <path
                  d="M-14 42L-11 18L12 18L15 42ZM0 18Q-20 2 -10 -14Q2 -8 0 18Q6 -14 20 -12Q18 8 0 18"
                  fill={f('#3f7a4a')}
                  {...duenn}
                />
              )}
            </g>
          ))}
          {/* Dachgepäck und Schüssel */}
          <path
            d="M-120 -640L-112 -692L34 -696L44 -642Q-40 -656 -120 -640Z"
            fill={f('#8a4f2c')}
            {...strich}
          />
          <path d="M-80 -692L-78 -644M4 -694L8 -646" stroke={f('#E9B628')} strokeWidth={10} />
          <path
            d="M-128 -712Q-40 -734 52 -712Q56 -694 40 -692L-116 -690Q-134 -696 -128 -712Z"
            fill={f('#8300E9')}
            {...strich}
          />
          <path d="M112 -626L120 -704" {...strich} strokeWidth={10} />
          <path d="M84 -742Q132 -720 158 -676Q100 -670 84 -742Z" fill={f('#c9d0cb')} {...strich} />
          <path d="M122 -706L156 -734" {...strich} />
          {/* Teller */}
          <path
            d="M-560 -306Q-470 -416 -226 -440Q0 -458 226 -440Q470 -416 560 -306Q470 -214 200 -196Q0 -186 -200 -196Q-470 -214 -560 -306Z"
            fill={f('#9fb0ac')}
            {...strich}
            strokeWidth={6}
          />
          <path
            d="M-560 -306Q-300 -254 0 -254Q300 -254 560 -306Q470 -214 200 -196Q0 -186 -200 -196Q-470 -214 -560 -306Z"
            fill={f('#66777a')}
          />
          <path
            d="M-556 -318Q-300 -266 0 -266Q300 -266 556 -318L560 -296Q300 -240 0 -240Q-300 -240 -560 -296Z"
            fill={f('#E9B628')}
            {...duenn}
          />
          <path
            d="M-440 -372Q-300 -418 -120 -430"
            fill="none"
            stroke={f('#dfe8e0')}
            strokeWidth={10}
            strokeLinecap="round"
          />
          {NIETEN.map((a) => (
            <circle
              key={a}
              cx={a}
              cy={-348 + Math.abs(a) * 0.02}
              r={8}
              fill={f('#66777a')}
              {...duenn}
            />
          ))}
          {/* Rücklichter und Kennzeichen */}
          {[-1, 1].map((s) => (
            <g key={s}>
              <path
                d={`M${s * 420} -300L${s * 500} -308L${s * 492} -268L${s * 424} -258Z`}
                fill={licht ? '#ff5a3c' : f('#a3202e')}
                {...strich}
              />
              <path
                d={`M${s * 340} -292L${s * 410} -298L${s * 412} -258L${s * 344} -250Z`}
                fill={licht ? '#fff6d8' : f('#cfd3c4')}
                {...strich}
              />
            </g>
          ))}
          <path d="M-86 -304L86 -304L84 -254L-84 -254Z" fill="#efe6cc" {...strich} />
          <text x={0} y={-268} fontFamily="Alata" fontSize={30} textAnchor="middle" fill="#1c2a22">
            WEIT WEG
          </text>
          {/* Tür */}
          <path
            d="M-84 -186L84 -186L80 0L-80 0Z"
            fill={offen ? '#2b1d14' : f('#c65b36')}
            {...strich}
          />
          {offen ? (
            <g>
              <path d="M-78 -180L78 -180L77 -96L-77 -96Z" fill="#6e4726" />
              <path d="M-78 -100L78 -100L78 -90L-78 -90Z" fill="#a3703c" {...duenn} />
              <path
                d="M-66 -100L-64 -146L-22 -148L-22 -100ZM6 -100L8 -132L58 -134L60 -100Z"
                fill="#8300E9"
                {...duenn}
              />
              <path d="M84 -186L150 -204L146 14L80 0Z" fill={f('#c65b36')} {...strich} />
              <path d="M98 -170L136 -180L134 -110L97 -106Z" fill="#E9B628" {...duenn} />
            </g>
          ) : (
            <g>
              <path d="M-42 -166Q0 -174 42 -166L42 -96L-42 -96Z" fill="#E9B628" {...strich} />
              <path d="M-42 -132H42M0 -170V-96" {...duenn} />
              <circle cx={58} cy={-78} r={8} fill={f('#d9d4c0')} {...duenn} />
            </g>
          )}
        </Rau>
      </Teil>
      {children && (
        <Ort x={x} y={y} mass={mass}>
          {children}
        </Ort>
      )}
      {vorzelt && (
        <Teil x={x} y={y} mass={mass}>
          <path d="M-520 -4L-486 -262M-206 -4L-196 -210" {...strich} strokeWidth={14} />
          <path d="M-520 -4L-486 -262M-206 -4L-196 -210" stroke={f('#c9d0cb')} strokeWidth={6} />
          {Array.from({ length: 6 }, (_, i) => {
            const [a, b] = [i / 6, (i + 1) / 6];
            const o = (u) => `${-450 + 274 * u} ${-292 + 26 * u}`;
            const v = (u) => [-532 + 332 * u, -236 + 44 * u];
            const [p, q] = [v(a), v(b)];
            return (
              <path
                key={i}
                d={`M${o(a)}L${o(b)}L${q.join(' ')}Q${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2 + 28} ${p.join(' ')}Z`}
                fill={f(i % 2 ? '#efe6cc' : '#E42441')}
                {...strich}
              />
            );
          })}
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
