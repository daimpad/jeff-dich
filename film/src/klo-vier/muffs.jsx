import { Muff } from '../Muff.jsx';
import { Wurf, muffmund } from './papier.jsx';
import { useSpiel } from './spiel.jsx';

export const KM = 'De biese Muff';
export const BM = 'De breide Muff';
const LAUTE = {
  [KM]: ['mund_i', 'mund_u', 'mund_n', 'laut_a'],
  [BM]: ['mund_a', 'mund_o', 'mund_e'],
};
/** Im Scherenschnitt: Mundbild von vorn je Mundform, die halben Ansichten schneidet papierdateien.mjs dazu */
const PAPIER = {
  [KM]: { weit: 'laut_a', breit: 'mund_i', rund: 'mund_u', klein: 'mund_n' },
  [BM]: { weit: 'mund_a', breit: 'mund_e', rund: 'mund_o', klein: 'mund_u' },
};
/** Muff mit Atem; zu: Miene zwischen den Silben, laute: Mundbilder von vorn; spricht er, wechselt der Mund je Silbe zwischen offen und zu, und der Körper geht mit */
const Wolle = ({ wer, bild, tag = true, quetsch = 1, zu, laute = LAUTE[wer], ...ort }) => {
  const { uhr: t, mund, papier } = useSpiel();
  const m = mund(wer);
  const form = papier && !zu && muffmund(wer, papier);
  let name = bild;
  if (m > 0) {
    const [, blick] = bild.match(/^[a-z_]+?_(vorn|halb_\w+|seite_\w+)$/);
    const auf = m > 0.42;
    if (form) name = blick === 'vorn' ? PAPIER[wer][form] : `meckert-${form}_${blick}`;
    else if (papier && !zu) name = blick === 'vorn' ? 'mund_zu' : `meckert-zu_${blick}`;
    else if (blick === 'vorn')
      name = auf ? laute[Math.floor(t / 0.19) % laute.length] : zu ? `${zu}_vorn` : 'mund_zu';
    else name = `${auf ? 'meckert' : (zu ?? 'gelangweilt')}_${blick}`;
  }
  const atem = 0.018 * Math.sin(t * (wer === KM ? 3.4 : 1.7));
  const muff = (
    <Muff bild={`${tag ? 'tag/' : ''}${name}`} quetsch={quetsch * (1 + atem + 0.05 * m)} {...ort} />
  );
  return papier ? <Wurf zoom={papier.zoom}>{muff}</Wurf> : muff;
};
export const Klein = (ort) => <Wolle wer={KM} mass={0.34} {...ort} />;
export const Breit = (ort) => <Wolle wer={BM} figur="breider-muff" mass={0.42} {...ort} />;
