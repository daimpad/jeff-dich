import { AbsoluteFill, Easing, useVideoConfig } from 'remotion';
import { useFormat, useSekunde } from './format.js';

const WEICH = Easing.bezier(0.4, 0, 0.2, 1);
const mische = (a, b, u) => a + (b - a) * u;

/** Einstellung zur Zeit t: { x, y, hoehe } zwischen den beiden benachbarten Wegpunkten. */
export function einstellung(fahrt, t) {
  const naechster = fahrt.findIndex((p) => p.sek > t);
  if (naechster === 0) return fahrt[0];
  if (naechster < 0) return fahrt.at(-1);
  const [a, b] = [fahrt[naechster - 1], fahrt[naechster]];
  const anteil = (t - a.sek) / (b.sek - a.sek);
  const u = b.gleichmaessig ? anteil : WEICH(anteil);
  return {
    x: mische(a.x, b.x, u),
    y: mische(a.y, b.y, u),
    // Zoom im Verhältnis statt in Bildpunkten, sonst wirkt die Fahrt am Ende schneller
    hoehe: a.hoehe * (b.hoehe / a.hoehe) ** u,
  };
}

/**
 * Kamera über einer Szene von 1920 × 1080 Einheiten. Je Format eine eigene Fahrt:
 *
 *   <Kamera hoch={[{ sek: 0, x: 960, y: 540, hoehe: 1080 }, …]} quer={[…]}>
 *
 * x, y ist die Bildmitte, hoehe der sichtbare Ausschnitt in Einheiten der Szene. Am Rand der Szene
 * hält die Kamera an, es entsteht nie eine leere Fläche.
 */
export function Kamera({ hoch, quer, breite = 1920, hoehe = 1080, children }) {
  const bild = useVideoConfig();
  const t = useSekunde();
  const ziel = einstellung(useFormat() === 'hoch' ? hoch : quer, t);
  const zoom = Math.max(bild.height / ziel.hoehe, bild.height / hoehe, bild.width / breite);
  const [halbB, halbH] = [bild.width / zoom / 2, bild.height / zoom / 2];
  const x = Math.min(Math.max(ziel.x, halbB), breite - halbB);
  const y = Math.min(Math.max(ziel.y, halbH), hoehe - halbH);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          width: breite,
          height: hoehe,
          transformOrigin: '0 0',
          transform: `scale(${zoom}) translate(${halbB - x}px, ${halbH - y}px)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
}
