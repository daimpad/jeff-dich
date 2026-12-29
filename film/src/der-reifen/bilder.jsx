import { Element } from '../Element.jsx';
import { Muff } from '../Muff.jsx';
import { Termin } from '../Termin.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Flaeche, Ort } from '../danke-fuers-holz/helfer.jsx';
import { Buehne, BuehneFern, Grasrand, Wiesenblick } from '../klo-vier/kulissen.jsx';
import { Klemmbrett } from '../klo-vier/requisiten.jsx';
import {
  Blick,
  F,
  FREUDE,
  GESTE,
  MIES,
  NEUGIER,
  STAUNEN,
  tut,
} from '../musikwettbewerb/bilder.jsx';
import { Fahrtwind, Laut, Staub } from '../musikwettbewerb/requisiten.jsx';
import { DorfFern, Strasse } from '../weltstadt/kulissen.jsx';
import { L } from '../weltstadt/strich.js';
import { BuehneHinten, FeldOben, Huegel, Kornfeld, Kornrand, TreckerOben } from './kulissen.jsx';
import * as R from './requisiten.jsx';

const TAG = 'steiningen_tag';
const NACHT = 'steiningen_nacht';
const P = ({ basis = 420, ...mehr }) => <F licht={TAG} basis={basis} {...mehr} />;
const Klein = ({ bild, tag = true, ...ort }) => (
  <Muff bild={`${tag ? 'tag/' : ''}${bild}`} {...ort} />
);
const Breit = ({ bild, tag = true, ...ort }) => (
  <Muff figur="breider-muff" bild={`${tag ? 'tag/' : ''}${bild}`} {...ort} />
);
const seite = (werte, gesicht = {}) => ({ ...werte, gesicht });
const KNIET = {
  oberschenkel_nah: 88,
  unterschenkel_nah: 86,
  oberschenkel_fern: 2,
  unterschenkel_fern: 92,
  y: 170,
};
const BRETT = (mass) => ({
  hand: 'hand_links',
  inhalt: <Klemmbrett mass={mass} y={26 * mass} dreh={8} />,
});
const HAELT_BRETT = { oberarm_links: 24, unterarm_links: -72, hand_form_links: 'faust' };
/** Reifen in voller Fahrt nach rechts, mit allem, was bisher daran hängt */
const Rollt = ({ huhn, leine, latten, wind = true, ...ort }) => (
  <>
    {wind && <Fahrtwind x={ort.x - 150 * ort.mass} y={ort.y} mass={ort.mass * 0.9} />}
    <R.Reifen
      breit="gaehnt_vorn"
      {...ort}
      dabei={
        <>
          {leine && <R.Waescheleine x={-110} y={-60} mass={0.9} />}
          {latten &&
            [-46, -16, 18].map((w, i) => (
              <Element
                key={w}
                name={['zaunlatte', 'zaunlatte3', 'zaunlatte2'][i]}
                zeit="tag"
                x={-96 + i * 34}
                y={-215 - (i % 2) * 26}
                mass={0.52}
              />
            ))}
          {huhn && <R.Huhn x={30} y={-144} mass={1.05} />}
        </>
      }
    />
  </>
);

/* ---------- 1. Diebstahl ---------- */

const Schraube = () => (
  <Wiesenblick zeit="nacht">
    <R.Achse nacht x={620} y={430} mass={1.5} />
    <R.Mutter nacht x={1330} y={770} mass={1.5} dreh={24} />
    <Klein tag={false} bild="ertappt_halb_links" x={1580} y={640} mass={0.85} />
    <Grasrand zeit="nacht" y={1085} hoch={1.7} />
  </Wiesenblick>
);
const Feldrand = () => (
  <Wiesenblick zeit="nacht">
    <BuehneFern x={1310} y={880} mass={0.5} zeit="nacht" band={false} />
    <R.Trecker ohneRad={false} zeit="nacht" x={590} y={890} mass={1.5} />
    <Klein tag={false} bild="ertappt_halb_rechts" x={820} y={930} mass={0.4} />
    <Breit tag={false} bild="ratlos_halb_links" x={1010} y={950} mass={0.42} />
    <Kornrand zeit="nacht" y={1110} hoehe={150} name="a" />
  </Wiesenblick>
);
const Abmachung = () => (
  <Blick x={960} y={770} hoehe={620}>
    <Wiesenblick zeit="nacht">
      <R.Reifen tag={false} breit="ratlos_vorn" x={1240} y={985} mass={1.55} />
      <Klein tag={false} bild="meckert_halb_rechts" x={700} y={990} mass={0.8} />
      <Grasrand zeit="nacht" y={1090} />
    </Wiesenblick>
  </Blick>
);
const RolltLos = () => (
  <Wiesenblick zeit="nacht">
    <R.Trecker zeit="nacht" x={420} y={870} mass={1.35} />
    <Fahrtwind x={1240} y={960} mass={0.8} />
    <R.Reifen tag={false} breit="gaehnt_vorn" dreh={42} x={1380} y={960} mass={1.05} />
    <Klein tag={false} bild="laut_a" x={930} y={985} mass={0.46} quetsch={0.86} />
    <Kornrand zeit="nacht" y={1110} hoehe={130} name="b" />
  </Wiesenblick>
);

/* ---------- 2. Kreisfahrt ---------- */

const Rechnet = () => (
  <Blick x={980} y={650} hoehe={740}>
    <Wiesenblick zeit="nacht">
      <R.Trecker zeit="nacht" x={1190} y={960} mass={2.5} />
      <F
        n="bauer"
        licht={NACHT}
        blick="rechts"
        x={690}
        y={1010}
        basis={640}
        pose={seite(
          { kopf: 5, oberarm_fern: 40, unterarm_fern: 118 },
          { ...NEUGIER, blick_x: 0.4, auf: 0.1 },
        )}
      />
    </Wiesenblick>
  </Blick>
);
const Runden = () => (
  <FeldOben
    zeit="nacht"
    kreis={0.72}
    zweiter={
      <>
        <path d="M640 545L560 300L712 270Z" fill="#d9b04c" stroke={L} strokeWidth={4} />
        <path d="M646 540L600 330L682 312Z" fill="#f4dc8e" />
        <TreckerOben zeit="nacht" x={654} y={590} dreh={-86} mass={1.25} />
      </>
    }
  />
);

/* ---------- 3. Kornkreis ---------- */

const Halm = () => (
  <Blick x={960} y={620} hoehe={820}>
    <Kornfeld buehne={false}>
      <P
        n="bauer"
        blick="rechts"
        x={760}
        y={1120}
        basis={860}
        pose={seite(
          { kopf: 9, oberarm_nah: 70, unterarm_nah: 22, hand_form_nah: 'zeigen' },
          { braue: 0.2, lid: 0.2, winkel: 0.7, blick_y: 0.5 },
        )}
      />
      <Kornrand von={985} bis={1720} y={1090} hoehe={390} dichte={66} name="c" />
    </Kornfeld>
  </Blick>
);
const VonOben = () => <FeldOben zweiter={<TreckerOben x={452} y={300} dreh={-118} mass={1.1} />} />;

/* ---------- 4. Ermittlung ---------- */

const LupeNah = () => (
  <Wiesenblick>
    <R.Spur von={[1700, 640, 60]} bis={[1500, 1080, 250]} />
    <R.Lupe x={760} y={530} mass={2}>
      <R.Lupenauge haut="#C98A6A" iris="#2F6F73" />
    </R.Lupe>
  </Wiesenblick>
);
const EineSpur = () => (
  <Wiesenblick>
    <Rollt x={1060} y={720} mass={0.72} dreh={35} leine />
    <P n="oma" blick="rechts" x={250} y={800} basis={350} pose={seite({ kopf: -2 }, NEUGIER)} />
    <P n="bauer" blick="rechts" x={390} y={810} basis={350} pose={seite({ kopf: -3 }, FREUDE)} />
    <R.Spur von={[1500, 800, 46]} bis={[1010, 1090, 150]} />
    <P
      n="kommissarin"
      blick="rechts"
      x={760}
      y={1050}
      basis={620}
      pose={seite(
        { ...KNIET, kopf: 10, oberarm_fern: 62, unterarm_fern: 14, hand_form_fern: 'zeigen' },
        { ...NEUGIER, blick_y: 0.8 },
      )}
    />
    <P
      n="kommissar"
      blick="links"
      x={1390}
      y={1060}
      basis={620}
      pose={seite(
        { ...KNIET, kopf: 10, oberarm_fern: 48, unterarm_fern: 40 },
        { ...STAUNEN, blick_y: 0.8 },
      )}
    />
  </Wiesenblick>
);
const Befragung = () => (
  <Blick x={960} y={590} hoehe={800}>
    <Wiesenblick>
      <Rollt x={1000} y={650} mass={0.7} dreh={120} leine huhn />
      <P
        n="kommissarin"
        blick="rechts"
        x={540}
        y={1080}
        basis={780}
        pose={seite(
          { kopf: 2, oberarm_fern: 40, unterarm_fern: 96, hand_form_fern: 'faust' },
          { ...NEUGIER, auf: 0.3 },
        )}
      />
      <P
        n="oma"
        blick="links"
        x={1390}
        y={1080}
        basis={780}
        pose={seite(
          { kopf: -2, oberarm_fern: 68, unterarm_fern: 40, hand_form_fern: 'zeigen' },
          { braue: 0.2, lid: 0.25, winkel: 0.5, auf: 0.25 },
        )}
      />
    </Wiesenblick>
  </Blick>
);
/** Blick aus dem Reifen: Die Welt steht schräg, der Gummi rahmt das Bild */
const ImReifen = () => (
  <>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: '960px 540px',
        transform: 'rotate(152deg) scale(1.25)',
      }}
    >
      <Wiesenblick>
        {[
          ['kommissarin', 700, 'rechts'],
          ['kommissar', 600, 'rechts'],
          ['buergermeister', 480, 'rechts'],
          ['baecker', 370, 'rechts'],
          ['kind-1', 280, 'rechts'],
        ].map(([n, x, blick]) => (
          <P key={n} n={n} x={x + 200} y={800} basis={220} blick={blick} pose="rennen" />
        ))}
      </Wiesenblick>
    </div>
    <Flaeche>
      <path
        fillRule="evenodd"
        d="M-20 -20H1940V1100H-20ZM960 30A640 510 0 1 0 960.1 30Z"
        fill="#262c30"
        stroke={L}
        strokeWidth={9}
      />
      <path
        fillRule="evenodd"
        d="M960 -40A730 580 0 1 0 960.1 -40ZM960 30A640 510 0 1 0 960.1 30Z"
        fill="#15191c"
      />
      {Array.from({ length: 30 }, (_, i) => {
        const w = (i / 30) * Math.PI * 2;
        const [c, s] = [Math.cos(w), Math.sin(w)];
        return (
          <path
            key={i}
            d={`M${960 + 780 * c} ${540 + 630 * s}L${960 + 900 * c} ${540 + 740 * s}`}
            stroke="#3d464b"
            strokeWidth={16}
            strokeLinecap="round"
          />
        );
      })}
    </Flaeche>
    <Breit bild="gelangweilt_halb_links" x={1000} y={1035} mass={1.15} />
    <Klein bild="laut_a" x={760} y={90} mass={1.05} dreh={174} />
  </>
);
const Dorfstrasse = () => (
  <Strasse>
    <Rollt x={1010} y={900} mass={1.15} dreh={345} leine huhn latten />
    <P
      n="crew-1"
      blick="links"
      x={1560}
      y={840}
      basis={400}
      pose={seite(
        { kopf: 3, oberarm_fern: 82, unterarm_fern: 6, hand_form_fern: 'zeigen' },
        { ...FREUDE, auf: 0.6 },
      )}
    />
    <P n="crew-4" blick="links" x={1720} y={850} basis={400} pose={seite({ kopf: -2 }, STAUNEN)} />
    <P
      n="buerger-3"
      blick="rechts"
      x={130}
      y={860}
      basis={420}
      pose={seite({ kopf: 2, oberarm_fern: 60, unterarm_fern: 40 }, { ...NEUGIER, auf: 0.3 })}
    />
    <P
      n="kommissarin"
      blick="links"
      x={520}
      y={1075}
      basis={560}
      pose={seite(
        { kopf: 2, oberarm_fern: 72, unterarm_fern: 70, hand_form_fern: 'faust' },
        { ...MIES, auf: 0.25 },
      )}
    />
    <P
      n="kommissar"
      blick="rechts"
      x={1330}
      y={1080}
      basis={560}
      pose={seite(
        { ...KNIET, kopf: 10, oberarm_fern: 40, unterarm_fern: 30 },
        { ...NEUGIER, blick_y: 0.8 },
      )}
    />
    <R.Zollstock x={1530} y={1040} mass={1.1} />
  </Strasse>
);

/* ---------- 5. Ankunft ---------- */

const DORF = [
  ['buergermeister', 180, 880],
  ['handwerkerin', 330, 860],
  ['kind-2', 460, 885],
  ['baecker', 590, 862],
  ['feuerwehrfrau', 1330, 862],
  ['crew-1', 1460, 885],
  ['wirtin', 1600, 862],
  ['buerger-2', 1750, 880],
];
const AmZiel = () => (
  <Kornfeld>
    {DORF.map(([n, x, y], i) => (
      <P
        key={n}
        n={n}
        x={x}
        y={y}
        basis={380}
        blick="hinten"
        pose={[GESTE.frei, GESTE.huefte('rechts'), GESTE.winken('links'), GESTE.arme_zu][i % 4]}
      />
    ))}
    <R.Spur von={[960, 720, 20]} bis={[960, 1090, 130]} />
    <P n="kommissarin" x={790} y={1060} basis={560} pose={tut(GESTE.frei, STAUNEN, -0.8, -5)} />
    <P
      n="kommissar"
      x={1140}
      y={1065}
      basis={560}
      pose={tut(HAELT_BRETT, STAUNEN, 0.8, 5)}
      haelt={BRETT(1.1)}
    />
  </Kornfeld>
);
const Einparken = () => (
  <Kornfeld buehne={false}>
    <BuehneFern x={420} y={740} mass={0.34} />
    <R.Ufo x={1130} y={930} mass={1.02} licht />
    <Laut text="Piep" x={1560} y={300} groesse={74} />
    <Laut text="Piep" x={1700} y={400} groesse={56} />
    <P n="ufovater" blick="hinten" x={560} y={1050} basis={470} pose={GESTE.jubel} />
    <P n="ufokind" blick="hinten" x={350} y={1040} basis={470} pose={GESTE.winken('rechts')} />
  </Kornfeld>
);
const Parkplatz = () => (
  <Blick x={960} y={640} hoehe={860}>
    <Kornfeld buehne={false}>
      <R.Ufo x={1330} y={850} mass={0.86} offen vorzelt />
      <R.Klappstuhl x={1010} y={940} mass={0.9} />
      <R.Klappstuhl x={1150} y={950} mass={0.9} farbe="#8300E9" />
      <P
        n="kommissar"
        blick="rechts"
        x={420}
        y={1050}
        basis={600}
        pose={seite(
          { kopf: 1, oberarm_fern: 44, unterarm_fern: 92, hand_form_fern: 'faust' },
          { ...NEUGIER, auf: 0.25 },
        )}
      />
      <P
        n="ufomutter"
        blick="links"
        x={960}
        y={1055}
        basis={600}
        pose={seite({ kopf: -2, oberarm_fern: 52, unterarm_fern: 24 }, { ...FREUDE, auf: 0.35 })}
      />
      <P
        n="ufovater"
        x={1260}
        y={1060}
        basis={600}
        pose={tut(GESTE.gruss('links'), FREUDE, -0.8)}
      />
      <P n="ufokind" x={1530} y={1060} basis={600} pose={tut(GESTE.frei, NEUGIER, -0.9, -4)} />
    </Kornfeld>
  </Blick>
);
const Einladung = () => (
  <Blick x={990} y={570} hoehe={370}>
    <Buehne band={false}>
      <F
        n="saengerin"
        licht="buehne_tag"
        blick="rechts"
        x={860}
        y={935}
        basis={600}
        pose={seite(
          { kopf: 2, oberarm_fern: 76, unterarm_fern: 20 },
          { braue: 0.6, winkel: 1, auf: 0.35 },
        )}
      />
    </Buehne>
  </Blick>
);

/* ---------- 6. Konzert ---------- */

const AufDemHuegel = () => (
  <Huegel>
    {[
      'oma',
      'bauer',
      'crew-2',
      'buergermeister',
      'wirtin',
      'kind-1',
      'kommissar',
      'kommissarin',
    ].map((n, i) => (
      <P
        key={n}
        n={n}
        x={1190 + i * 62}
        y={856 + (i % 2) * 12}
        basis={132}
        blick="hinten"
        pose={i % 3 ? GESTE.jubel : GESTE.klatschen}
      />
    ))}
    <R.Ufo x={1010} y={860} mass={0.24} />
    <R.Reifen
      breit="gelangweilt_vorn"
      klein="meckert_vorn"
      kleinDreh={18}
      dreh={8}
      x={500}
      y={506}
      mass={1.1}
      dabei={<R.Huhn x={-70} y={-118} mass={0.9} flug={false} />}
    />
  </Huegel>
);
const Kante = () => (
  <Blick x={960} y={530} hoehe={980}>
    <Huegel>
      <Ort x={940} y={960}>
        <R.Reifen
          breit="selbstzufrieden_vorn"
          klein="laut_a"
          x={0}
          y={0}
          mass={2.1}
          dreh={6}
          kleinDreh={14}
        />
      </Ort>
      <Flaeche>
        <path
          d="M-20 940Q500 900 1050 946Q1240 970 1420 1110H-20Z"
          fill="#3d4326"
          stroke={L}
          strokeWidth={6}
        />
      </Flaeche>
      <Grasrand y={1095} hoch={1.1} bis={1240} />
    </Huegel>
  </Blick>
);
const Donnert = () => (
  <Blick x={1000} y={610} hoehe={860}>
    <Wiesenblick>
      <BuehneHinten x={1440} y={840} mass={1.02} />
      <Fahrtwind x={420} y={990} mass={1.5} />
      <Staub x={560} y={1010} mass={1.8} />
      <R.Reifen
        breit="gaehnt_vorn"
        klein="laut_o"
        dreh={24}
        kleinDreh={-8}
        x={620}
        y={1010}
        mass={1.75}
      />
    </Wiesenblick>
  </Blick>
);
const TuerAuf = () => (
  <Wiesenblick>
    <BuehneHinten x={1830} y={850} mass={0.86} />
    <R.Ufo x={1080} y={930} mass={1.36} offen />
    <Fahrtwind x={800} y={975} mass={0.95} />
    <R.Reifen breit="ratlos_vorn" klein="ertappt_vorn" dreh={12} x={935} y={975} mass={0.86} />
    <P
      n="ufomutter"
      blick="rechts"
      x={1400}
      y={1050}
      basis={500}
      pose={seite(
        { kopf: -3, oberarm_nah: 14, unterarm_nah: 18, hand_form_nah: 'faust' },
        { lid: 0.3, winkel: 0.7, braue: 0.2 },
      )}
    />
    <R.Kuehlbox x={1455} y={1010} mass={0.85} />
  </Wiesenblick>
);
const ImKofferraum = () => (
  <Blick x={960} y={760} hoehe={660}>
    <Buehne>
      {[
        ['oma', 180, 1060, GESTE.jubel],
        ['bauer', 340, 1070, GESTE.klatschen],
        ['crew-1', 520, 1062, GESTE.jubel],
        ['kommissarin', 1420, 1072, GESTE.huefte('rechts')],
        ['kommissar', 1590, 1068, GESTE.hoch('links')],
        ['buergermeister', 1760, 1062, GESTE.klatschen],
      ].map(([n, x, y, pose]) => (
        <F key={n} n={n} blick="hinten" licht="buehne_tag" x={x} y={y} basis={390} pose={pose} />
      ))}
      <F
        n="ufokind"
        blick="rechts"
        licht="buehne_tag"
        x={800}
        y={1075}
        basis={560}
        pose={seite({ kopf: -8, oberarm_fern: 118, unterarm_fern: 20 }, { ...STAUNEN, auf: 0.4 })}
      />
      <F
        n="ufomutter"
        blick="links"
        licht="buehne_tag"
        x={1100}
        y={1080}
        basis={560}
        pose={seite({ kopf: 6 }, { ...NEUGIER, lid: 0.2 })}
      />
      <R.Kuehlbox x={1240} y={1075} mass={1.15} />
    </Buehne>
  </Blick>
);

/* ---------- 7. Rückgabe ---------- */

const Rueckgabe = () => (
  <Kornfeld buehne={false}>
    <R.Ufo x={1240} y={850} mass={0.84} offen>
      <Ort mass={1}>
        <P
          n="ufokind"
          x={0}
          y={-2}
          basis={330}
          pose={tut(GESTE.winken('links'), { ...FREUDE, auf: 0.6 }, -0.4)}
        />
      </Ort>
    </R.Ufo>
    <R.Paket zettel x={560} y={1010} mass={1.05} />
  </Kornfeld>
);
const Verweigert = () => (
  <Blick x={690} y={850} hoehe={400}>
    <Kornfeld buehne={false}>
      <R.Paket zettel x={640} y={1000} mass={1.15} />
    </Kornfeld>
  </Blick>
);

/* ---------- Schluss ---------- */

const NichtAmReifen = () => (
  <Blick x={960} y={620} hoehe={860}>
    <Kornfeld buehne={false}>
      {/* Der Bauer sitzt hinter der Motorhaube, zur Kommissarin gedreht */}
      <P
        n="bauer"
        x={1003}
        y={920}
        basis={620}
        pose={tut(GESTE.gruss('links'), FREUDE, -0.9, -4)}
      />
      <Element name="traktor" zeit="tag" x={1130} y={1000} mass={2.35} spiegeln />
      <P
        n="kommissarin"
        blick="rechts"
        x={440}
        y={1050}
        basis={560}
        pose={seite(
          { kopf: -4, oberarm_fern: 58, unterarm_fern: 30, hand_form_fern: 'zeigen' },
          { ...STAUNEN, auf: 0.35 },
        )}
      />
    </Kornfeld>
  </Blick>
);
const Schluss = () => (
  <FeldOben
    zweiter={
      <>
        <circle cx={1500} cy={250} r={150} fill="none" stroke={L} strokeWidth={62} />
        <circle cx={1500} cy={250} r={150} fill="none" stroke="#cfa24a" strokeWidth={52} />
        <circle
          cx={1500}
          cy={250}
          r={150}
          fill="none"
          stroke="#7f5a22"
          strokeWidth={7}
          strokeDasharray="30 12"
        />
        <TreckerOben rad x={1500} y={100} dreh={0} mass={0.95} />
      </>
    }
  >
    <Ort x={-40} y={420} mass={0.86}>
      <Termin zeilen={['27. bis 29.', 'August 2027']} ab={-6} />
    </Ort>
  </FeldOben>
);

/* ---------- Reihenfolge ---------- */

const KM = 'Böser Muff';
const BM = 'De breide Muff';
const SIE = 'Kommissarin';
const ER = 'Kommissar';
export const SZENEN = [
  {
    titel: '1. Diebstahl',
    bilder: [
      ['Nah, Nacht', Schraube, 'Eine Schraubenmutter dreht sich, fällt, liegt im Gras.'],
      [
        'Totale',
        Feldrand,
        'Der Trecker mit der Festivalbühne steht am Feldrand. Dahinter schläft Steiningen.',
      ],
      [
        'Halbnah',
        Abmachung,
        'De breide Muff sollte den Reifen nur festhalten. Er sinkt hinein.',
        [
          [KM, 'Ohne Reifen keine Bühne. Ohne Bühne keine Leute.'],
          [KM, 'Hast du ihn?'],
        ],
      ],
      ['Von der Seite', RolltLos, 'Keine Antwort. Der Reifen rollt los, mit ihm darin.'],
    ],
  },
  {
    titel: '2. Kreisfahrt',
    bilder: [
      [
        'Halbnah',
        Rechnet,
        'Der Bauer steht vor der leeren Achse und rechnet.',
        [
          ['Bauer', 'Mit dreien fährt er im Kreis.'],
          ['Bauer', 'Rund ist auch schön.'],
        ],
      ],
      [
        'Von oben',
        Runden,
        'Runde um Runde. Die Scheinwerfer drehen sich mit, der Motor gibt den Takt vor.',
      ],
    ],
  },
  {
    titel: '3. Kornkreis',
    bilder: [
      ['Nah', Halm, 'Morgen. Er zupft den letzten Halm gerade.', [['Bauer', 'So.']]],
      [
        'Von ganz oben',
        VonOben,
        'Ein makelloser Kornkreis, die Bühne genau in der Mitte. Eine Lerche.',
      ],
    ],
  },
  {
    titel: '4. Ermittlung',
    bilder: [
      ['Ganz nah', LupeNah, 'Die Sonderkommission aus der Hauptstadt ist da.'],
      [
        'Halbtotale',
        EineSpur,
        'Hinter ihnen rollt der Reifen vorbei, eine Wäscheleine daran. Oma und Bauer sehen ihm nach.',
        [
          [SIE, 'Eine Spur.'],
          [ER, 'Nur eine. Der Täter fährt Einrad.'],
        ],
      ],
      [
        'Schuss und Gegenschuss',
        Befragung,
        'Der Reifen kommt zurück, jetzt mit Huhn.',
        [
          [SIE, 'Haben Sie etwas gesehen?'],
          ['Oma', 'Ja. Einen Reifen.'],
          [SIE, 'Das sagen hier alle.'],
          ['Oma', 'Wer viel fragt, kriegt viel Antwort.'],
        ],
      ],
      [
        'Im Reifen',
        ImReifen,
        'Die Welt dreht sich. Das halbe Dorf läuft der Spur nach.',
        [
          [KM, 'Halt an!'],
          [BM, 'Wo?'],
          [KM, 'Hier!'],
          [BM, 'Da waren wir schon.'],
          [BM, 'Ich sehe das Problem nicht.'],
          [KM, 'Weil du gerade unten bist!'],
        ],
      ],
      [
        'Dorfstraße',
        Dorfstrasse,
        'Der Reifen kommt mit dem halben Gartenzaun. Die Sonderkommission misst.',
        [
          ['Crew', 'Der Reifen hat voll den Run.'],
          ['Nachbar', 'Er kommt gerade wieder.'],
          [SIE, 'Bitte. Wir arbeiten.'],
        ],
      ],
    ],
  },
  {
    titel: '5. Ankunft',
    bilder: [
      [
        'Totale',
        AmZiel,
        'Abend. Die Spur endet im Kornkreis, das ganze Dorf ist ihr gefolgt. Nur die Sonderkommission steht falsch herum. Erste Töne vom Soundcheck.',
      ],
      [
        'Totale',
        Einparken,
        'Ein Ufo parkt rückwärts ein, sehr vorsichtig. Vater und Kind weisen ein.',
      ],
      [
        'Halbnah',
        Parkplatz,
        'Klappstühle, Markise, Socken in Sandalen.',
        [
          ['Ufo-Mutter', 'Zwei Erwachsene, ein Kind. Wo können wir parken?'],
          [ER, 'Haben Sie einen Reifen gesehen?'],
          ['Ufo-Mutter', 'Wir haben keine Reifen.'],
          [ER, 'Dann scheiden Sie aus.'],
        ],
      ],
      [
        'Nah',
        Einladung,
        'Die Sängerin dreht sich zur Familie.',
        [['Sängerin', 'Un ihr? Kommt rein!']],
      ],
    ],
  },
  {
    titel: '6. Konzert',
    bilder: [
      [
        'Totale, Zoom',
        AufDemHuegel,
        'Unten spielt die Band. Oben kippelt der Reifen an der Kante.',
        [
          [KM, 'Ohne Bühne keine Leute.'],
          [BM, 'Die Leute sind schon da.'],
        ],
      ],
      [
        'Nah',
        Kante,
        'Der böse Muff schaukelt.',
        [[KM, 'Da kannste nix machen. Außer anders. Roll!']],
      ],
      [
        'Schnelle Schnitte',
        Donnert,
        'Reifen, Schlagzeug, Reifen, Bühnenrückwand. Die Musik drängt und bricht ab.',
      ],
      [
        'Totale, Stille',
        TuerAuf,
        'Die Ufo-Mutter braucht die Kühlbox und macht die Tür auf. Der Reifen rollt hinein. Plopp.',
      ],
      [
        'Halbnah',
        ImKofferraum,
        'Tür zu, die Band spielt sofort weiter.',
        [['Ufo-Kind', 'Mama, im Kofferraum cringt was.']],
      ],
    ],
  },
  {
    titel: '7. Rückgabe',
    bilder: [
      [
        'Totale',
        Rueckgabe,
        'Morgen. Das Ufo ist noch einmal zurückgekommen.',
        [['Ufo-Kind', 'Jeff dich.']],
      ],
      ['Nah, lange Stille', Verweigert, 'Zwei Augenpaare schauen heraus.', [[BM, 'Hab ihn.']]],
    ],
  },
  {
    titel: 'Schluss',
    bilder: [
      [
        'Halbtotale',
        NichtAmReifen,
        'Alle vier Räder sind dran. Der Bauer zieht den nächsten Kreis.',
        [
          [SIE, 'Der Reifen ist doch wieder dran?'],
          ['Bauer', 'Dann lag’s nicht am Reifen.'],
        ],
      ],
      ['Von oben', Schluss, 'Der nächste Kreis, daneben der Termin.'],
    ],
  },
];
export const BILDER = SZENEN.flatMap(({ bilder }) => bilder.map(([, Bild]) => Bild));
