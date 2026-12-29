import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { useSekunde } from './format.js';

/**
 * Eine bewegte Ebene aus shared/brand/umgebungen/ebenen über die ganze Szene, etwa datei="buehne_nacht/3-licht".
 * ohne: ids, die nicht gezeigt werden. sek: Zeit der Bewegung, wenn sie nicht mit dem Clip laufen soll.
 */
export function Schicht({ datei, ohne = [], sek, style }) {
  const huelle = useRef(null);
  const [svg, setSvg] = useState(null);
  const [warten] = useState(() => delayRender(`Schicht ${datei}`));
  const t = useSekunde();

  useEffect(() => {
    fetch(staticFile(`umgebungen/ebenen/${datei}.svg`))
      .then((antwort) => {
        if (!antwort.ok) throw new Error(`Schicht ${datei} fehlt`);
        return antwort.text();
      })
      .then(setSvg)
      .catch(cancelRender);
  }, [datei]);

  const inhalt = useMemo(() => ({ __html: svg ?? '' }), [svg]);
  useLayoutEffect(() => {
    if (!svg) return;
    for (const id of ohne) huelle.current.querySelector(`#${id}`)?.setAttribute('display', 'none');
    continueRender(warten);
  });

  return (
    <div
      ref={huelle}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        '--lauf': 'paused',
        '--t': `${sek ?? t}s`,
        ...style,
      }}
      dangerouslySetInnerHTML={inhalt}
    />
  );
}
