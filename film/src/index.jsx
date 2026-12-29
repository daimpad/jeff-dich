import { Composition, registerRoot } from 'remotion';
import { FORMATE } from './format.js';
import './schrift.js';

// Jede Datei in clips/ exportiert { dauer, Clip } und erscheint hier von selbst in beiden Formaten.
const dateien = require.context('../clips', false, /\.jsx$/);

const Filme = () =>
  dateien.keys().flatMap((datei) => {
    const { dauer, Clip } = dateien(datei);
    const id = datei.replace(/^\.\/|\.jsx$/g, '');
    return Object.entries(FORMATE).map(([format, { width, height }]) => (
      <Composition
        key={`${id}-${format}`}
        id={`${id}-${format}`}
        component={Clip}
        width={width}
        height={height}
        fps={30}
        durationInFrames={Math.round(dauer * 30)}
      />
    ));
  });

registerRoot(Filme);
