import { gesichtBei } from '../../shared/brand/figuren/rigs/mimik.js';
import { F as StilleFigur } from './musikwettbewerb/bilder.jsx';
import { Staub } from './Staub.jsx';
import { useLage } from './weltstadt/lage.jsx';

/*
 * Frühere Fassung, nur noch für „Eine Steckdose“ (neu: scherenschnitt.jsx): Figuren springen hart von Haltung zu Haltung, statt weich zu gleiten.
 * Alles hängt an der Sekunde t aus useLage(). Angesehen und gewählt als „Entwurf A“ am 31.12.2026.
 */
/** So lange steht eine Haltung, in Sekunden */
export const HALT = 0.24;
/** So lange steht ein Bein beim Rennen */
export const SCHRITT = 0.1;
const BILDER_JE_SEKUNDE = 15;
const UEBER = 0.18;

const zwischen = (p, q, u) =>
  Object.fromEntries(
    [...new Set([...Object.keys(p), ...Object.keys(q)])]
      .filter((k) => k !== 'gesicht')
      .map((k) => {
        const [a, b] = [p[k] ?? 0, q[k] ?? 0];
        return [k, typeof a === 'number' && typeof b === 'number' ? a + (b - a) * u : q[k]];
      })
      .filter(([, v]) => v !== undefined),
  );
/** folge: [[Sekunde, Haltung], …]; springt um, schwingt einmal über, steht dann still */
export const springt = (folge, t, ueber = UEBER) => {
  const i = Math.max(
    0,
    folge.findLastIndex(([s]) => t >= s),
  );
  const [s, p] = folge[i];
  const vor = i ? folge[i - 1][1] : p;
  const seit = Math.floor((t - s) * BILDER_JE_SEKUNDE + 0.01);
  const u = seit === 0 ? 1 + ueber : seit === 1 ? 1 - ueber / 3 : 1;
  return { ...p, ...zwischen(vor, p, u), gesicht: p.gesicht };
};
/** Haltungen reihum, jede `d` Sekunden */
export const reihum = (haltungen, d = HALT, versatz = 0) =>
  Array.from({ length: 24 }, (_, i) => [i * d, haltungen[(i + versatz) % haltungen.length]]);

/**
 * Figur, die springt und als Ganzes um ihre Füße kippt (kipp, Grad) und hüpft (huepf, Einheiten).
 * folge: [[Sekunde, Haltung], …]; übrige Angaben wie bei F. stumm: Mund bleibt, wie die Haltung ihn zeigt.
 */
export const Zackig = ({ n, x, y, folge, kipp = 0, huepf = 0, stumm, blick, ueber, ...mehr }) => {
  const { t, spur } = useLage();
  const z = Math.floor(t * BILDER_JE_SEKUNDE + 0.01) / BILDER_JE_SEKUNDE;
  const pose = springt(folge, t, ueber);
  const laute = stumm ? [] : spur(n);
  // 0,4 s Vorlauf, damit am Schnitt niemand blinzelt
  const g = gesichtBei(n, z + 0.4, {
    grund: { ...pose.gesicht, ...(laute.length && { auf: 0, rund: 0 }) },
    spur: laute.map((l) => ({ ...l, von: l.von + 0.4, bis: l.bis + 0.4 })),
  });
  if (laute.length) g.auf = Math.min(1, (g.auf ?? 0) * 1.5);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: `${x}px ${y}px`,
        transform: `translateY(${-huepf}px) rotate(${kipp}deg)`,
      }}
    >
      <StilleFigur
        n={n}
        x={x}
        y={y}
        blick={blick}
        pose={{ ...pose, gesicht: blick === 'hinten' ? undefined : g }}
        {...mehr}
      />
    </div>
  );
};

/** Seitliche Laufhaltung, die Beine wechseln schlagartig */
const LAUF = [
  {
    oberkoerper: -13,
    oberarm_nah: -58,
    unterarm_nah: 88,
    oberarm_fern: 95,
    unterarm_fern: 70,
    oberschenkel_nah: 78,
    unterschenkel_nah: 70,
    oberschenkel_fern: -34,
    unterschenkel_fern: 62,
  },
  {
    oberkoerper: -7,
    oberarm_nah: 100,
    unterarm_nah: 66,
    oberarm_fern: -58,
    unterarm_fern: 88,
    oberschenkel_nah: -34,
    unterschenkel_nah: 62,
    oberschenkel_fern: 78,
    unterschenkel_fern: 70,
  },
];
/** Rennt von `von` nach `bis`, zwischen den Sekunden ab und an; danach gelten die Angaben in `danach` */
export const Rennt = ({ n, von, bis, ab = 0, an, y, gesicht, danach, ...mehr }) => {
  const { t } = useLage();
  const k = Math.max(0, Math.floor((t - ab) / SCHRITT + 0.01));
  const laeuft = t >= ab && t < an;
  const x = von + (bis - von) * Math.min(1, Math.max(0, (t - ab) / (an - ab)));
  const rechts = bis > von;
  return (
    <>
      {laeuft || !danach ? (
        <Zackig
          n={n}
          blick={rechts ? 'rechts' : 'links'}
          x={x}
          y={y}
          folge={[[0, { ...LAUF[k % 2], gesicht }]]}
          huepf={laeuft && k % 2 ? 20 : 0}
          kipp={(rechts ? 1 : -1) * (k % 2 ? 7 : 2)}
          {...mehr}
        />
      ) : (
        <Zackig n={n} x={bis} y={y} {...mehr} {...danach} />
      )}
      {Array.from({ length: k + 1 }, (_, i) => i)
        .filter((i) => t >= ab && ab + i * SCHRITT < an)
        .map((i) => (
          <Staub
            key={i}
            x={von + ((bis - von) * i * SCHRITT) / (an - ab)}
            y={y}
            alter={t - ab - i * SCHRITT}
            wucht={0.8}
            farbe="#6b5a44"
          />
        ))}
    </>
  );
};
