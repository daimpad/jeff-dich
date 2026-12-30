import { createContext, useContext } from 'react';
import { klemme } from '../danke-fuers-holz/helfer.jsx';
import { useFormat } from '../format.js';
import { Blick as Einstellung } from '../musikwettbewerb/bilder.jsx';
import { useLage } from '../weltstadt/lage.jsx';

/* Ein Bild, zwei Formate: Im Hochformat rücken alle zusammen, einzelne Teile stehen auf eigenen Plätzen. */

const Enge = createContext(null);

/**
 * Bildmitte und sichtbare Höhe; hoch: [x, y, hoehe], eng: [Faktor, Mitte], beides nur für das Hochformat.
 * Im Film fährt die Kamera langsam heran oder folgt der Schnittliste aus kamera.js.
 */
export const Blick = ({ x, y, hoehe, hoch, eng, children }) => {
  const istHoch = useFormat() === 'hoch';
  const { film, t, dauer, saetze, kamera } = useLage();
  const ruhe = istHoch ? (hoch ?? [x, y, Math.min(1080, hoehe * 1.9)]) : [x, y, hoehe];
  let [bx, by, bh] = ruhe;
  let fahrt;
  if (film) {
    // Satz k beginnt; geschnitten wird kurz davor
    const satz = (k) => (saetze[k]?.[3] ?? dauer) - 0.12;
    // Ausschnitt des ruhenden Bildes: Mitte in Anteilen seiner Breite und Höhe, Größe als Anteil; er bleibt innerhalb des Bildes
    const [rx, ry, rh] = ruhe;
    const rb = rh * (istHoch ? 9 / 16 : 16 / 9);
    const an = (u = 0.5, v = 0.5, f = 1) => {
      const halb = (w) => klemme((w - f / 2) / (1 - f || 1)) * (1 - f) + f / 2 - 0.5;
      return [rx + halb(u) * rb, ry + halb(v) * rh, rh * f];
    };
    const plan = kamera?.[istHoch ? 'hoch' : 'quer'] ?? kamera?.beide;
    const teile = plan?.(satz, an) ?? [[0, an()]];
    const jetzt = teile.findLast(([ab]) => t >= ab - 0.001) ?? teile[0];
    [, [bx, by, bh]] = jetzt;
    const [ab, , nach = [bx, by, bh * 0.94]] = jetzt;
    const ende = teile[teile.indexOf(jetzt) + 1]?.[0] ?? dauer;
    const bebt = kamera?.bebt?.(t) ?? 0;
    fahrt = [
      { sek: ab, x: bx, y: by + bebt, hoehe: bh },
      { sek: ende, x: nach[0], y: nach[1] + bebt, hoehe: nach[2], gleichmaessig: !kamera?.weich },
    ];
  }
  return (
    <Einstellung x={bx} y={by} hoehe={bh} fahrt={fahrt}>
      <Enge.Provider value={istHoch ? (eng ?? null) : null}>{children}</Enge.Provider>
    </Einstellung>
  );
};

/**
 * Macht einen Baustein formattauglich. hoch: geänderte Werte im Hochformat, etwa { x: 900, mass: 0.6 }, oder 'weg'.
 * Ohne eigenes x rückt er mit den anderen zusammen.
 */
export const imFormat = (Baustein) =>
  function ImFormat({ hoch, ...rest }) {
    const istHoch = useFormat() === 'hoch';
    const enge = useContext(Enge);
    if (istHoch && hoch === 'weg') return null;
    const werte = istHoch ? { ...rest, ...hoch } : rest;
    if (enge && typeof werte.x === 'number' && hoch?.x === undefined)
      werte.x = enge[1] + (werte.x - enge[1]) * enge[0];
    return (
      <Enge.Provider value={null}>
        <Baustein {...werte} />
      </Enge.Provider>
    );
  };

/** Alle Bausteine einer Datei auf einmal */
export const alleImFormat = (datei) =>
  Object.fromEntries(
    Object.entries(datei).map(([name, wert]) => [
      name,
      typeof wert === 'function' ? imFormat(wert) : wert,
    ]),
  );

/** Freie Zeichnung im Hochformat verschieben: um dx, dy, in der Größe mass (oder [Breite, Höhe]) um den Punkt um */
export const Versatz = ({ dx = 0, dy = 0, mass = 1, um = [0, 0], children }) => {
  const istHoch = useFormat() === 'hoch';
  return (
    <div
      style={
        istHoch
          ? {
              position: 'absolute',
              inset: 0,
              transformOrigin: `${um[0]}px ${um[1]}px`,
              transform: `translate(${dx}px, ${dy}px) scale(${[mass].flat().join(', ')})`,
            }
          : { position: 'absolute', inset: 0 }
      }
    >
      {children}
    </div>
  );
};

/** Leute im Hochformat: platz { name: [x, y] } nennt, wer wo steht (die anderen fehlen dann), sonst rücken alle zusammen */
export const leuteImFormat = (Leute) =>
  function LeuteImFormat({ hoch, liste, ...rest }) {
    const istHoch = useFormat() === 'hoch';
    const enge = useContext(Enge);
    if (istHoch && hoch === 'weg') return null;
    const { platz, pose, ...mehr } = (istHoch && hoch) || {};
    const plaetze = platz
      ? liste
          .filter(([n]) => platz[n])
          .map(([n, , , eigene, ...r]) => [n, ...platz[n], pose ?? eigene, ...r])
      : enge
        ? liste.map(([n, x, ...r]) => [n, enge[1] + (x - enge[1]) * enge[0], ...r])
        : liste;
    return (
      <Enge.Provider value={null}>
        <Leute {...rest} {...mehr} liste={plaetze} />
      </Enge.Provider>
    );
  };
