import { useId } from 'react';
import { random } from 'remotion';
import { useSekunde } from '../format.js';
import { feder } from '../riss.js';

/**
 * Schrift wie von Hand gedruckt: Jeder Buchstabe steht etwas schief, die Kanten arbeiten achtmal je Sekunde,
 * und die zweite Farbe sitzt wie im alten Comicheft neben der ersten. ab: Beginn, takt: Sekunden je Buchstabe.
 */
export function Comicschrift({ text, ab = 0, takt = 0.03, unruhe = 1, versatz, schatten, style }) {
  const t = useSekunde();
  const id = `rau${useId().replace(/\W/g, '')}`;
  const bild = Math.floor(t * 8);
  const z = (i, n) => random(`${text}-${i}-${n}`) - 0.5;
  const buchstaben = (farbe) =>
    text.split(' ').map((wort, w, alle) => {
      const davor = alle.slice(0, w).join(' ').length + w;
      return (
        <span key={w}>
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {[...wort].map((zeichen, k) => {
              const i = davor + k;
              const da = feder(t - ab - i * takt, 13, 26);
              const dreh = (z(i, 'dreh') * 7 + z(i, `d${bild}`) * 1.6) * unruhe;
              const hoch = (z(i, 'hoch') * 0.07 + z(i, `h${bild}`) * 0.012) * unruhe;
              return (
                <span
                  key={k}
                  style={{
                    display: 'inline-block',
                    color: farbe,
                    transformOrigin: '50% 80%',
                    transform: `translateY(${hoch}em) rotate(${dreh}deg) scale(${da})`,
                  }}
                >
                  {zeichen}
                </span>
              );
            })}
          </span>
          {w < alle.length - 1 && ' '}
        </span>
      );
    });
  return (
    <div style={{ position: 'relative', filter: `url(#${id})`, ...style }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id={id} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={bild % 7} />
          <feDisplacementMap in="SourceGraphic" scale={6 * unruhe} />
        </filter>
      </svg>
      {versatz && (
        <div
          aria-hidden
          style={{ position: 'absolute', inset: 0, translate: `${versatz[0]}px ${versatz[1]}px` }}
        >
          {buchstaben(schatten)}
        </div>
      )}
      <div style={{ position: 'relative' }}>{buchstaben()}</div>
    </div>
  );
}
