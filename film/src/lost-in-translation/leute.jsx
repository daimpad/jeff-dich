import { F } from './leben.jsx';
import * as R from './requisiten.jsx';
import { L } from '../weltstadt/strich.js';

/* Neue Leute der Geschichte: vorhandene bewegliche Figuren in anderen Farben, mit eigenem Kopfputz */

/** Tauscht Farben im Rig; außerhalb der Komponente anlegen, damit die Funktion dieselbe bleibt */
const farben = (liste) => (svg) =>
  svg.replace(/#[0-9a-f]{6}/gi, (f) => liste[f.toUpperCase()] ?? f);

const BLOND = farben({
  '#C98F62': '#E08A7A',
  '#996D4A': '#A85B50',
  '#DDAE84': '#F0AD9C',
  '#4FA3A0': '#E9B628',
  '#3A7976': '#B5851A',
  '#3A2A1A': '#D8D2C4',
  '#1F1916': '#A09B91',
  '#D9D5CA': '#0F4A46',
  '#E6E4DC': '#14605A',
  '#AAA9A3': '#0A302E',
});
const DIRNDL = farben({
  '#C98F62': '#8FBF9A',
  '#996D4A': '#5F8F6E',
  '#EBC3A0': '#B9DDC0',
  '#8300E9': '#E42441',
  '#6400B1': '#A8182F',
  '#6B5B3E': '#0F4A46',
  '#4F432E': '#0A302E',
  '#51452F': '#0A302E',
  '#3B241A': '#D9701C',
  '#4A2E1C': '#A8501A',
});
const POST = farben({
  '#5E6B6E': '#0F4A46',
  '#464F51': '#0A302E',
  '#46524F': '#0A302E',
  '#9DB4D6': '#E3A24F',
  '#7789A3': '#B07632',
  '#3A3428': '#0A302E',
  '#2B261E': '#062220',
});
const KITTEL = farben({ '#6B7F3A': '#0F4A46', '#4F5E2B': '#0A302E', '#C42A40': '#E9B628' });
const ALT = farben({
  '#D92B6A': '#EFEBE0',
  '#941D48': '#B9B4A6',
  '#A81F5C': '#CFCABB',
  '#7C1744': '#A8A395',
  '#E9B628': '#F6F1E4',
  '#47698F': '#6B5B3E',
  '#334C67': '#4F432E',
  '#7C9DBF': '#8E7C58',
  '#E42441': '#0F4A46',
  '#8300E9': '#8E7C58',
  '#F3ECDA': '#7a2434',
  '#F1E9D6': '#7a2434',
});

export const Schwabe = (props) => (
  <Kostuem
    n="buerger-4"
    kleide={KITTEL}
    traegt={props.blick ? undefined : <R.Sprechgarnitur y={248} b={56} />}
    {...props}
  />
);
export const Berliner = (props) => (
  <Kostuem
    n="altenpfleger"
    kleide={BLOND}
    traegt={props.blick ? undefined : <R.Sprechgarnitur y={238} b={50} />}
    {...props}
  />
);
export const Bayerin = (props) => <Kostuem n="handwerkerin" kleide={DIRNDL} {...props} />;
export const Postbote = (props) => (
  <Kostuem n="kommissar" kleide={POST} traegt={<R.Postmuetze y={186} />} {...props} />
);
/** Weißer Rauschebart (`traegt`) */
const Bart = (
  <path
    d="M-46 262Q-58 330 -34 372Q-22 350 -18 396Q0 372 6 420Q18 384 30 398Q30 356 46 366Q60 320 46 262Q30 296 12 300Q0 288 -14 300Q-34 294 -46 262Z"
    fill="#EFEBE0"
    stroke={L}
    strokeWidth={5}
    strokeLinejoin="round"
  />
);
/** Der Enkel: dieselbe Nase, dieselben Ohren, nur sechzig Jahre älter */
export const Enkel = (props) => (
  <Kostuem n="punkfan" wer="Alter Herr" kleide={ALT} traegt={Bart} {...props} />
);

/** Wie F, aber die Umkleide gilt auch in der Großaufnahme */
function Kostuem({ kleide, ...props }) {
  return <F {...props} kleide={kleide} />;
}
