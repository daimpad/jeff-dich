import { Img, staticFile } from 'remotion';

/** Szene aus shared/brand/umgebungen, etwa name="vulkaneifel_tag" oder "landschaften/maar_nacht". */
export const Umgebung = ({ name }) => (
  <Img
    src={staticFile(`umgebungen/${name}.svg`)}
    style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }}
  />
);
