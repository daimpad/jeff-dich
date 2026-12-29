import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import {
  BREITE_VORN,
  MASSE,
  STANDLINIE,
  setzeAutoproll,
} from '../../shared/brand/figuren/autoprolls/steuerung.js';
import { beleuchte, lichtFuer } from '../../shared/brand/figuren/szenenlicht.js';
import { EINHEITEN } from './Figur.jsx';
import { useSekunde } from './format.js';

/**
 * Fahrzeug mit Leuten: kompaktwagen, limousine, mofafahrer, rollerriese, rollerwinzling.
 * x ist die Mitte zwischen den Achsen, y die Standlinie der Räder. hoehe ist die Größe einer Figur in derselben Szene,
 * damit Fahrzeuge und Figuren zueinander passen. Die Räder drehen sich mit x, ohne zu rutschen.
 * ansicht: seite, front oder ruecken; von vorn und hinten gibt strecke den Weg an, der die Räder dreht.
 * farbe, besetzung, lichter und stimmung: Varianten, siehe steuerung.js.
 * licht: Name der Umgebung, wie bei Figur. versatz: Sekunden, gegen den Gleichschritt mehrerer Fahrzeuge.
 */
export function Autoproll({
  name,
  x,
  y,
  hoehe = 560,
  nach = 'links',
  licht,
  versatz = 0,
  ansicht = 'seite',
  strecke,
  ...varianten
}) {
  const id = `proll${useId().replace(/\W/g, '')}`;
  const huelle = useRef(null);
  const [svg, setSvg] = useState(null);
  const [warten] = useState(() => delayRender(`Autoproll ${name}`));
  const t = useSekunde();
  const mass = hoehe / EINHEITEN;
  const seitlich = ansicht === 'seite';
  const mitte = seitlich ? MASSE[name].mitte : 400;
  const halb = seitlich ? MASSE[name].breite : BREITE_VORN[name];
  const datei = seitlich ? name : `${name}_${ansicht}`;
  const gespiegelt = nach === 'rechts';

  useEffect(() => {
    fetch(staticFile(`figuren/autoprolls/${datei}.svg`))
      .then((antwort) => {
        if (!antwort.ok) throw new Error(`Autoproll ${name} fehlt`);
        return antwort.text();
      })
      // Kennungen je Fahrzeug eindeutig machen, mehrere stehen im selben Dokument
      .then((text) =>
        setSvg(
          text
            .replace(/id="(karosserie[^"]*|innenraum)"/g, `id="${id}-$1"`)
            .replace(/url\(#(karosserie[^)]*|innenraum)\)/g, `url(#${id}-$1)`),
        ),
      )
      .catch(cancelRender);
  }, [name, datei, id]);

  const inhalt = useMemo(() => ({ __html: svg ?? '' }), [svg]);

  useLayoutEffect(() => {
    if (!svg) return;
    const bild = huelle.current.querySelector('svg');
    const [vx, vy, vb, vh] = bild.getAttribute('viewBox').split(' ').map(Number);
    bild.style.cssText = `position:absolute;overflow:visible;left:${(vx - mitte) * mass}px;top:${(vy - STANDLINIE) * mass}px;width:${vb * mass}px;height:${vh * mass}px`;
    setzeAutoproll(bild, t + versatz, {
      strecke: (strecke ?? (gespiegelt ? 1 : -1) * x) / mass,
      ...varianten,
    });
    if (licht) {
      const { richtung, farbe } = lichtFuer(licht, x, y - hoehe * 0.4);
      beleuchte(
        bild,
        { richtung: [gespiegelt ? -richtung[0] : richtung[0], richtung[1]], farbe },
        id,
      );
    }
    continueRender(warten);
  });

  const breite = halb * mass;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: gespiegelt ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg style={{ position: 'absolute', overflow: 'visible' }} width={1} height={1}>
        <path
          fill="#080D12"
          fillOpacity={0.45}
          d={`M${-breite} 0L${-breite * 0.8} ${-14 * mass}L${breite * 0.8} ${-14 * mass}L${breite} 0L${breite * 0.85} ${20 * mass}L${-breite * 0.85} ${20 * mass}Z`}
        />
      </svg>
      <div ref={huelle} dangerouslySetInnerHTML={inhalt} />
    </div>
  );
}
