import { createContext, useContext } from 'react';
import { useFormat, useSekunde } from '../format.js';
import { Kamera } from '../Kamera.jsx';
import { klemme, stufe } from '../danke-fuers-holz/helfer.jsx';

/* Bewegung in den Einstellungen: alles aus der Sekunde seit Beginn der Einstellung gerechnet */

/**
 * saetze: [{ wer, von, bis, echt }] der laufenden Einstellung, mal: Durchgang bei wiederkehrenden Bildern.
 * papier: im Scherenschnitt { t, saetze: [[wer, Text, von, bis]], zoom } auf der Uhr des Films; das Bild steht, nur der Mund läuft.
 */
export const Spiel = createContext({ saetze: [], mal: 3 });

const SILBE = 0.19;

/** Kennung der Figur, die als erster Gast in die Vier geht und in Lissabon landet */
export const GAST = 'buerger-1';

/** t: Sekunde, mal: Durchgang, spricht(wer): kommt zu Wort?, mund(wer): Öffnung 0 bis 1, satz(i): Beginn des Satzes i */
export function useSpiel() {
  const { saetze: geplant, mal, papier } = useContext(Spiel);
  const sekunde = useSekunde();
  // Im Scherenschnitt zählt für den Mund die Uhr des Films, für alles andere die des Bildes
  const saetze = papier ? papier.saetze.map(([wer, , von, bis]) => ({ wer, von, bis })) : geplant;
  const uhr = papier ? papier.t : sekunde;
  return {
    t: sekunde,
    uhr,
    papier,
    mal,
    spricht: (wer) => saetze.some((s) => s.wer === wer),
    mund: (wer) => {
      const s = saetze.find((a) => a.wer === wer && uhr >= a.von && uhr < a.bis);
      if (!s) return 0;
      const n = Math.max(1, Math.round((s.echt ?? s.bis - s.von) / SILBE));
      const u = ((uhr - s.von) / (s.bis - s.von)) * n;
      // Silben sind verschieden stark, sonst klappert der Mund wie ein Metronom
      return Math.abs(Math.sin(u * Math.PI)) ** 0.7 * (0.72 + 0.28 * Math.sin(Math.floor(u) * 2.4));
    },
    satz: (i) => geplant[i]?.von ?? 0,
  };
}

/** Wegpunkte [Sekunde, x, y, Höhe, Schnitt?]; mit Schnitt springt die Kamera statt zu fahren */
const wege = (punkte) =>
  punkte.flatMap(([sek, x, y, hoehe, schnitt], i) => {
    const punkt = { sek, x, y, hoehe };
    if (!schnitt || !i) return [punkt];
    const [, vx, vy, vh] = punkte[i - 1];
    return [{ sek: sek - 0.001, x: vx, y: vy, hoehe: vh }, punkt];
  });

/** Fester Ausschnitt { quer, hoch } je [x, y, Höhe]; steht er bereit, ersetzt er die Fahrt des Bildes */
export const Ausschnitt = createContext(null);

/** Kamerafahrt je Format */
export const Fahrt = ({ quer, hoch, children }) => {
  const fest = useContext(Ausschnitt);
  return (
    <Kamera
      quer={wege(fest ? [[0, ...fest.quer]] : quer)}
      hoch={wege(fest ? [[0, ...fest.hoch]] : hoch)}
    >
      {children}
    </Kamera>
  );
};
export const useHoch = () => useFormat() === 'hoch';

/** Sprung aus dem Stand: Höhe über dem Boden */
export const huepf = (alter, dauer, hoehe) =>
  alter <= 0 || alter >= dauer ? 0 : 4 * hoehe * (alter / dauer) * (1 - alter / dauer);
/** Fall auf den Boden mit kleinem Nachfedern: Höhe und Stauchung */
export const fall = (alter, von, dauer = 0.4) => {
  if (alter < 0) return { hoch: von, quetsch: 1.12 };
  if (alter < dauer) return { hoch: von * (1 - (alter / dauer) ** 2), quetsch: 1.12 };
  const a = alter - dauer;
  return {
    hoch: huepf(a, 0.24, von * 0.05),
    quetsch: 1 - 0.34 * Math.exp(-a * 7) * Math.cos(a * 17),
  };
};
/** Tür: 0 zu, 1 ganz offen, schwingt am Ende etwas nach */
export const tuer = (t, ab, dauer = 0.35) => {
  if (t <= ab) return 0;
  const u = klemme((t - ab) / dauer);
  const a = t - ab - dauer;
  return u < 1 ? u * u * (3 - 2 * u) : 1 - 0.07 * Math.exp(-a * 5) * Math.sin(a * 13);
};
export const tuerZu = (t, ab, dauer = 0.25) => 1 - stufe(t, ab, ab + dauer);

const zahl = (n) => [...n].reduce((s, z) => (s * 31 + z.charCodeAt(0)) % 997, 7) / 100;

/**
 * Haltung lebendig: Atem im Kopf, Lidschlag, Arme, die nicht einfrieren, und der Mund beim Sprechen.
 * mund: Öffnung 0 bis 1, spricht: hat Text in dieser Einstellung und schließt deshalb den Mund dazwischen.
 */
export function lebt(n, pose = {}, t, mund = 0, spricht = false) {
  const p = { ...pose };
  const h = zahl(n);
  p.kopf = (p.kopf ?? 0) + 1.7 * Math.sin(t * 1.5 + h) + 2.4 * mund;
  for (const seite of ['links', 'rechts', 'nah', 'fern']) {
    const [ober, unter] = [`oberarm_${seite}`, `unterarm_${seite}`];
    if (p[ober] === undefined) continue;
    // Erhobene Arme winken, klatschende Hände schlagen, alle anderen wiegen nur
    if (p[ober] > 85) p[unter] += 13 * Math.sin(t * 7.5 + h);
    else if (p[unter] < -115) p[unter] += 9 * Math.sin(t * 15 + h);
    else p[ober] += 1.6 * Math.sin(t * 1.9 + h);
  }
  const g = { ...p.gesicht };
  if (spricht) {
    g.auf = 0.05 + 0.62 * mund;
    g.rund = 0.35 * (0.5 + 0.5 * Math.sin(t * 9));
    g.zaehne = 0.5 * mund;
  }
  if ((t * 0.36 + h) % 1 < 0.04) g.lid = 1;
  p.gesicht = g;
  return p;
}
