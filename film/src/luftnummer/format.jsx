import { createContext, useContext } from 'react';
import { useFormat } from '../format.js';
import { Blick as Einstellung } from '../musikwettbewerb/bilder.jsx';

/* Ein Bild, zwei Formate: Im Hochformat rücken alle zusammen, einzelne Teile stehen auf eigenen Plätzen. */

const Enge = createContext(null);

/** Bildmitte und sichtbare Höhe; hoch: [x, y, hoehe], eng: [Faktor, Mitte], beides nur für das Hochformat */
export const Blick = ({ x, y, hoehe, hoch, eng, children }) => {
  const istHoch = useFormat() === 'hoch';
  const [bx, by, bh] = istHoch ? (hoch ?? [x, y, Math.min(1080, hoehe * 1.9)]) : [x, y, hoehe];
  return (
    <Einstellung x={bx} y={by} hoehe={bh}>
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
