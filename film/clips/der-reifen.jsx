import { AbsoluteFill } from 'remotion';
import { DAUER, Film } from '../src/der-reifen/film.jsx';

// Endgültige Fassung: Zeiten und Schnitte folgen den aufgenommenen Stimmen.
export const dauer = DAUER;

export function Clip() {
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Film />
    </AbsoluteFill>
  );
}
