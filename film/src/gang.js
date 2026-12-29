import { gehen } from '../../shared/brand/figuren/rigs/steuerung.js';

// Weg je Gangzyklus (zwei Schritte) im Verhältnis zur Figurhöhe, an den Rigs gemessen
const WEG_JE_ZYKLUS = 850 / 1160;

/**
 * Gang von einem Punkt zum anderen in der Seitenansicht. Das Schritttempo richtet sich nach dem Weg,
 * damit die Füße nicht über den Boden rutschen. Liefert x, nach und pose für <Figur>.
 *
 *   <Figur name="saengerin" y={1050} {...gang(t, { von: 1700, bis: 900, start: 0, ende: 4 })} />
 */
export function gang(t, { von, bis, start, ende, hoehe = 560, danach = {} }) {
  const nach = bis < von ? 'links' : 'rechts';
  const u = Math.min(Math.max((t - start) / (ende - start), 0), 1);
  if (u === 1) return { x: bis, nach, pose: danach, hoehe };
  // Auf halbe Schritte gerundet und bei geschlossenen Füßen begonnen, damit Anfang und Ende stimmen
  const zyklen = Math.max(1, Math.round((Math.abs(bis - von) / (WEG_JE_ZYKLUS * hoehe)) * 2)) / 2;
  const phase = u * zyklen;
  // Halb gleichmäßig, halb am Standfuß ausgerichtet: weder Rutschen noch Rucken
  const weg = phase + Math.sin(4 * Math.PI * phase) / (12 * Math.PI);
  return {
    x: von + ((bis - von) * weg) / zyklen,
    nach,
    pose: gehen(phase % 1),
    hoehe,
  };
}
