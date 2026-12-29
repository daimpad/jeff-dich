import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { FLAECHE } from '../Muff.jsx';

/**
 * Beide Muffs mit beweglichem Gesicht. figur: 'muff' (der kleine) oder 'breider-muff'. ausdruck: Datei aus
 * shared/brand/figuren/<figur>, auch 'tag/…'; ausdruecke: alle, die im Clip vorkommen (sie werden vorab geladen).
 * blick verschiebt die Pupillen [x, y], lid 0 bis 1 öffnet die Augen, mund streckt den Mund in der Höhe.
 * Nur beim breiden Muff: sabber streckt die Fäden (1 = Ruhe), socke lässt die Socke pendeln (Grad).
 * Nullpunkt ist die Standlinie, Mitte.
 */
export function MuffLebendig({
  figur = 'muff',
  ausdruck,
  ausdruecke,
  x,
  y,
  mass = 1,
  blick = [0, 0],
  lid = 1,
  mund = 1,
  sabber = 1,
  socke = 0,
  verform,
}) {
  const huelle = useRef(null);
  const [bilder, setBilder] = useState(null);
  const [warten] = useState(() => delayRender('Muff'));
  const liste = ausdruecke.join();
  const f = FLAECHE[figur];
  // Stehen beide in einem Bild, dürfen sich ihre Ausschnittmasken nicht verwechseln
  const eigen = `m${useId().replace(/[^a-zA-Z0-9]/g, '')}-`;

  useEffect(() => {
    Promise.all(
      liste.split(',').map(async (name) => {
        const antwort = await fetch(staticFile(`figuren/${figur}/${name}.svg`));
        if (!antwort.ok) throw new Error(`Muff ${name} fehlt`);
        return [name, (await antwort.text()).replace(/( id="|url\(#)/g, `$1${eigen}`)];
      }),
    )
      .then((paare) => setBilder(Object.fromEntries(paare)))
      .catch(cancelRender);
  }, [liste, figur, eigen]);

  const inhalt = useMemo(() => ({ __html: bilder?.[ausdruck] ?? '' }), [bilder, ausdruck]);
  useLayoutEffect(() => {
    if (!bilder) return;
    const svg = huelle.current.querySelector('svg');
    svg.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
    for (const pupille of svg.querySelectorAll('g[clip-path*="auge-"] > path'))
      pupille.setAttribute('transform', `translate(${blick[0]} ${blick[1]})`);
    for (const auge of svg.querySelectorAll('[data-teil^="auge-"]'))
      auge.setAttribute('transform', `scale(1 ${lid})`);
    svg.querySelector('[data-teil="mund"]')?.setAttribute('transform', `scale(1 ${mund})`);
    for (const tropfen of svg.querySelectorAll('[data-teil="tropfen"]'))
      tropfen.setAttribute('transform', `scale(1 ${sabber})`);
    svg.querySelector('[data-teil="socke"]')?.setAttribute('transform', `rotate(${socke})`);
    continueRender(warten);
  });

  return (
    <div
      ref={huelle}
      style={{
        position: 'absolute',
        left: x - f.links * mass,
        top: y - f.oben * mass,
        width: f.breite * mass,
        height: f.hoehe * mass,
        transformOrigin: `50% ${(f.oben / f.hoehe) * 100}%`,
        transform: verform,
      }}
      dangerouslySetInnerHTML={inhalt}
    />
  );
}
