import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { setzePose } from '../../shared/brand/figuren/rigs/steuerung.js';
import { setzePoseFrontal } from '../../shared/brand/figuren/rigs/steuerung-frontal.js';
import { SCHEIN, alsFotografie } from '../../shared/brand/figuren/rigs/fotografie.js';
import { hoeheVon } from '../../shared/brand/figuren/rigs/groessen.js';
import { beleuchte, lichtFuer, schattenlage } from '../../shared/brand/figuren/szenenlicht.js';

// Maße der Rigs: Einheiten je Figurhöhe, Körpermitte und Standlinie in der viewBox
export const EINHEITEN = 1160;
const SOHLE = 1006;
const ANSICHTEN = {
  seite: { endung: '', mitte: 118, setze: setzePose },
  vorn: { endung: '_front', mitte: 0, setze: setzePoseFrontal },
  hinten: { endung: '_ruecken', mitte: 0, setze: setzePoseFrontal },
};

// Flache, an den Enden spitze Form statt weicher Ellipse
const spindel = (x, rx, ry) =>
  `M${x - rx} 0L${x - rx * 0.5} ${-ry}L${x + rx * 0.45} ${-ry * 0.9}L${x + rx} ${ry * 0.1}L${x + rx * 0.5} ${ry}L${x - rx * 0.55} ${ry * 0.8}Z`;

/** Schlagschatten am Boden: einer für den Körper, je einer unter jedem Stiefel, kleiner bei gehobenem Fuß. */
function zeichneSchatten(svg, { boden = STAND, y = 0 }, mass) {
  const luft = Math.max(0, -y);
  const [koerper, ...fuesse] = svg.children;
  koerper.setAttribute('d', spindel(10 * mass, (230 - luft) * mass, 24 * mass));
  boden.forEach(({ vor, hoch }, i) => {
    const nah = Math.max(0, 1 - (hoch + luft) / 170);
    fuesse[i].setAttribute('d', nah ? spindel(-vor * mass, 105 * nah * mass, 13 * nah * mass) : '');
  });
}

/** Mitte der sichtbaren Hand in Einheiten der Szene, gemessen ab dem Standpunkt der Figur. */
function handort(bild, name) {
  const faust = [...bild.querySelectorAll(`[data-teil="${name}"] > [data-variante]`)].find(
    (v) => v.getAttribute('display') !== 'none',
  );
  const { x, y, width, height } = faust.getBBox();
  const p = new DOMPoint(x + width / 2, y + height / 2).matrixTransform(faust.getCTM());
  return [p.x + parseFloat(bild.style.left), p.y + parseFloat(bild.style.top)];
}

/** Seil aus der Hand zum Punkt nach; das lose Ende hängt unter der Faust. */
function zeichneSeil(svg, [hx, hy], [nx, ny], durchhang) {
  const d = `M${hx + 7} ${hy + 62}Q${hx + 15} ${hy + 26} ${hx} ${hy}Q${(hx + nx) / 2} ${(hy + ny) / 2 + durchhang * 2} ${nx} ${ny}`;
  for (const pfad of svg.children) pfad.setAttribute('d', d);
}
const SEIL = [
  { stroke: '#0b0b0d', strokeWidth: 11 },
  { stroke: '#b08d55', strokeWidth: 7 },
  { stroke: '#6f5430', strokeWidth: 7, strokeDasharray: '2.2 6', strokeLinecap: 'butt' },
];
const STAND = [
  { vor: 45, hoch: 0 },
  { vor: -25, hoch: 0 },
];

/**
 * Bewegliche Bandfigur. x ist die Körpermitte, y die Standlinie, hoehe die Größe in Einheiten der Szene.
 * Stehen mehrere Figuren im Bild, kommt hoehe aus hoeheVon(name, basis), damit die Körpergrößen zueinander stimmen.
 * ansicht: seite, vorn, hinten. nach: Blickrichtung in der Seitenansicht, links oder rechts.
 * pose: Winkel oder eine Funktion (svg) => Winkel, wie in shared/brand/figuren/rigs/steuerung.js (Seite) und steuerung-frontal.js.
 * frei: ohne Bodenschatten, etwa für ausgeschnittene Figuren in einer Collage.
 * licht: Name der Umgebung, etwa "vulkaneifel_nacht". Setzt die Figur ins Licht dieser Szene.
 * fein: Licht für Großaufnahmen, mit scharfen Kanten bis in die Haarspitzen.
 * fotografie: historische Figuren wie eine alte Fotografie mit goldenem Schein, so erscheinen sie beim Festival.
 * seil: { hand, nach: [x, y], durchhang } spannt ein Seil aus der geschlossenen Hand (etwa hand_fern) zu einem Punkt der Szene;
 * nur für nach="links" und die Ansichten vorn und hinten.
 * haelt: { hand, inhalt } oder eine Liste davon legt ein Requisit (um den Nullpunkt gezeichnet) in die Hand, etwa hand_rechts;
 * vorn und hinten. Mit fuss: [px, py] und nach: [x, y] wird es so gezogen, dass sein Punkt fuss am Ort nach der Szene bleibt,
 * etwa eine Papierbahn, die unten auf dem Boden weiterläuft.
 * nurHand: { hand, radius } zeigt nur diese Hand; als zweite Figur über einem Requisit umschließt sie es.
 * kleide: Funktion (svg) => svg, zieht der Figur etwas anderes an; außerhalb der Komponente festlegen.
 * lichtY: Höhe, an der das Licht gemessen wird; wer nur hüpft, behält so sein Licht und wird nicht in jedem Bild neu beleuchtet.
 * traegt: SVG-Inhalt in den Einheiten der Figur, der am Kopf sitzt und jede Kopfbewegung mitmacht, etwa eine Brille.
 */
export function Figur({
  name,
  ansicht = 'seite',
  nach = 'links',
  x,
  y,
  hoehe = hoeheVon(name, 560),
  pose,
  licht,
  fein,
  frei,
  fotografie,
  seil,
  haelt,
  nurHand,
  traegt,
  kleide,
  lichtY = y,
}) {
  const { endung, mitte, setze } = ANSICHTEN[ansicht];
  const id = `figur${useId().replace(/\W/g, '')}`;
  const huelle = useRef(null);
  const schatten = useRef(null);
  const leine = useRef(null);
  const requisit = useRef(null);
  const schmuck = useRef(null);
  const griffe = haelt ? [haelt].flat() : [];
  const [svg, setSvg] = useState(null);
  const [warten] = useState(() => delayRender(`Figur ${name}${endung}`));

  useEffect(() => {
    fetch(staticFile(`figuren/rigs/${name}${endung}.svg`))
      .then((antwort) => {
        if (!antwort.ok) throw new Error(`Figur ${name}${endung} fehlt`);
        return antwort.text();
      })
      .then(setSvg)
      .catch(cancelRender);
  }, [name, endung]);

  const inhalt = useMemo(() => {
    const angezogen = svg && kleide ? kleide(svg) : (svg ?? '');
    return { __html: fotografie ? alsFotografie(angezogen) : angezogen };
  }, [svg, fotografie, kleide]);
  const mass = hoehe / EINHEITEN;
  const gespiegelt = ansicht === 'seite' && nach === 'rechts';

  // Unveränderte Figuren werden nicht neu gestellt und beleuchtet, das spart in Menschenmengen den größten Teil der Rechenzeit
  const gestellt = useRef(null);
  useLayoutEffect(() => {
    if (!svg) return;
    const stand =
      typeof pose === 'function' || seil || griffe.length || nurHand || traegt
        ? null
        : JSON.stringify([pose, mass, licht, fein, licht && [x, lichtY], gespiegelt, id]);
    if (stand && gestellt.current?.stand === stand && gestellt.current.inhalt === inhalt) return;
    gestellt.current = { stand, inhalt };
    const bild = huelle.current.querySelector('svg');
    const [vx, vy, vb, vh] = bild.getAttribute('viewBox').split(' ').map(Number);
    bild.style.cssText = `position:absolute;overflow:visible;left:${(vx - mitte) * mass}px;top:${(vy - SOHLE) * mass}px;width:${vb * mass}px;height:${vh * mass}px`;
    const haltung = typeof pose === 'function' ? pose(bild) : (pose ?? {});
    setze(bild, haltung);
    zeichneSchatten(schatten.current.firstElementChild, haltung, mass);
    if (seil)
      zeichneSeil(
        leine.current,
        handort(bild, seil.hand),
        [seil.nach[0] - x, seil.nach[1] - y],
        seil.durchhang ?? 0,
      );
    griffe.forEach(({ hand, fuss, nach: ziel }, i) => {
      const [hx, hy] = handort(bild, hand);
      const [schraeg, laenge] = fuss
        ? [(ziel[0] - x - hx - fuss[0]) / fuss[1], (ziel[1] - y - hy) / fuss[1]]
        : [0, 1];
      requisit.current.children[i].style.transform =
        `matrix(1, 0, ${schraeg}, ${laenge}, ${hx}, ${hy})`;
    });
    if (nurHand) {
      const [hx, hy] = handort(bild, nurHand.hand);
      huelle.current.style.clipPath = `circle(${nurHand.radius}px at ${hx}px ${hy}px)`;
    }
    if (traegt) {
      const m = bild.querySelector('[data-teil="kopf"]').getCTM();
      const [links, oben] = [parseFloat(bild.style.left), parseFloat(bild.style.top)];
      schmuck.current.setAttribute(
        'transform',
        `translate(${links} ${oben}) matrix(${[m.a, m.b, m.c, m.d, m.e, m.f]})`,
      );
    }
    if (licht) {
      const { richtung, farbe } = lichtFuer(licht, x, lichtY - hoehe * 0.65);
      const [rx, ry] = [gespiegelt ? -richtung[0] : richtung[0], richtung[1]];
      const figur = beleuchte(bild, { richtung: [rx, ry], farbe }, id, { fein });
      // Der Schlagschatten ist die nach vorn geklappte Silhouette statt der Spindel unter dem Körper
      const [spindel, wurf] = [
        schatten.current.firstElementChild.firstElementChild,
        schatten.current.firstElementChild.lastElementChild,
      ];
      spindel.setAttribute('d', '');
      wurf.setAttribute('href', `#${figur}`);
      wurf.setAttribute(
        'transform',
        `scale(${mass}) translate(${-mitte} ${-SOHLE}) ${schattenlage([rx], SOHLE)}`,
      );
    }
    continueRender(warten);
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: gespiegelt ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg
        ref={schatten}
        style={{ position: 'absolute', overflow: 'visible', display: frei && 'none' }}
        width={1}
        height={1}
      >
        {/* Ein gemeinsamer Ton: Schwarz mit fester Deckung dunkelt jedes Material des Bodens gleich stark ab */}
        <g opacity={0.46}>
          {['koerper', 'fuss', 'fuss2'].map((teil) => (
            <path key={teil} />
          ))}
          {licht && <use style={{ filter: 'brightness(0)' }} />}
        </g>
      </svg>
      {seil && (
        <svg
          ref={leine}
          style={{ position: 'absolute', overflow: 'visible' }}
          width={1}
          height={1}
          fill="none"
          strokeLinecap="round"
        >
          {SEIL.map((strich) => (
            <path key={strich.strokeWidth + strich.stroke} {...strich} />
          ))}
        </svg>
      )}
      <div
        ref={huelle}
        style={{ filter: fotografie ? SCHEIN : undefined }}
        dangerouslySetInnerHTML={inhalt}
      />
      {traegt && (
        <svg style={{ position: 'absolute', overflow: 'visible' }} width={1} height={1}>
          <g ref={schmuck}>{traegt}</g>
        </svg>
      )}
      <div ref={requisit}>
        {griffe.map(({ hand, inhalt: ding }, i) => (
          <div
            key={hand + i}
            style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0' }}
          >
            {ding}
          </div>
        ))}
      </div>
    </div>
  );
}
