import { AbsoluteFill } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { RundeZwei } from '../src/musikwettbewerb/runde-zwei.jsx';
import { SCHNITT, ZEILEN } from '../src/musikwettbewerb/zeiten-runde-zwei.js';

// „Musikwettbewerb“, Runde zwei: erste Szene in Bewegung. Arbeitsstand, Ablauf und Zeiten in zeiten-runde-zwei.js.
export const dauer = SCHNITT.ende;

export function Clip() {
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      <RundeZwei />
      <Untertitel zeilen={ZEILEN} hochAb={170} />
    </AbsoluteFill>
  );
}
