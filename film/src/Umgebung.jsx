import { useEffect, useState } from 'react';
import { Img, cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { useSekunde } from './format.js';

const LAGE = { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' };

/**
 * Szene aus shared/brand/umgebungen, etwa name="vulkaneifel_tag" oder "landschaften/maar_nacht".
 * Mit bewegt laufen Wasser, Nebel, Tiere, Lava und Licht: <Umgebung name="maar_nacht" bewegt />.
 * band stellt die spielende Band auf die Bühne (nur name="buehne_…" mit bewegt).
 * Gemeinschaftsräume: <Umgebung name="kino_nacht" bewegt>{figuren}</Umgebung> stellt die Figuren hinter Sitzreihen, Tafel oder Bank.
 */
export const Umgebung = ({ name, bewegt = false, band = false, children }) =>
  bewegt ? (
    <Ebenen name={name.replace(/^(landschaften|raeume)\//, '')} band={band}>
      {children}
    </Ebenen>
  ) : (
    <>
      <Img src={staticFile(`umgebungen/${name}.svg`)} style={LAGE} />
      {children}
    </>
  );

function Ebenen({ name, band, children }) {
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
    lade('ebenen.json')
      .then((antwort) => antwort.json())
      .then((liste) =>
        Promise.all(
          liste
            .filter((ebene) => !ebene.band || band)
            .map(async (ebene) => ({
              ...ebene,
              svg: ebene.bewegt && (await (await lade(ebene.datei)).text()),
              url: staticFile(`${ordner}/${ebene.datei}`),
            })),
        ),
      )
      .then(setEbenen)
      .catch(cancelRender);
  }, [name, band]);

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
