import { Muff } from '../Muff.jsx';
import { useSpiel } from './spiel.jsx';

export const KM = 'Der böse Muff';
export const BM = 'De breide Muff';
const LAUTE = {
  [KM]: ['mund_i', 'mund_u', 'mund_n', 'laut_a'],
  [BM]: ['mund_a', 'mund_o', 'mund_e'],
};
/** Muff mit Atem; zu: Miene zwischen den Silben, laute: Mundbilder von vorn; spricht er, wechselt der Mund je Silbe zwischen offen und zu, und der Körper geht mit */
const Wolle = ({ wer, bild, tag = true, quetsch = 1, zu, laute = LAUTE[wer], ...ort }) => {
  const { t, mund } = useSpiel();
  const m = mund(wer);
  let name = bild;
  if (m > 0) {
    const [, blick] = bild.match(/^[a-z_]+?_(vorn|halb_\w+|seite_\w+)$/);
    const auf = m > 0.42;
    if (blick === 'vorn')
      name = auf ? laute[Math.floor(t / 0.19) % laute.length] : zu ? `${zu}_vorn` : 'mund_zu';
    else name = `${auf ? 'meckert' : (zu ?? 'gelangweilt')}_${blick}`;
  }
  const atem = 0.018 * Math.sin(t * (wer === KM ? 3.4 : 1.7));
  return (
    <Muff bild={`${tag ? 'tag/' : ''}${name}`} quetsch={quetsch * (1 + atem + 0.05 * m)} {...ort} />
  );
};
export const Klein = (ort) => <Wolle wer={KM} mass={0.34} {...ort} />;
export const Breit = (ort) => <Wolle wer={BM} figur="breider-muff" mass={0.42} {...ort} />;
