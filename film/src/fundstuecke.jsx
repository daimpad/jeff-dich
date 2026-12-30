import { Element } from './Element.jsx';

/* Fundstücke: sinnlose Dinge, die auf leeren Flächen herumliegen (REGELN.md, Abschnitt 3). Gezeichnet sind sie in der Bibliothek,
   hier liegen sie auf dem Boden der Szene. Jedes Stück liegt mit der Mitte auf x/y und ist bei mass 1 rund 200 Einheiten breit.
   dreh in Grad, hell = Helligkeit der Szene (1 = volles Tageslicht), flach = Verkürzung am Boden (1 = von oben gesehen). */
const STUECKE = {
  fischgraete: {
    flach: 0.74,
    schatten: 'M-104 -4Q-84 -36 -52 -30L64 -10L106 -34L98 0L108 30L64 10L-50 32Q-88 32 -104 -4Z',
  },
  klopapier: {
    flach: 1,
    schatten: 'M-150 24Q-100 6 -60 16L40 30Q74 30 88 6Q84 34 58 40L-40 42Q-110 28 -150 32Z',
  },
  tampon: { flach: 0.86, schatten: 'M-86 -18Q-70 -30 34 -24L42 20Q-60 28 -84 16Z' },
  'code-zettel': { flach: 0.62, schatten: 'M-110 -66L98 -72L112 64L-100 74Z' },
  kassette: { flach: 0.68, schatten: 'M-92 -58L84 -64L96 50L-84 58Z' },
  badelatschen: {
    flach: 0.7,
    schatten:
      'M-110 0C-112 -30 -84 -44 -50 -38L30 -52C76 -62 112 -36 112 0C112 36 80 58 36 50L-52 38C-90 42 -110 26 -110 0Z',
  },
  gummihuhn: {
    flach: 0.84,
    schatten:
      'M-150 -14Q-120 -36 -84 -14L-30 -8Q10 -44 62 -24L150 -30L156 22L60 34Q0 44 -34 12L-120 22Z',
  },
  ente: {
    flach: 1,
    groesse: 1.25,
    versatz: [0, 0],
    schatten: 'M-68 -7C-40 -17 60 -17 86 -6C96 2 60 12 8 12C-44 12 -80 2 -68 -7Z',
  },
};

export function Fundstueck({ name, x, y, mass = 1, dreh = 0, hell = 1, flach, spiegeln }) {
  const { schatten, groesse = 1, versatz = [9, 12], flach: ueblich } = STUECKE[name];
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 0,
        height: 0,
        transform: `scale(${spiegeln ? -mass : mass}, ${mass * (flach ?? ueblich)}) rotate(${dreh}deg)`,
        filter: hell === 1 ? undefined : `brightness(${hell}) saturate(${0.55 + hell * 0.45})`,
      }}
    >
      <svg width={1} height={1} style={{ position: 'absolute', overflow: 'visible' }}>
        <path
          d={schatten}
          fill="#05090c"
          opacity={0.46}
          transform={`translate(${versatz.join(' ')}) scale(${groesse})`}
        />
      </svg>
      <Element name={name} zeit="tag" x={0} y={0} mass={groesse} ruhig={[name]} />
    </div>
  );
}
