import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { baueElement } from '../../shared/brand/bibliothek/element.js';
import katalog from '../../shared/brand/bibliothek/katalog.json';
import { useSekunde } from './format.js';

/**
 * Element der Bibliothek, etwa name="uhu". x/y ist sein Standpunkt (bei hängenden Elementen die Aufhängung),
 * mass die Größe: 1 = wie gezeichnet. Weitere Angaben (bewegung, um, werte, ruhig, versatz, spiegeln) siehe
 * shared/brand/bibliothek/element.js. Der Zeitpunkt kommt aus dem Film, jedes Bild ist damit wiederholbar.
 */
export function Element({ name, zeit = 'nacht', x, y, mass = 1, ...optionen }) {
  const huelle = useRef(null);
  const element = useRef(null);
  const [markup, setMarkup] = useState(null);
  const [warten] = useState(() => delayRender(`Element ${name}`));
  const sekunde = useSekunde();
  const { box, datei } = katalog.elemente.find((e) => e.id === name) ?? {};
  if (!box) throw new Error(`Kein bewegliches Element „${name}“ in der Bibliothek`);

  useEffect(() => {
    fetch(staticFile(datei.replace('{zeit}', zeit)))
      .then((antwort) => {
        if (!antwort.ok) throw new Error(`Element ${name} fehlt`);
        return antwort.text();
      })
      .then(setMarkup)
      .catch(cancelRender);
  }, [name, datei, zeit]);

  const angaben = JSON.stringify(optionen);
  useLayoutEffect(() => {
    if (!markup) return;
    element.current = baueElement(markup, JSON.parse(angaben));
    element.current.root.style.height = '100%';
    huelle.current.replaceChildren(element.current.root);
  }, [markup, angaben]);

  useLayoutEffect(() => {
    if (!element.current) return;
    element.current.zeit(sekunde);
    continueRender(warten);
  });

  const [bx, by, b, h] = box;
  const links = optionen.spiegeln ? -(bx + b) : bx;
  return (
    <div
      ref={huelle}
      style={{
        position: 'absolute',
        left: x + links * mass,
        top: y + by * mass,
        width: b * mass,
        height: h * mass,
      }}
    />
  );
}
