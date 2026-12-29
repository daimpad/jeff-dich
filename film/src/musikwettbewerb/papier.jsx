import { Flaeche } from '../danke-fuers-holz/helfer.jsx';

/* Der endlose Vertrag, wo er das Blatt in den Händen verlässt. Beide Bahnen folgen der Bodenperspektive:
   Quer zum Lauf bleibt die Bahn überall gleich breit, Wellen heben sie nur an. */

const L = '#0b1113';
const PAPIER = '#efe6cc';
const HELL = '#f8f2de';
const SCHATTEN = '#cbbf9b';
const SCHRIFT = '#8d8570';
const HOHL = '#17100c';
const linie = (w, stroke = L) => ({
  fill: 'none',
  stroke,
  strokeWidth: w,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
});
const zug = (punkte) =>
  punkte.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
const zwischen = ([ax, ay], [bx, by], u) => [ax + (bx - ax) * u, ay + (by - ay) * u];
/** Eine Schriftzeile quer über die Bahn; jede vierte Länge wiederholt sich */
const zeile = (a, b, i) =>
  zug([zwischen(a, b, 0.11), zwischen(a, b, 0.89 - ((((i * 7) % 4) + 4) % 4) * 0.08)]);

/** Welle ab Stelle von, lang und hoch */
const welle = (s, von, lang, hoch) =>
  s > von && s < von + lang ? hoch * Math.sin((Math.PI * (s - von)) / lang) ** 2 : 0;

/** Kneipe: Das Blatt trifft vor den Füßen auf den Boden, ist dort schräg umgeschlagen und läuft nach rechts zur Tür. */
export const VertragAmBoden = ({ x, y, breite = 116, lang = 960 }) => {
  const ecke = 124;
  const lauf = (s) => [x + 2 + s, y + 14 + s * 0.028];
  const quer = [-8, 47];
  const hoehe = (s) => welle(s, 150, 190, 24) + welle(s, 430, 170, 13) + welle(s, 640, 230, 26);
  const [fx, fy] = lauf(0);
  const falz = [fx + ecke + quer[0], fy + ecke * 0.028 + quer[1]];
  const schnitte = Array.from({ length: Math.floor(lang / 8) }, (_, i) => {
    const s = i * 8;
    const [ax, ay] = lauf(s);
    const h = hoehe(s);
    const unten = s < ecke ? zwischen([fx, fy], falz, s / ecke) : [ax + quer[0], ay + quer[1]];
    return { s, h, a: [ax, ay - h], b: [unten[0], unten[1] - h], boden: unten };
  });
  const faellt = schnitte.slice(1).map((q, i) => q.h < schnitte[i].h - 0.4);
  return (
    <Flaeche>
      {/* Stück zwischen Knick und Umschlag */}
      <path
        d={`M${x} ${y - 4}L${x + breite} ${y - 4}L${falz}L${fx} ${fy}Z`}
        fill={HELL}
        {...linie(3)}
        style={{ fill: HELL }}
      />
      <path
        d={`M${x + 1} ${y - 12}L${x + breite - 1} ${y - 12}L${x + breite - 1} ${y - 2}L${x + 1} ${y - 2}Z`}
        fill={SCHATTEN}
      />
      <path
        d={`M${x} ${y - 14}L${x} ${y - 2}M${x + breite} ${y - 14}L${x + breite} ${y - 2}`}
        {...linie(3)}
      />
      {/* Hohlraum unter den Wellen */}
      <path
        d={`${zug([...schnitte.map((q) => q.b), ...schnitte.map((q) => q.boden).reverse()])}Z`}
        fill={HOHL}
      />
      <path
        d={`${zug([...schnitte.map((q) => q.a), ...schnitte.map((q) => q.b).reverse()])}Z`}
        fill={PAPIER}
      />
      {faellt.map((dunkel, i) => {
        const [p, q] = [schnitte[i], schnitte[i + 1]];
        return dunkel ? (
          <path key={p.s} d={`${zug([p.a, q.a, q.b, p.b])}Z`} fill={SCHATTEN} stroke={SCHATTEN} />
        ) : null;
      })}
      {schnitte.map((q, i) =>
        q.s > ecke && i % 2 ? (
          <path key={q.s} d={zeile(q.a, q.b, i)} {...linie(3, SCHRIFT)} />
        ) : null,
      )}
      <path d={zug(schnitte.map((q) => q.a))} {...linie(3)} />
      <path
        d={zug([[fx, fy], falz, ...schnitte.filter((q) => q.s > ecke).map((q) => q.b)])}
        {...linie(3)}
      />
    </Flaeche>
  );
};

/** Bühne: Die Bahn liegt kurz auf dem Bühnenboden, fällt über die Kante und läuft im Saal auf die Kamera zu.
    lauf: so viele Zeilen ist sie schon weitergelaufen */
export const VertragVonDerBuehne = ({
  x,
  y,
  breite = 61,
  kante = 655,
  saal = 719,
  ende = 900,
  lauf = 0,
}) => {
  const [ganz, teil] = [Math.floor(lauf), lauf % 1];
  const r = x + breite;
  const zahl = Math.round((ende - saal) / 6);
  const boden = Array.from({ length: zahl + 1 }, (_, i) => {
    const u = i / 30;
    const yy = saal + 181 * u;
    const h = welle(u, 0.22, 0.34, 10) + welle(u, 0.66, 0.34, 12) + welle(u, 1.2, 0.5, 14);
    return { h, a: [x - 1 - u * 46, yy - h], b: [r + 1 - u * 2, yy - h] };
  });
  const seite = (s) => [
    [s === 'a' ? x : r, y],
    [s === 'a' ? x - 1 : r + 1, kante],
    ...boden.map((q) => q[s]),
  ];
  return (
    <Flaeche>
      <path d={`M${x} ${y}L${r} ${y}L${r + 1} ${kante}L${x - 1} ${kante}Z`} fill={HELL} />
      <path
        d={`M${x - 1} ${kante}L${r + 1} ${kante}L${r + 1} ${saal}L${x - 1} ${saal}Z`}
        fill={SCHATTEN}
      />
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d={zeile([x, kante + 5 + (i + teil) * 9.5], [r, kante + 5 + (i + teil) * 9.5], i - ganz)}
          {...linie(2, SCHRIFT)}
        />
      ))}
      {boden.slice(1).map((q, i) => {
        const p = boden[i];
        const ton = q.h < p.h - 0.6 ? SCHATTEN : PAPIER;
        return (
          <g key={i}>
            <path d={`${zug([p.a, p.b, q.b, q.a])}Z`} fill={ton} stroke={ton} strokeWidth={0.6} />
            <path
              d={zeile(zwischen(p.a, q.a, teil), zwischen(p.b, q.b, teil), i - ganz)}
              {...linie(1.6 + i * 0.03, SCHRIFT)}
            />
          </g>
        );
      })}
      <path d={zug(seite('a'))} {...linie(2.2)} />
      <path d={zug(seite('b'))} {...linie(2.2)} />
      <path d={`M${x - 1} ${kante}L${r + 1} ${kante}`} {...linie(1.4)} />
    </Flaeche>
  );
};
