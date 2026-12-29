import { useEffect, useState } from 'react';
import { Img, cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { useSekunde } from './format.js';

const LAGE = { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' };

/**
 * Szene aus shared/brand/umgebungen, etwa name="vulkaneifel_tag" oder "landschaften/maar_nacht".
 * Mit bewegt laufen Wasser, Nebel, Tiere, Lava und Licht: <Umgebung name="maar_nacht" bewegt />.
 * band stellt die spielende Band auf die Bühne (nur name="buehne_…" mit bewegt).
 * Gemeinschaftsräume: <Umgebung name="kino_nacht" bewegt>{figuren}</Umgebung> stellt die Figuren hinter Sitzreihen, Tafel oder Bank.
 * ohne: ids von Gruppen, die nicht gezeigt werden (nur mit bewegt), etwa ohne="hublift".
 */
export const Umgebung = ({ name, bewegt = false, band = false, ohne = '', children }) =>
  bewegt ? (
    <Ebenen name={name.replace(/^(landschaften|raeume)\//, '')} band={band} ohne={ohne}>
      {children}
    </Ebenen>
  ) : (
    <>
      <Img src={staticFile(`umgebungen/${name}.svg`)} style={LAGE} />
      {children}
    </>
  );

function Ebenen({ name, band, ohne, children }) {
  const [ebenen, setEbenen] = useState(null);
  const [warten] = useState(() => delayRender(`Ebenen ${name}`));
  const sekunde = useSekunde();

  useEffect(() => {
    const ordner = `umgebungen/ebenen/${name}`;
    const lade = async (datei) => {
      const antwort = await fetch(staticFile(`${ordner}/${datei}`));
      if (!antwort.ok) throw new Error(`Ebene fehlt: ${name}/${datei}`);
      return antwort;
    };
    const weglassen = (markup) =>
      ohne
        .split(' ')
        .filter(Boolean)
        .reduce((m, id) => m.replace(`id="${id}"`, `id="${id}" display="none"`), markup);
    const alsBild = async (datei) => {
      const markup = await (await lade(datei)).text();
      const weniger = weglassen(markup);
      return weniger === markup
        ? staticFile(`${ordner}/${datei}`)
        : URL.createObjectURL(new Blob([weniger], { type: 'image/svg+xml' }));
    };
    lade('ebenen.json')
      .then((antwort) => antwort.json())
      .then((liste) =>
        Promise.all(
          liste
            .filter((ebene) => !ebene.band || band)
            .map(async (ebene) => ({
              ...ebene,
              svg: ebene.bewegt && weglassen(await (await lade(ebene.datei)).text()),
              url: ohne ? await alsBild(ebene.datei) : staticFile(`${ordner}/${ebene.datei}`),
            })),
        ),
      )
      .then(setEbenen)
      .catch(cancelRender);
  }, [name, band, ohne]);

  useEffect(() => {
    if (ebenen) continueRender(warten);
  }, [ebenen, warten]);

  // Zeitpunkt festhalten: Die SVGs rechnen ihr Bild aus --t, Schleifen schließen nach 12 Sekunden
  const zeige = (liste) =>
    liste?.map(({ datei, svg, url }) =>
      svg ? (
        <div key={datei} style={LAGE} dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <Img key={datei} src={url} style={LAGE} />
      ),
    );
  return (
    <div style={{ ...LAGE, '--lauf': 'paused', '--t': `${sekunde}s` }}>
      {zeige(ebenen?.filter((ebene) => !ebene.vorn))}
      {children && <div style={LAGE}>{children}</div>}
      {zeige(ebenen?.filter((ebene) => ebene.vorn))}
    </div>
  );
}
