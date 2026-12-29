import { AbsoluteFill } from 'remotion';
import { DAUER, Film } from '../src/der-reifen/film.jsx';

// Erste bewegte Fassung zur Leitspur, noch nicht zur Veröffentlichung.
export const dauer = DAUER;

export function Clip() {
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Film />
    </AbsoluteFill>
  );
}
