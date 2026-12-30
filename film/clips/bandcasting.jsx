import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Untertitel } from '../src/Untertitel.jsx';
import { BILDER } from '../src/bandcasting/bilder.jsx';
import { Nummer } from '../src/bandcasting/leben.jsx';
import { DAUER, SAETZE } from '../src/bandcasting/zeiten.js';
import { useSekunde } from '../src/format.js';
import { MitLage } from '../src/weltstadt/lage.jsx';

// „Bandcasting“ im Quer- und im Hochformat. Der Ton liegt nicht im Repo (npm run film -- bandcasting quer --ton=…).
const AB = DAUER.map((_, i) => DAUER.slice(0, i).reduce((s, d) => s + d, 0));
export const dauer = AB.at(-1) + DAUER.at(-1);

/** Lange Sätze in Stücke teilen: zuerst an den Satzenden, dann am Komma oder Wort nahe der Mitte */
const LANG = 62;
const halbiert = (text) => {
  if (text.length <= LANG) return [text];
  const mitte = text.length / 2;
  const kosten = (i) => Math.abs(i - mitte) - (text[i - 1] === ',' ? 14 : 0);
  const luecken = [...text].flatMap((z, i) => (z === ' ' ? [i] : []));
  const i = luecken.reduce((a, b) => (kosten(b) < kosten(a) ? b : a));
  return [...halbiert(text.slice(0, i)), ...halbiert(text.slice(i + 1))];
};
const stuecke = (text) =>
  text
    .split(/(?<=[.!?]) (?=\S)/)
    .reduce((teile, satz) => {
      const letzter = teile.at(-1);
      if (letzter && letzter.length + satz.length < LANG)
        return [...teile.slice(0, -1), `${letzter} ${satz}`];
      return [...teile, satz];
    }, [])
    .flatMap(halbiert);
const zeilen = SAETZE.flatMap(([bild, , text, von, bis]) => {
  const teile = stuecke(text);
  const ab = (i) => von + ((bis - von) * teile.slice(0, i).join(' ').length) / text.length;
  return teile.map((teil, i) => ({
    text: teil,
    von: AB[bild - 1] + ab(i) - 0.05,
    bis:
      AB[bild - 1] +
      (i < teile.length - 1 ? ab(i + 1) - 0.05 : Math.min(bis + 0.3, DAUER[bild - 1])),
  }));
});
const JE_BILD = DAUER.map((_, i) => SAETZE.filter(([bild]) => bild === i + 1));

function Einstellung({ i }) {
  const Bild = BILDER[i];
  return (
    <Nummer.Provider value={i}>
      <MitLage t={useSekunde()} dauer={DAUER[i]} saetze={JE_BILD[i]}>
        <Bild />
      </MitLage>
    </Nummer.Provider>
  );
}

export function Clip() {
  const { fps } = useVideoConfig();
  const bild = (s) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ background: '#0b1113' }}>
      {DAUER.map((d, i) => (
        <Sequence
          key={i}
          layout="none"
          from={bild(AB[i])}
          durationInFrames={bild(AB[i] + d) - bild(AB[i])}
        >
          <Einstellung i={i} />
        </Sequence>
      ))}
      <Untertitel zeilen={zeilen} />
    </AbsoluteFill>
  );
}
