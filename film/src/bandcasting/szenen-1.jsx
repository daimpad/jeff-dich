import { Fundstueck } from '../fundstuecke.jsx';
import { Element } from '../Element.jsx';
import { Umgebung } from '../Umgebung.jsx';
import { Postbote as Brieftraeger } from '../lost-in-translation/leute.jsx';
import { BETRETEN, FREUDE, GESTE, STAUNEN, tut } from '../musikwettbewerb/bilder.jsx';
import { Sabberspur, Teil } from '../musikwettbewerb/requisiten.jsx';
import { L } from '../weltstadt/strich.js';
import {
  Bewegt,
  Blick,
  Breit,
  Klein,
  Lebt,
  N,
  REDET,
  RUHIG,
  SORGE,
  STOLZ,
  T,
  TAG,
  ZWEIFEL,
  ding,
  seite,
} from './gemeinsam.jsx';
import * as K from './kulissen.jsx';
import * as P from './post.jsx';
import * as R from './requisiten.jsx';

/* Szenen 1 bis 4: Postflut, Plan der Muffs, das faire Verfahren, die Castingshow */

const { Volk, Showsaal, Showgegen, Oben, TurmBlick, Aussenwand } = K;

const wellig =
  (y, a = 40, w = 170, v = 0) =>
  (x) =>
    y + Math.sin(x / w + v) * a;
/** Bürgerhaus voller Post. hinten, mitte: Leute zwischen den Lagen */
const Postsaal = ({ hinten, mitte, vorn, h = [430, 640, 850], ohne = [] }) => (
  <>
    <Umgebung
      name="raeume/dorfgemeinschaftshaus_tag"
      bewegt
      ohne="schwarzes-brett stuhlstapel kuchentafel"
    />
    {!ohne.includes(0) && (
      <P.Lage name="h" hoehe={wellig(h[0], 55, 210)} mass={0.72} dunkel={0.42} />
    )}
    {hinten}
    {!ohne.includes(1) && (
      <P.Lage name="m" hoehe={wellig(h[1], 40, 160, 1)} mass={0.95} dunkel={0.2} />
    )}
    {mitte}
    {!ohne.includes(2) && <P.Lage name="v" hoehe={wellig(h[2], 34, 190, 2)} mass={1.2} />}
    {vorn}
  </>
);
const Bote = ({ pose, ...mehr }) => (
  <Lebt
    Teil={Brieftraeger}
    n="kommissar"
    licht={TAG}
    basis={560}
    pose={
      pose ??
      tut(
        {
          oberarm_links: 34,
          unterarm_links: 96,
          oberarm_rechts: 20,
          unterarm_rechts: 60,
          hand_form: 'faust',
        },
        REDET,
        0.6,
        -6,
      )
    }
    haelt={ding('links', R.Schaufel, mehr.basis ?? 560)}
    {...mehr}
  />
);

/* ---------- 1. Die Postflut ---------- */

const Postflut = () => (
  <Blick quer={[960, 540, 1080]} hoch={[420, 540, 1080]} eng={[0.42, 300]}>
    <Postsaal
      hinten={
        <>
          <Bote x={170} y={820} />
          <P.Schwall name="flut" von={[270, 420]} nach={[620, 720]} zahl={12} mass={0.8} />
          <T n="lehrer" x={1310} y={1010} basis={600} pose={tut({}, SORGE, -0.4)} />
          <T n="handwerkerin" x={1580} y={960} basis={600} pose={tut({}, SORGE, -0.5, 6)} />
        </>
      }
      mitte={
        <>
          <T n="saengerin" x={760} y={1150} basis={660} pose={tut({}, SORGE, -0.6, -5)} />
          <T n="schlagzeuger" x={1130} y={1210} basis={660} pose={tut({}, SORGE, -0.6, 4)} />
          <T
            n="bassistin"
            x={1430}
            y={1110}
            basis={660}
            pose={tut(GESTE.haende_am_mund, STAUNEN, -0.6, 5)}
          />
          <T
            n="pinkfigur"
            x={480}
            y={1010}
            basis={660}
            pose={tut({ ...GESTE.jubel }, { ...STAUNEN, auf: 0.7 }, -0.6, -8)}
          />
        </>
      }
    />
  </Blick>
);
const Mails = () => (
  <Blick quer={[960, 640, 520]} hoch={[960, 620, 800]}>
    <Postsaal h={[300, 480, 820]} vorn={null} mitte={<R.Laptop x={960} y={800} mass={1.15} />} />
  </Blick>
);
const Schaufelt = () => (
  <Blick quer={[330, 560, 560]} hoch={[290, 560, 900]}>
    <Postsaal
      hinten={
        <>
          <Bote x={190} y={1010} basis={760} />
          <P.Schwall name="s2" von={[330, 420]} nach={[620, 760]} zahl={10} />
        </>
      }
      h={[430, 700, 900]}
    />
  </Blick>
);
const Untergegangen = () => (
  <Blick quer={[900, 640, 460]} hoch={[900, 620, 760]}>
    <Postsaal
      h={[380, 560, 740]}
      mitte={
        <T
          n="pinkfigur"
          x={900}
          y={1218}
          basis={900}
          pose={{ oberarm_rechts: 164, unterarm_rechts: 4, hand_form: 'faust' }}
          haelt={ding('rechts', R.CDBild, 900, 1.15)}
        />
      }
    />
  </Blick>
);
const BisZumHals = ({ satz = true }) => (
  <Blick quer={[960, 560, 400]} hoch={[960, 560, 640]}>
    <Postsaal
      h={[250, 420, 690]}
      mitte={
        <T
          n="gitarrist"
          x={960}
          y={1370}
          basis={1000}
          pose={tut({}, satz ? { ...SORGE, auf: 0.35 } : SORGE, 0, -4)}
        />
      }
    />
  </Blick>
);
const AlleNicken = () => (
  <Blick quer={[960, 600, 620]} hoch={[960, 580, 900]} eng={[0.55, 960]}>
    <Postsaal
      h={[360, 520, 790]}
      hinten={
        <>
          <T
            n="lehrer"
            x={700}
            y={1010}
            basis={760}
            pose={tut({}, { ...SORGE, lid: 0.5 }, 0.2, 9)}
          />
          <T
            n="handwerkerin"
            x={1210}
            y={980}
            basis={760}
            pose={tut({}, { ...SORGE, lid: 0.7 }, -0.2, -9)}
          />
        </>
      }
      mitte={
        <>
          <T
            n="saengerin"
            x={820}
            y={1230}
            basis={820}
            pose={tut({}, { ...SORGE, lid: 0.6 }, 0.2, -8)}
          />
          <T
            n="schlagzeuger"
            x={1060}
            y={1330}
            basis={820}
            pose={tut({}, { ...SORGE, lid: 0.4 }, 0, 8)}
          />
          <T n="bassistin" x={1330} y={1180} basis={820} pose={tut({}, SORGE, -0.3, 6)} />
          <T
            n="pinkfigur"
            x={600}
            y={1080}
            basis={820}
            pose={tut({}, { ...SORGE, lid: 0.5 }, 0.3, 8)}
          />
        </>
      }
    />
  </Blick>
);

/* ---------- 2. Der Plan der Muffs ---------- */

const Drin = <P.Lage name="fenster" hoehe={wellig(330, 30, 130)} mass={0.86} dunkel={0.22} />;
const Lauschen = () => (
  <Blick quer={[960, 600, 960]} hoch={[1010, 590, 1000]} eng={[0.62, 1010]}>
    <Aussenwand drinnen={Drin}>
      <Klein tag x={800} y={722} bild="meckert_halb_rechts" mass={0.78} />
      <P.Sendung art="paket" i={7} x={1290} y={968} mass={1.3} dreh={-3} />
      <Breit tag x={1230} y={930} bild="gelangweilt_halb_links" mass={0.88} />
      <Fundstueck name="fischgraete" x={420} y={985} mass={0.6} dreh={14} />
    </Aussenwand>
  </Blick>
);
/** Von drinnen: platt an der Scheibe */
const Platt = () => (
  <Blick quer={[960, 560, 620]} hoch={[960, 560, 800]}>
    <Teil>
      <path d="M0 0H1920V1080H0Z" fill="#3b5a4c" />
      <path d="M470 60H1450V900H470Z" fill="#a9cfd6" stroke={L} strokeWidth={6} />
      <path d="M470 640Q900 590 1450 650V900H470Z" fill="#5f8f46" />
      <path
        d="M560 640l40 -90l40 90zM1260 640l50 -120l50 120zM1330 650l40 -90l36 92z"
        fill="#2f5a3a"
        stroke={L}
        strokeWidth={4}
      />
    </Teil>
    <Klein tag x={950} y={888} bild="meckert_vorn" mass={2.1} quetsch={0.96} />
    <Teil>
      <path
        d="M700 520Q660 660 720 780M1210 470Q1270 620 1220 780"
        fill="none"
        stroke="#e2f2ea"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        fillRule="evenodd"
        d="M400 -10H1520V970H400ZM474 64L470 896L1450 898L1446 62Z"
        fill="#7d5732"
        stroke={L}
        strokeWidth={6}
      />
      <path d="M400 896H1520V970H400Z" fill="#4f341f" stroke={L} strokeWidth={5} />
    </Teil>
    <P.Lage name="innen" hoehe={wellig(890, 24, 130)} mass={1} />
  </Blick>
);
const GuteIdee = () => (
  <Blick quer={[1210, 790, 400]} hoch={[1200, 770, 640]}>
    <Aussenwand drinnen={Drin}>
      <Bewegt regie="paeckchen" um={[1190, 1060]}>
        <P.Sendung art="paket" i={7} x={1190} y={1000} mass={1.5} dreh={-3} />
      </Bewegt>
      <Breit tag x={1230} y={940} bild="stimmt_zu_halb_links" mass={1} />
      <Sabberspur x1={1120} x2={1240} y={948} dicke={11} />
    </Aussenwand>
  </Blick>
);
const Denkt = () => (
  <Blick quer={[860, 610, 340]} hoch={[915, 600, 560]}>
    <Aussenwand drinnen={Drin}>
      <Klein tag x={840} y={724} bild="ratlos_halb_rechts" mass={1.15} />
    </Aussenwand>
  </Blick>
);
const Wen = () => (
  <Blick quer={[1040, 720, 620]} hoch={[1040, 700, 1000]} eng={[0.66, 1040]}>
    <Aussenwand drinnen={Drin}>
      <Klein tag x={800} y={722} bild="gelangweilt_halb_rechts" mass={0.95} />
      <Breit tag x={1300} y={940} bild="selbstzufrieden_halb_links" mass={0.92} />
    </Aussenwand>
  </Blick>
);
const LangerBlick = () => (
  <Blick quer={[960, 690, 270]} hoch={[960, 690, 420]}>
    <Aussenwand drinnen={Drin}>
      <Breit tag x={960} y={950} bild="gelangweilt_vorn" mass={1.4} />
    </Aussenwand>
  </Blick>
);
const Selber = () => (
  <Blick quer={[850, 590, 300]} hoch={[920, 590, 520]}>
    <Aussenwand drinnen={Drin}>
      <Klein tag x={830} y={724} bild="selbstzufrieden_halb_rechts" mass={1.3} />
    </Aussenwand>
  </Blick>
);
const Eingeworfen = () => (
  <Blick quer={[960, 620, 400]} hoch={[960, 630, 640]}>
    <Aussenwand drinnen={Drin}>
      <P.Schmuddelbrief x={1130} y={622} dreh={16} mass={0.9} />
      <Teil>
        <path d="M944 674H1404V716H944Z" fill="#8a4a2c" stroke={L} strokeWidth={4} />
      </Teil>
      <Klein tag x={860} y={724} bild="ertappt_halb_rechts" mass={0.9} />
    </Aussenwand>
  </Blick>
);

/* ---------- 3. Ein faires Verfahren ---------- */

const mulde = (tief) => (x) => tief - 330 * Math.min(1, Math.abs(x - 960) / 900) ** 2.4;
const Mulde = ({ children, vorn, rand = 1000 }) => (
  <>
    <Umgebung
      name="raeume/dorfgemeinschaftshaus_tag"
      bewegt
      ohne="schwarzes-brett stuhlstapel kuchentafel"
    />
    <P.Lage name="u1" hoehe={(x) => mulde(700)(x) - 90} mass={0.8} dunkel={0.42} />
    <P.Lage name="u2" hoehe={mulde(860)} mass={0.95} dunkel={0.18} />
    {children}
    <P.Lage name="u3" hoehe={mulde(rand)} mass={1.15} />
    {vorn}
  </>
);
const Beratung = () => (
  <Blick quer={[960, 600, 960]} hoch={[960, 600, 1000]} eng={[0.5, 990]}>
    <Mulde>
      <T
        n="gitarrist"
        x={560}
        y={1010}
        basis={560}
        blick="rechts"
        pose={seite({ oberarm_nah: 20, unterarm_nah: 70 }, RUHIG)}
      />
      <T n="saengerin" x={750} y={1000} basis={560} pose={tut(GESTE.arme_zu, RUHIG, 0.5)} />
      <T
        n="bassistin"
        x={940}
        y={1020}
        basis={560}
        pose={tut(GESTE.gruss('links'), REDET, 0.4, -4)}
      />
      <T
        n="schlagzeuger"
        x={1150}
        y={1010}
        basis={560}
        pose={tut(GESTE.huefte('links'), RUHIG, -0.5)}
      />
      <T n="pinkfigur" x={1320} y={1020} basis={560} blick="links" pose={seite({}, RUHIG)} />
      <T
        n="lehrer"
        x={1500}
        y={990}
        basis={560}
        blick="links"
        pose={seite({ oberarm_nah: 30, unterarm_nah: 90 }, STOLZ)}
      />
    </Mulde>
  </Blick>
);
const VonHier = () => (
  <Blick quer={[960, 560, 480]} hoch={[960, 580, 760]} eng={[0.8, 960]}>
    <Mulde rand={860}>
      <T
        n="schlagzeuger"
        x={800}
        y={1090}
        basis={760}
        blick="rechts"
        pose={seite({ oberarm_nah: 36, unterarm_nah: 60 }, REDET)}
      />
      <T
        n="pinkfigur"
        x={1110}
        y={1010}
        basis={820}
        blick="links"
        pose={seite({ kopf: -6 }, { ...SORGE, auf: 0.2 })}
      />
    </Mulde>
  </Blick>
);
const TafelAuf = () => (
  <Blick quer={[960, 560, 900]} hoch={[1010, 560, 1000]} eng={[0.42, 1080]}>
    <Mulde>
      <Bewegt regie="tafel" um={[1080, 990]}>
        <R.Systemtafel x={1080} y={990} mass={0.98} />
      </Bewegt>
      <T
        n="lehrer"
        x={620}
        y={1010}
        basis={640}
        pose={tut(
          {
            oberarm_links: 72,
            unterarm_links: 20,
            hand_form_links: 'zeigen',
            ...GESTE.huefte('rechts'),
          },
          STOLZ,
          0.6,
          -4,
        )}
      />
    </Mulde>
  </Blick>
);
const TafelNah = () => (
  <Blick quer={[1010, 640, 300]} hoch={[960, 640, 560]}>
    <Mulde>
      <R.Systemtafel x={1080} y={990} mass={0.98} />
    </Mulde>
  </Blick>
);
const LehrerNah = () => (
  <Blick quer={[880, 500, 330]} hoch={[880, 510, 520]}>
    <Mulde rand={900}>
      <R.Systemtafel x={1190} y={1080} mass={1.3} />
      <T
        n="lehrer"
        x={860}
        y={1300}
        basis={1100}
        pose={tut(
          { oberarm_rechts: 30, unterarm_rechts: 126, hand_form_rechts: 'zeigen' },
          { ...REDET, lid: 0.35 },
          0,
          5,
        )}
      />
    </Mulde>
  </Blick>
);
const Nicken = () => (
  <Blick quer={[960, 560, 560]} hoch={[960, 560, 860]} eng={[0.52, 960]}>
    <Mulde rand={860}>
      <T
        n="handwerkerin"
        x={560}
        y={1060}
        basis={760}
        pose={tut({}, { ...ZWEIFEL, braue: 0.8 }, 0.3, 8)}
      />
      <T
        n="gitarrist"
        x={760}
        y={1190}
        basis={760}
        pose={tut({}, { ...ZWEIFEL, lid: 0.6 }, 0.2, -7)}
      />
      <T
        n="saengerin"
        x={960}
        y={1130}
        basis={760}
        pose={tut({}, { braue: 0.8, lid: 0.5, winkel: 0.2 }, 0, 6)}
      />
      <T
        n="schlagzeuger"
        x={1160}
        y={1190}
        basis={760}
        pose={tut({}, { braue: 0.9, winkel: -0.2 }, -0.3, -5)}
      />
      <T
        n="pinkfigur"
        x={1360}
        y={1000}
        basis={760}
        pose={tut({}, { braue: 0.9, lid: 0.7, winkel: 0.4 }, -0.2, 9)}
      />
    </Mulde>
  </Blick>
);
const Fluestern = () => (
  <Blick quer={[960, 530, 330]} hoch={[960, 530, 620]} eng={[0.62, 960]}>
    <Mulde rand={900}>
      <T
        n="schlagzeuger"
        x={1130}
        y={1340}
        basis={1020}
        blick="links"
        pose={seite(
          { kopf: 6, oberarm_nah: 40, unterarm_nah: 118 },
          { braue: 0.6, auf: 0.25, winkel: -0.2 },
        )}
      />
      <T
        n="saengerin"
        x={830}
        y={1290}
        basis={1020}
        pose={tut({}, { braue: 0.6, lid: 0.45, winkel: 0.5 }, 0.8, 5)}
      />
    </Mulde>
  </Blick>
);
const CrewKid = () => (
  <Blick quer={[960, 620, 480]} hoch={[960, 620, 780]} eng={[0.5, 960]}>
    <Mulde rand={770}>
      <T n="gitarrist" x={560} y={1150} basis={800} blick="rechts" pose={seite({}, STAUNEN)} />
      <T
        n="crew-3"
        x={960}
        y={1080}
        basis={880}
        pose={tut(
          { ...GESTE.jubel, oberarm_links: 90, unterarm_links: 60 },
          { ...FREUDE, auf: 0.7 },
          0,
          -6,
        )}
      />
      <T n="bassistin" x={1370} y={1100} basis={800} blick="links" pose={seite({}, STAUNEN)} />
      <P.Sendung art="brief" i={4} x={890} y={600} dreh={-24} mass={0.8} />
      <P.Sendung art="cd" i={2} x={1130} y={640} dreh={10} mass={0.8} />
    </Mulde>
  </Blick>
);
const MeinGedanke = () => (
  <Blick quer={[960, 560, 460]} hoch={[960, 580, 740]} eng={[0.74, 960]}>
    <Mulde rand={840}>
      <T
        n="lehrer"
        x={810}
        y={1160}
        basis={840}
        blick="rechts"
        pose={seite(
          { oberarm_nah: 44, unterarm_nah: 96, hand_form_nah: 'zeigen' },
          { ...REDET, lid: 0.4 },
        )}
      />
      <T
        n="crew-3"
        x={1130}
        y={1010}
        basis={840}
        blick="links"
        pose={seite({ kopf: -10 }, { ...FREUDE, auf: 0 })}
      />
    </Mulde>
  </Blick>
);

/* ---------- 4. Die Castingshow ---------- */

const Show = () => (
  <Blick quer={[960, 540, 1080]} hoch={[1040, 540, 1080]}>
    <Showsaal kran={{ zahl: 0 }}>
      <Volk name="s4" stimmung="jubel" fans={1290} />
    </Showsaal>
  </Blick>
);
const Nagelt = () => (
  <Blick quer={[930, 250, 470]} hoch={[930, 330, 700]}>
    <Showsaal kran={{ zahl: 0, haken: 420 }} tisch={false}>
      <Element name="leiter" x={760} y={860} mass={2.1} />
      <N
        n="handwerkerin"
        x={748}
        y={470}
        basis={520}
        frei
        blick="rechts"
        pose={seite(
          {
            oberarm_nah: 104,
            unterarm_nah: 26,
            oberarm_fern: 84,
            unterarm_fern: 20,
            hand_form: 'faust',
          },
          { ...REDET, auf: 0.4 },
        )}
      />
      <N n="lehrer" x={1230} y={860} basis={560} blick="links" pose={seite({ kopf: -14 }, STOLZ)} />
    </Showsaal>
  </Blick>
);
const Hoch = () => (
  <Blick quer={[960, 540, 1080]} hoch={[960, 540, 1080]}>
    <TurmBlick />
  </Blick>
);
const JuryOben = ({ tun, ...mehr }) => (
  <Blick quer={[960, 620, 860]} hoch={[960, 560, 1080]} eng={[0.37, 960]}>
    <Oben tun={tun} {...mehr} />
  </Blick>
);
const JuryVoll = () => (
  <JuryOben
    tun={{
      buergermeister: [tut(GESTE.winken('rechts'), FREUDE, 0, 3)],
      sickelzahn: [tut({}, STOLZ, 0, 5)],
      pfauenfigur: [tut({}, STOLZ, 0.3, -5)],
      spiegelfigur: [tut({}, STOLZ, 0, 4)],
    }}
  />
);
const Warum = () => (
  <Blick quer={[900, 600, 440]} hoch={[910, 610, 720]} eng={[0.85, 920]}>
    <Showgegen>
      <Volk
        name="s4b"
        blick="vorn"
        stimmung="neugier"
        von={100}
        bis={1820}
        reihen={[
          [800, 76],
          [850, 84],
        ]}
      />
      <N
        n="bassistin"
        x={780}
        y={1130}
        basis={800}
        blick="rechts"
        pose={seite(
          { kopf: -12, oberarm_nah: 50, unterarm_nah: 70, hand_form_nah: 'zeigen' },
          { ...ZWEIFEL, auf: 0.3 },
        )}
      />
      <N
        n="pinkfigur"
        x={1060}
        y={1060}
        basis={840}
        blick="links"
        pose={seite({ kopf: -8 }, { ...FREUDE, auf: 0.3 })}
      />
    </Showgegen>
  </Blick>
);
export const SickelNah = ({
  gesicht = { ...REDET, lid: 0.5, winkel: 0.9 },
  haltung = { ...GESTE.gruss('links') },
  kopf = 6,
  x = 770,
  traegt,
  blick_x = 0,
}) => (
  <Blick quer={[x, 560, 440]} hoch={[x, 560, 720]}>
    <Oben
      tun={{
        sickelzahn: [tut(haltung, gesicht, blick_x, kopf)],
        pfauenfigur: [tut({}, RUHIG, -0.4)],
        buergermeister: [tut({}, RUHIG, 0.4)],
      }}
      traegt={traegt ? { sickelzahn: traegt } : {}}
    />
  </Blick>
);
const Erklaert = () => (
  <Blick quer={[1010, 640, 640]} hoch={[1010, 620, 880]}>
    <Showsaal tisch={false} kran={{ zahl: 0 }}>
      <N
        n="lehrer"
        x={1240}
        y={880}
        basis={560}
        pose={tut(
          {
            oberarm_rechts: 74,
            unterarm_rechts: 10,
            hand_form_rechts: 'zeigen',
            ...GESTE.gruss('links'),
          },
          REDET,
          -0.4,
          4,
        )}
      />
      <Volk
        name="s4c"
        stimmung="neugier"
        reihen={[
          [1010, 80],
          [1070, 90],
        ]}
      />
    </Showsaal>
  </Blick>
);
const NICKT = [
  tut({}, { braue: 0.6, lid: 0.6, winkel: 0.6 }, 0, 8),
  tut({}, { braue: 0.7, lid: 0.8, winkel: 0.8 }, 0, -8),
  tut(GESTE.arme_zu, { braue: 0.5, lid: 0.5, winkel: 0.5 }, 0, 5),
  tut(GESTE.klatschen, { braue: 0.5, lid: 0.2, winkel: 0.8 }, 0, -4),
];
export const Wohlwollen = ({
  name = 'nick',
  quer = [960, 760, 560],
  hoch = [960, 740, 880],
  posen = NICKT,
  stimmung = 'neugier',
  ...mehr
}) => (
  <Blick {...{ quer, hoch }}>
    <Showgegen>
      <Volk
        name={name}
        blick="vorn"
        stimmung={stimmung}
        posen={posen}
        von={60}
        bis={1860}
        reihen={[
          [800, 74],
          [850, 78],
          [905, 84],
          [965, 90],
          [1030, 98],
          [1100, 106],
        ]}
        {...mehr}
      />
    </Showgegen>
  </Blick>
);
const Beteiligung = () => (
  <Blick quer={[1010, 560, 460]} hoch={[1000, 580, 760]} eng={[0.72, 1000]}>
    <Showsaal tisch={false} kran={{ zahl: 0 }}>
      <N
        n="gitarrist"
        x={820}
        y={1110}
        basis={760}
        blick="rechts"
        pose={seite({ oberarm_nah: 56, unterarm_nah: 60 }, { ...ZWEIFEL, auf: 0.35 })}
      />
      <N
        n="lehrer"
        x={1190}
        y={1120}
        basis={800}
        blick="links"
        pose={seite({ oberarm_nah: 24, unterarm_nah: 80, kopf: -4 }, STOLZ)}
      />
    </Showsaal>
  </Blick>
);
const OmaFragt = () => (
  <Blick quer={[960, 660, 420]} hoch={[960, 660, 680]}>
    <Showgegen>
      <Volk
        name="oma"
        blick="vorn"
        von={300}
        bis={1620}
        reihen={[
          [860, 84],
          [920, 90],
        ]}
        frei={[[850, 1070]]}
      />
      <N
        n="oma"
        x={960}
        y={1170}
        basis={800}
        pose={tut(GESTE.gruss('rechts'), { ...REDET, auf: 0.4 }, 0.2, -5)}
      />
    </Showgegen>
  </Blick>
);
const Transparenz = () => (
  <Blick quer={[960, 590, 420]} hoch={[960, 590, 640]}>
    <Showsaal
      tisch={false}
      kran={false}
      kugelmass={1.05}
      wild={
        <N
          n="lehrer"
          x={0}
          y={630}
          basis={920}
          frei
          pose={tut(
            { oberarm_rechts: 60, unterarm_rechts: 96, oberarm_links: 60, unterarm_links: 96 },
            { ...REDET, braue: 0.8 },
            0,
            3,
          )}
        />
      }
    />
  </Blick>
);
const Traene = () => (
  <Blick quer={[960, 555, 230]} hoch={[960, 570, 420]}>
    <Showgegen>
      <N
        n="bauer"
        x={960}
        y={1230}
        basis={1080}
        pose={tut(GESTE.hand_am_mund, { braue: 0.9, lid: 0.5, winkel: 0.7 }, 0, 6)}
      />
      <Bewegt regie="traene" um={[946, 582]}>
        <Teil x={946} y={582} mass={0.5}>
          <path
            d="M0 -22Q16 2 10 14Q0 24 -10 14Q-16 2 0 -22Z"
            fill="#8fbcc0"
            stroke={L}
            strokeWidth={3}
          />
        </Teil>
      </Bewegt>
    </Showgegen>
  </Blick>
);
const Schuetteln = () => (
  <Blick quer={[960, 640, 600]} hoch={[980, 640, 900]} eng={[0.55, 985]}>
    <Showgegen>
      <Volk
        name="schuettel"
        blick="vorn"
        posen={NICKT}
        von={60}
        bis={1860}
        reihen={[
          [790, 72],
          [835, 78],
        ]}
      />
      <N
        n="saengerin"
        x={700}
        y={1090}
        basis={700}
        pose={tut({}, { ...BETRETEN, blick_y: 0, lid: 0.7 }, 0.5, -10)}
      />
      <N
        n="gitarrist"
        x={890}
        y={1120}
        basis={700}
        pose={tut(GESTE.arme_zu, { ...ZWEIFEL, lid: 0.7 }, 0.5, -10)}
      />
      <N
        n="schlagzeuger"
        x={1090}
        y={1120}
        basis={700}
        pose={tut(GESTE.arme_zu, { ...ZWEIFEL, lid: 0.7 }, 0.5, -10)}
      />
      <N
        n="bassistin"
        x={1270}
        y={1060}
        basis={700}
        pose={tut({}, { ...ZWEIFEL, lid: 0.7 }, 0.5, -10)}
      />
    </Showgegen>
  </Blick>
);

const KM = 'De biese Muff';
const BM = 'De breide Muff';
export const TEIL1 = [
  {
    titel: 'Die Postflut',
    bilder: [
      [
        'Totale',
        Postflut,
        'Bürgerhaus, Tag. Post bis zum Bühnenvorhang. Der Postbote schaufelt durchs Fenster nach.',
        [['Postbote', 'Noch wat.', 'im Takt']],
      ],
      ['Detail', Mails, 'Im Sekundentakt neue E-Mails.', []],
      ['Halbnah', Schaufelt, 'Nächste Schaufel.', [['Postbote', 'Un noch wat.', 'im Takt']]],
      [
        'Nah',
        Untergegangen,
        'Die pinkfigur geht unter. Dann taucht ihre Faust wieder auf, mit einer CD.',
        [],
      ],
      [
        'Großaufnahme',
        BisZumHals,
        'Der Gitarrist steckt bis zum Hals in Post.',
        [
          [
            'Gitarrist',
            'Hoffentlich kriegen wir genügend Bands für dieses Jahr zusammen.',
            'besorgt',
          ],
        ],
      ],
      ['Halbnah, Gegenschuss', AlleNicken, 'Alle nicken besorgt.', []],
    ],
  },
  {
    titel: 'Der Plan der Muffs',
    bilder: [
      [
        'Halbtotale, von außen',
        Lauschen,
        'De biese Muff klebt am Fenster, de breide Muff sabbert auf ein Paket.',
        [],
      ],
      [
        'Großaufnahme, von innen',
        Platt,
        'Platt an der Scheibe.',
        [
          [
            KM,
            'Ich muss unbedingt verhindern, dat da ’ne gute Band spielt. Da sollen nur die schlechtesten hin. Die, die keiner leiden kann.',
            'bissig',
          ],
        ],
      ],
      [
        'Nah',
        GuteIdee,
        'Das Paket weicht langsam auf.',
        [
          [BM, 'Dat is ’ne gute Idee.', 'langsam'],
          [KM, 'Ja. Die kommt ja auch von mir.', 'aus dem Off'],
        ],
      ],
      [
        'Großaufnahme',
        Denkt,
        'Er denkt nach. Man sieht, dass es anstrengend ist.',
        [[KM, 'Dafür braucht et wen, der überhaupt nix kann.', 'grübelnd']],
      ],
      [
        'Halbnah',
        Wen,
        'De breide Muff ist sich sicher.',
        [
          [BM, 'Da kenn ich einen.', 'zufrieden'],
          [KM, 'Wen?', 'schnell'],
        ],
      ],
      ['Detail, Augen', LangerBlick, 'De breide Muff schaut ihn lange an. Sehr lange.', []],
      [
        'Großaufnahme',
        Selber,
        'Bei de biese Muff fällt der Groschen, nur in das falsche Fach.',
        [[KM, 'Genau. Wir spielen selber.', 'stolz']],
      ],
      [
        'Detail',
        Eingeworfen,
        'Ein schmuddeliger Umschlag rutscht durch den Fensterspalt in die Flut und ist weg.',
        [],
      ],
    ],
  },
  {
    titel: 'Ein faires Verfahren',
    bilder: [
      [
        'Totale',
        Beratung,
        'Band und Team haben sich eine Mulde in die Post gegraben.',
        [
          [
            'Bassistin',
            'Ich will Junge dabeihaben. Die noch nie auf einer Bühne standen.',
            'bestimmt',
          ],
        ],
      ],
      [
        'Nah, von der Seite',
        VonHier,
        'Zwei weitere Wünsche.',
        [
          ['Schlagzeuger', 'Und welche von hier.', 'ruhig'],
          ['pinkfigur', 'Und ein paar, die man kennt. Sonst kommt ja keiner.', 'nüchtern'],
        ],
      ],
      [
        'Halbtotale',
        TafelAuf,
        'Der Lehrer klappt eine Tafel auf. Sie ist schon vollgeschrieben.',
        [
          [
            'Lehrer',
            'Bekanntheit zählt negativ, Unbekanntheit positiv und Bescheidenheit doppelt.',
            'sachlich',
          ],
        ],
      ],
      [
        'Detail',
        TafelNah,
        'Die Kamera sucht den roten Faden.',
        [['Lehrer', 'Außer, jemand ist stolz darauf.', 'aus dem Off']],
      ],
      [
        'Großaufnahme',
        LehrerNah,
        'Er strahlt vor Gerechtigkeit.',
        [
          [
            'Lehrer',
            'Wer sich benachteiligt fühlt, bekommt einen Punkt. Wer keinen Punkt bekommt, darf sich benachteiligt fühlen.',
            'mild',
          ],
        ],
      ],
      ['Halbnah', Nicken, 'Stille. Dann nicken alle, einer nach dem anderen.', []],
      [
        'Großaufnahme, zu zweit',
        Fluestern,
        'Sie nickt weiter, während sie antwortet.',
        [
          ['Schlagzeuger', 'Hast du das verstanden?', 'flüstert'],
          ['Sängerin', 'Kein Wort.', 'nickend'],
        ],
      ],
      [
        'Nah',
        CrewKid,
        'Ein Crew-Kid taucht aus den Paketen auf.',
        [
          [
            'Crew-Kid',
            'Hey, das ist doch ganz easy. Wie in dieser Show. Mit dem Dings. Dieter … Dieter … egal. Die Acts performen, die Jury judged, fertig. Total easy peasy.',
            'sprudelnd',
          ],
        ],
      ],
      [
        'Nah, von der Seite',
        MeinGedanke,
        'Der Lehrer erkennt sich darin wieder.',
        [['Lehrer', 'Das ist, stark vereinfacht, genau mein Gedanke.', 'großzügig']],
      ],
    ],
  },
  {
    titel: 'Die Castingshow',
    bilder: [
      [
        'Totale',
        Show,
        'Derselbe Saal, nicht wiederzuerkennen: Glitzer, dichtes Publikum, eine riesige durchsichtige Kugel, ein alter Kran durch die Dachluke.',
        [],
      ],
      [
        'Halbnah, von unten',
        Nagelt,
        'Die Handwerkerin nagelt das Schild an den Kran.',
        [
          ['Handwerkerin', 'Vier trägt der. Bei fünf ist Schluss.', 'trocken'],
          ['Lehrer', 'Wir losen genau vier aus.', 'beruhigend'],
        ],
      ],
      ['Froschperspektive', Hoch, 'Die Kamera fährt am Jurytisch hoch. Und weiter hoch.', []],
      [
        'Halbtotale',
        JuryVoll,
        'Ganz oben: Bürgermeister, Sickelzahn, Pfauenmensch, die Schöne. Hier wohnt schon der Kauz.',
        [],
      ],
      [
        'Nah, von unten nach oben',
        Warum,
        'Unten legen zwei den Kopf in den Nacken.',
        [
          ['Bassistin', 'Warum die drei?', 'misstrauisch'],
          ['pinkfigur', 'Wir wollten eine unabhängige Jury.', 'arglos'],
        ],
      ],
      [
        'Nah',
        () => <SickelNah />,
        'Antwort von oben.',
        [
          [
            'Sickelzahn',
            'Wir sind völlig unabhängig. Vor allem von anderen Meinungen.',
            'geschmeichelt',
          ],
        ],
      ],
      [
        'Halbtotale',
        Erklaert,
        'Der Lehrer erklärt dem Saal das System.',
        [
          [
            'Lehrer',
            'Sind alle Hände oben, kommt die Band in die Kugel. Sind nicht alle Hände oben, kommt sie auch in die Kugel. Sonst wäre es ungerecht.',
            'feierlich',
          ],
        ],
      ],
      ['Halbtotale, Gegenschuss', () => <Wohlwollen />, 'Das Publikum nickt wohlwollend.', []],
      [
        'Nah, von der Seite',
        Beteiligung,
        'Der Gitarrist versucht es mit Logik.',
        [
          ['Gitarrist', 'Und wozu dann die Hände?', 'ratlos'],
          ['Lehrer', 'Für die Beteiligung.', 'milde'],
        ],
      ],
      [
        'Nah',
        OmaFragt,
        'Die Oma will es genau wissen.',
        [['Oma', 'Und wer gewinnt?', 'praktisch']],
      ],
      [
        'Großaufnahme, durch die Kugel',
        Transparenz,
        'Der Lehrer steht hinter der Kugel und ist bestens zu sehen.',
        [
          [
            'Lehrer',
            'Am Ende zieht jemand eine Band heraus. Mit offenen Augen, aus einer durchsichtigen Kugel. Wegen der Transparenz.',
            'ergriffen',
          ],
        ],
      ],
      ['Detail', Traene, 'Ein bewunderndes Raunen. Der Bauer wischt sich eine Träne weg.', []],
      [
        'Halbnah',
        Schuetteln,
        'Nur die vier von der Band schütteln den Kopf, alle im selben Takt.',
        [],
      ],
    ],
  },
];
