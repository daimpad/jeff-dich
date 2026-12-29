import { Abspann, abspannDauer } from '../src/abspann/Abspann.jsx';

// Platzhalter, bis Namen und Funktionen feststehen. Länge und Kommentare des Muffs passen sich der Liste an.
const BESETZUNG = Array.from({ length: 5 }, () => ({
  rolle: 'Funktion im Film',
  name: 'Vorname Nachname',
}));

export const dauer = abspannDauer(BESETZUNG);
export const Clip = () => <Abspann besetzung={BESETZUNG} />;
