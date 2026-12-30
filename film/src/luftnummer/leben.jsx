import { Muff } from '../Muff.jsx';
import { klemme } from '../danke-fuers-holz/helfer.jsx';
import { F as BasisF, Leute as BasisLeute } from '../musikwettbewerb/bilder.jsx';
import { mundBei } from '../../../shared/brand/figuren/rigs/mimik.js';
import { lebt, phase, useLage } from '../weltstadt/lage.jsx';

/* Im Film leben alle Figuren: Sie atmen, blinzeln, bewegen Mund, Kopf und Hände zur eigenen Stimme. Im Storyboard stehen sie still. */

/** Wer im Text wie heißt */
const NAME = {
  buergermeister: 'Bürgermeister',
  sparkassenleitung: 'Sparkassenleitung',
  oma: 'Oma',
  baecker: 'Bäcker',
  direktorin: 'Direktorin',
  altenpfleger: 'Altenpfleger',
  baeuerin: 'Bäuerin',
  'polizist-1': 'Polizist',
  feuerwehrfrau: 'Feuerwehrfrau',
  wirtin: 'Wirtin',
  lehrer: 'Lehrer',
  handwerkerin: 'Handwerkerin',
  bassistin: 'Bassistin',
  'crew-3': 'Crew-Kind',
  schlagzeuger: 'Schlagzeuger',
  saengerin: 'Sängerin',
  pinkfigur: 'pinkfigur',
};
export const KM = 'De biese Muff';
export const BM = 'De breide Muff';
export const ROCKER = { ricky: 'Ricky Ventil', vince: 'Vince Vakuum', slim: 'Slim Schlaff' };

/** Wert im Film zwischen den Sekunden von und bis weich von a nach b */
export const zug = (t, von, bis, a, b) => {
  const u = klemme((t - von) / (bis - von));
  return a + (b - a) * u * u * (3 - 2 * u);
};
/** still gilt im Storyboard, film(t, lage) im Film */
export const useImFilm = () => {
  const lage = useLage();
  return (still, film) => (lage.film ? film(lage.t, lage) : still);
};

const ARME = ['unterarm_links', 'unterarm_rechts', 'unterarm_nah', 'unterarm_fern'];
const haltung = (lage, n, blick, pose) => {
  if (!lage.film) return pose;
  const name = NAME[n];
  const spricht = name && lage.saetze.some((s) => s[1] === name);
  const lebendig = lebt(lage, n, blick, pose, spricht ? name : undefined);
  // Die Hände gehen beim Sprechen etwas mit
  const { t } = lage;
  const rede = spricht && lage.saetze.some((s) => s[1] === name && t > s[3] && t < s[4]) ? 1 : 0;
  const w = phase(n);
  const mit = 1.3 * Math.sin(t * 1.7 + w) + rede * 3.6 * Math.sin(t * 4.1 + w);
  for (const k of ARME) if (lebendig[k] !== undefined) lebendig[k] += mit;
  return lebendig;
};
export const F = ({ pose, blick = 'vorn', ...mehr }) => (
  <BasisF blick={blick} pose={haltung(useLage(), mehr.n, blick, pose)} {...mehr} />
);
export const Leute = ({ liste, blick = 'hinten', ...mehr }) => {
  const lage = useLage();
  // Wer nur zuhört, bewegt sich in Achtelsekunden, jede Figur zu eigener Zeit: kaum zu sehen und viel schneller gerechnet
  const ruhig = (n) =>
    lage.saetze.some((s) => s[1] === NAME[n])
      ? lage
      : { ...lage, t: (Math.floor(lage.t * 8 + phase(n)) - phase(n)) / 8 };
  return (
    <BasisLeute
      blick={blick}
      liste={liste.map(([n, x, y, pose, wohin, ...r]) => [
        n,
        x,
        y,
        haltung(ruhig(n), n, wohin ?? blick, pose),
        wohin,
        ...r,
      ])}
      {...mehr}
    />
  );
};

/** Mundbild der beiden Muffs von vorn */
const VORN = {
  muff: { a: 'laut_a', e: 'laut_e', o: 'laut_o', i: 'mund_i', u: 'mund_u', zu: 'mund_zu' },
  'breider-muff': {
    ...{ a: 'mund_a', e: 'mund_e', o: 'mund_o', i: 'mund_e', u: 'mund_u', zu: 'mund_zu' },
  },
};
/** Muff: atmet und spricht im Film, wenn er im laufenden Bild einen Satz hat */
export const MitMuff = ({ figur = 'muff', bild, tag, quetsch = 1, ...ort }) => {
  const { film, t, saetze, spur } = useLage();
  const wer = figur === 'muff' ? KM : BM;
  let zeigt = bild;
  let auf = 0;
  if (film && bild !== 'hinten' && saetze.some((s) => s[1] === wer)) {
    const m = mundBei(spur(wer), t);
    auf = Math.min(1, (m.auf ?? 0) * 1.5);
    const redet = saetze.some((s) => s[1] === wer && t > s[3] - 0.05 && t < s[4]);
    const seite = bild.match(/_(halb|seite)_(links|rechts)$/)?.[0];
    if (redet && seite) zeigt = auf > 0.3 ? `meckert${seite}` : bild;
    else if (redet) {
      const laute = VORN[figur];
      const rund = (m.rund ?? 0) > 0.35;
      zeigt =
        auf < 0.12
          ? laute.zu
          : rund
            ? auf > 0.4
              ? laute.o
              : laute.u
            : auf > 0.75
              ? laute.a
              : auf > 0.38
                ? laute.e
                : laute.i;
    }
    if (!redet || auf <= 0.3)
      zeigt = zeigt
        .replace('meckert', 'beleidigt')
        .replace(/^gaehnt/, 'gelangweilt')
        .replace(/^laut_./, 'mund_zu');
  }
  const atem = film ? 1 + 0.012 * Math.sin(t * 2.2 + figur.length) + 0.05 * auf : 1;
  return (
    <Muff figur={figur} bild={`${tag ? 'tag/' : ''}${zeigt}`} quetsch={quetsch * atem} {...ort} />
  );
};
