import { AbsoluteFill } from 'remotion';
import { BILDER } from '../src/grosse-integration/bilder.jsx';
import { useSekunde } from '../src/format.js';

// Storyboard: je Sekunde ein Standbild. Kein Clip zum Veröffentlichen.
export const dauer = BILDER.length;

export function Clip() {
  const nummer = Math.min(BILDER.length - 1, Math.floor(useSekunde()));
  const Bild = BILDER[nummer];
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      {/* key: Jedes Bild lädt seine Figuren neu */}
      <Bild key={nummer} />
    </AbsoluteFill>
  );
}
