import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { setzePose } from '../../shared/brand/figuren/rigs/steuerung.js';
import { setzePoseFrontal } from '../../shared/brand/figuren/rigs/steuerung-frontal.js';

// Maße der Rigs: Einheiten je Figurhöhe, Körpermitte und Standlinie in der viewBox
const EINHEITEN = 1160;
const SOHLE = 1006;
const ANSICHTEN = {
  seite: { endung: '', mitte: 118, setze: setzePose },
  vorn: { endung: '_front', mitte: 0, setze: setzePoseFrontal },
  hinten: { endung: '_ruecken', mitte: 0, setze: setzePoseFrontal },
};

/**
 * Bewegliche Bandfigur. x ist die Körpermitte, y die Standlinie, hoehe die Größe in Einheiten der Szene.
 * ansicht: seite, vorn, hinten. nach: Blickrichtung in der Seitenansicht, links oder rechts.
 * pose: Winkel wie in shared/brand/figuren/rigs/steuerung.js (Seite) und steuerung-frontal.js.
 */
export function Figur({ name, ansicht = 'seite', nach = 'links', x, y, hoehe = 560, pose }) {
  const { endung, mitte, setze } = ANSICHTEN[ansicht];
  const huelle = useRef(null);
  const [svg, setSvg] = useState(null);
  const [warten] = useState(() => delayRender(`Figur ${name}${endung}`));

  useEffect(() => {
    fetch(staticFile(`figuren/rigs/${name}${endung}.svg`))
      .then((antwort) => {
        if (!antwort.ok) throw new Error(`Figur ${name}${endung} fehlt`);
        return antwort.text();
      })
      .then(setSvg)
      .catch(cancelRender);
  }, [name, endung]);

  const inhalt = useMemo(() => ({ __html: svg ?? '' }), [svg]);
  const mass = hoehe / EINHEITEN;

  useLayoutEffect(() => {
    if (!svg) return;
    const bild = huelle.current.querySelector('svg');
    const [vx, vy, vb, vh] = bild.getAttribute('viewBox').split(' ').map(Number);
    bild.style.cssText = `position:absolute;overflow:visible;left:${(vx - mitte) * mass}px;top:${(vy - SOHLE) * mass}px;width:${vb * mass}px;height:${vh * mass}px`;
    setze(bild, pose);
    continueRender(warten);
  });

  return (
    <div
      ref={huelle}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: ansicht === 'seite' && nach === 'rechts' ? 'scaleX(-1)' : undefined,
      }}
      dangerouslySetInnerHTML={inhalt}
    />
  );
}
