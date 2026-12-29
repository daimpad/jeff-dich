import { AbsoluteFill } from 'remotion';
import { RutscheNah } from '../src/klo-vier/bilder.jsx';
import { useSekunde } from '../src/format.js';

// Bewegungsprobe zu „Klo vier ist Lissabon“: Fluss im Rohr. Kein Clip zum Veröffentlichen.
export const dauer = 6;

export function Clip() {
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <RutscheNah zeit={useSekunde()} />
    </AbsoluteFill>
  );
}
