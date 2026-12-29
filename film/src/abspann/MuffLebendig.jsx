import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';

/**
 * Der Muff mit beweglichem Gesicht. ausdruck: Datei aus shared/brand/figuren/muff, ausdruecke: alle, die im
 * Clip vorkommen (sie werden vorab geladen). blick verschiebt die Pupillen [x, y], lid 0 bis 1 öffnet die
 * Augen, mund streckt den Mund in der Höhe. Nullpunkt ist die Standlinie, Mitte.
 */
export function MuffLebendig({
  ausdruck,
  ausdruecke,
  x,
  y,
  mass = 1,
  blick = [0, 0],
  lid = 1,
  mund = 1,
  verform,
}) {
  const huelle = useRef(null);
  const [bilder, setBilder] = useState(null);
  const [warten] = useState(() => delayRender('Muff'));
  const liste = ausdruecke.join();

  useEffect(() => {
    Promise.all(
      liste.split(',').map(async (name) => {
        const antwort = await fetch(staticFile(`figuren/muff/${name}.svg`));
        if (!antwort.ok) throw new Error(`Muff ${name} fehlt`);
        return [name, await antwort.text()];
      }),
    )
      .then((paare) => setBilder(Object.fromEntries(paare)))
      .catch(cancelRender);
  }, [liste]);

  const inhalt = useMemo(() => ({ __html: bilder?.[ausdruck] ?? '' }), [bilder, ausdruck]);
  useLayoutEffect(() => {
    if (!bilder) return;
    const svg = huelle.current.querySelector('svg');
    svg.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
    for (const pupille of svg.querySelectorAll('g[clip-path*="#auge-"] > path'))
      pupille.setAttribute('transform', `translate(${blick[0]} ${blick[1]})`);
    for (const auge of svg.querySelectorAll('[data-teil^="auge-"]'))
      auge.setAttribute('transform', `scale(1 ${lid})`);
    svg.querySelector('[data-teil="mund"]')?.setAttribute('transform', `scale(1 ${mund})`);
    continueRender(warten);
  });

  return (
    <div
      ref={huelle}
      style={{
        position: 'absolute',
        left: x - 260 * mass,
        top: y - 300 * mass,
        width: 520 * mass,
        height: 330 * mass,
        transformOrigin: `50% ${(300 / 330) * 100}%`,
        transform: verform,
      }}
      dangerouslySetInnerHTML={inhalt}
    />
  );
}
