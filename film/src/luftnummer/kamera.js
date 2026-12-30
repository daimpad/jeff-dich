/* Kamera im Film, je Bild (Nummer wie in SZENEN, ab 0): Schnitte und Fahrten, für jedes Format eigene.
   Ein Eintrag: [ab Sekunde, Ausschnitt, Ziel der Fahrt]. an(u, v, f) nennt den Ausschnitt: Mitte und Größe in Anteilen des ruhenden
   Bildes; satz(k) ist der Beginn des k-ten Satzes. Ohne Eintrag fährt die Kamera langsam heran. */
/** Erschütterung durch einen Schlag bei ab Sekunden */
const schlag = (ab, stark) => (t) =>
  t < ab ? 0 : stark * Math.sin((t - ab) * 60) * Math.exp(-(t - ab) * 5);

export const KAMERA = {
  0: { beide: (_, an) => [[0, an(), an(0.5, 0.52, 0.86)]] },
  1: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.125, 0.35, 0.55)],
      [satz(2), an(0.54, 0.45, 0.55)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.1, 0.52, 0.6)],
      [satz(2), an(0.5, 0.52, 0.62)],
    ],
  },
  3: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.88, 0.5, 0.58)],
      [satz(2), an(0.16, 0.3, 0.58)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.9, 0.45, 0.6)],
      [satz(2), an(0.15, 0.36, 0.6)],
    ],
  },
  5: {
    quer: (satz, an) => [
      [0, an()],
      [2.7, an(0.2, 0.42, 0.6)],
      [satz(1), an(0.8, 0.5, 0.6)],
    ],
    hoch: (satz, an) => [
      [0, an(0.1, 0.4, 0.62)],
      [satz(1), an(0.9, 0.48, 0.62)],
    ],
  },
  7: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.68, 0.75, 0.45)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.7, 0.85, 0.5)],
    ],
  },
  8: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.68, 0.45, 0.72)],
      [satz(2), an(0.25, 0.5, 0.66)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.58, 0.62, 0.62)],
      [satz(2), an(0.35, 0.83, 0.6)],
    ],
  },
  9: {
    quer: (_, an) => [[0, an(), an(0.45, 0.42, 0.65)]],
    hoch: (_, an) => [[0, an(), an(0.45, 0.52, 0.72)]],
  },
  11: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.2, 0.35, 0.68)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.17, 0.32, 0.65)],
    ],
  },
  12: {
    quer: (satz, an) => [
      [0, an(0.38, 0.5, 0.9)],
      [satz(1), an(0.88, 0.4, 0.7)],
      [satz(2), an(0.37, 0.55, 0.72)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.55, 0.5, 0.66)],
      [satz(2), an(0.43, 0.72, 0.75)],
    ],
  },
  13: {
    quer: (satz, an) => [
      [0, an(0.85, 0.5, 0.7)],
      [satz(1), an(), an(0.27, 0.5, 0.68)],
    ],
    hoch: (satz, an) => [
      [0, an(0.55, 0.55, 0.72)],
      [satz(1), an(), an(0.4, 0.72, 0.7)],
    ],
    bebt: schlag(5.5, 2.5),
  },
  14: {
    quer: (satz, an) => [
      [0, an()],
      [1.3, an(0.42, 0.85, 0.36)],
      [satz(1), an(0.7, 0.85, 0.36)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [1.3, an(0.2, 0.9, 0.5)],
      [satz(1), an(0.75, 0.87, 0.5)],
    ],
  },
  16: { bebt: (t) => 2.2 * Math.sin(t * 47) * Math.min(1, t / 3) },
  17: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.2, 0.6, 0.42)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(0), an(0.73, 0.62, 0.5)],
      [satz(1), an(0.22, 0.7, 0.5)],
    ],
  },
  20: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.72, 0.6, 0.5)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.88, 0.55, 0.5)],
    ],
  },
  22: { hoch: (_, an) => [[0, an(0.5, 0.8, 0.8)]] },
  23: {
    quer: (satz, an) => [
      [0, an()],
      [satz(0), an(0.49, 0.3, 0.42)],
      [satz(1), an(0.14, 0.26, 0.36)],
      [satz(2), an(0.88, 0.24, 0.36)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(0), an(0.48, 0.6, 0.52)],
      [satz(1), an(0.15, 0.15, 0.45)],
      [satz(2), an(0.88, 0.15, 0.45)],
    ],
  },
  24: {
    weich: true,
    quer: (_, an) => [[0, an(0.75, 0.3, 0.72), an(0.52, 0.6, 0.68)]],
    hoch: (_, an) => [[0, an(0.4, 0.2, 0.7), an(0.6, 0.55, 0.7)]],
  },
  25: { hoch: (_, an) => [[0, an(0.5, 0.72, 0.72)]] },
  29: {
    quer: (_, an) => [
      [0, an()],
      [2.3, an(0.38, 0.75, 0.4)],
    ],
    hoch: (_, an) => [
      [0, an()],
      [2.3, an(0.43, 0.9, 0.5)],
    ],
  },
  30: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.55, 0.42, 0.75)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.55, 0.6, 0.62)],
    ],
  },
  33: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.78, 0.25, 0.5)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.95, 0.35, 0.55)],
    ],
  },
  34: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.27, 0.45, 0.5)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.17, 0.58, 0.5)],
    ],
  },
  35: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.12, 0.45, 0.55)],
      [satz(2), an(0.46, 0.45, 0.7)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.2, 0.55, 0.55)],
      [satz(2), an(0.6, 0.6, 0.75)],
    ],
  },
  37: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.17, 0.35, 0.55)],
      [satz(2), an(0.85, 0.6, 0.55)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.2, 0.35, 0.55)],
      [satz(2), an(0.8, 0.5, 0.55)],
    ],
  },
  39: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.82, 0.2, 0.5)],
      [satz(2), an(0.45, 0.45, 0.5)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.82, 0.4, 0.5)],
      [satz(2), an(0.45, 0.5, 0.5)],
    ],
  },
  40: { hoch: (_, an) => [[0, an(0.5, 0.8, 0.85)]] },
  48: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.72, 0.9, 0.4)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.8, 0.9, 0.45)],
    ],
  },
  50: {
    quer: (satz, an) => [
      [0, an()],
      [satz(2), an(0.35, 0.6, 0.6)],
      [satz(3), an()],
      [satz(4), an(0.75, 0.7, 0.55)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(2), an(0.25, 0.7, 0.55)],
      [satz(3), an()],
      [satz(4), an(0.7, 0.85, 0.5)],
    ],
  },
  52: { hoch: (_, an) => [[0, an(0.5, 0.35, 0.72)]] },
  58: { bebt: schlag(0, 6) },
  59: { bebt: schlag(0, 14) },
  60: { bebt: (t) => schlag(0, 14)(t) + schlag(0.6, 26)(t) },
  61: {
    quer: (_, an) => [[0, an(), an(0.25, 0.5, 0.62)]],
    hoch: (_, an) => [[0, an(), an(0.25, 0.45, 0.7)]],
  },
  65: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.77, 0.5, 0.6)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.82, 0.55, 0.6)],
    ],
  },
  68: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.7, 0.75, 0.5)],
    ],
    hoch: (satz, an) => [
      [0, an()],
      [satz(1), an(0.7, 0.8, 0.5)],
    ],
  },
  72: {
    quer: (satz, an) => [
      [0, an()],
      [satz(1), an(0.78, 0.45, 0.55)],
      [satz(2), an(0.3, 0.45, 0.62)],
    ],
    hoch: (satz, an) => [
      [0, an(0.4, 0.75, 0.62)],
      [satz(1), an(0.85, 0.75, 0.5)],
      [satz(2), an(0.4, 0.75, 0.62)],
    ],
  },
  73: { hoch: (_, an) => [[0, an(0.4, 0.75, 0.82)]] },
  '4-einschub': {
    quer: (satz, an) => [
      [0, an(0.24, 0.35, 0.55)],
      [satz(3), an(0.51, 0.35, 0.55)],
      [satz(4), an(0.78, 0.35, 0.55)],
    ],
    hoch: (satz, an) => [
      [0, an(0.17, 0.6, 0.56)],
      [satz(3), an(0.51, 0.6, 0.56)],
      [satz(4), an(0.86, 0.6, 0.56)],
    ],
  },
};
