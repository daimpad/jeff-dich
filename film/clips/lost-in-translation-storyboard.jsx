import { AbsoluteFill } from 'remotion';
import { BILDER } from '../src/lost-in-translation/bilder.jsx';
import { useSekunde } from '../src/format.js';

// Storyboard: je Sekunde ein Standbild. Kein Clip zum Veröffentlichen.
export const dauer = BILDER.length;

export function Clip() {
  const Bild = BILDER[Math.min(BILDER.length - 1, Math.floor(useSekunde()))];
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <Bild />
    </AbsoluteFill>
  );
}
