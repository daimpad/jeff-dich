import { AbsoluteFill } from 'remotion';
import { BILDER } from '../src/klo-vier/bilder.jsx';
import { Standbild } from '../src/klo-vier/film.jsx';
import { useSekunde } from '../src/format.js';

// Storyboard: je Sekunde ein Standbild. Kein Clip zum Veröffentlichen.
export const dauer = BILDER.length;

export function Clip() {
  const Bild = BILDER[Math.min(BILDER.length - 1, Math.floor(useSekunde()))];
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Standbild Bild={Bild} />
    </AbsoluteFill>
  );
}
