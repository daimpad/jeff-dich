import { FEINHAAR } from './feinhaar.js';

/**
 * Feinzeichnung für Großaufnahmen: Strähnen im Haar und ruhige Tonstufen im Gesicht, in den Farben der Figur.
 * Umriss, Linien und Züge der Vorlage bleiben, wie sie sind.
 * haut: [hell, mittel, dunkel], jeweils [Farbe, Pfad] in den Einheiten des Kopfes.
 */
const GESICHT = {
  gitarrist: {
    haar: ['#B75A22', '#F2914B'],
    haut: [
      // Stirn, Nasenrücken, Wangenknochen, Kinn im Licht
      [
        '#9A60BF',
        'M256 134Q270 124 291 128Q300 134 303 143Q284 136 268 141Q258 145 252 154Q250 142 256 134Z' +
          'M311 192Q315 199 315 211Q313 220 308 224Q305 215 307 206Q309 199 311 192Z' +
          'M246 214Q258 220 274 219Q284 217 289 212Q286 224 272 228Q256 230 244 224Q242 218 246 214Z' +
          'M293 270Q303 275 316 271Q314 282 304 285Q295 283 293 270Z',
      ],
      // Augenhöhlen, Schläfe, Wange, Schatten unter Nase und Unterlippe
      [
        '#7A449E',
        'M250 163Q246 176 252 190Q246 196 243 206Q237 190 240 172Q243 164 250 163Z' +
          'M262 200Q274 208 290 206Q284 212 274 212Q264 209 262 200Z' +
          'M240 226Q246 242 260 256Q272 268 282 284Q264 276 252 262Q240 246 236 230Z' +
          'M288 260Q302 266 319 260Q316 267 304 268Q292 268 288 260Z' +
          'M300 226Q306 233 317 236Q323 234 326 228Q327 238 319 242Q307 240 300 226Z',
      ],
    ],
    striche: [
      '#5E397A',
      'M262 150Q273 145 284 147M268 156Q276 152 285 154M317 158Q323 155 329 156' +
        'M241 232L252 247M246 230L258 246M251 231L262 244M257 233L266 243' +
        'M268 205Q277 209 287 207M322 208Q329 209 335 206M296 274L300 279M302 276L306 281M309 276L311 280',
    ],
  },
  bassistin: {
    haar: ['#186E7A', '#35A3B0'],
    haut: [
      [
        '#84CA5A',
        'M190 278Q215 264 244 274Q250 286 246 298Q222 286 200 296Q190 290 190 278Z' +
          'M206 358Q226 362 240 350Q242 362 230 372Q214 376 206 358Z' +
          'M172 322Q178 340 176 358Q170 352 170 338Z' +
          'M180 422Q192 428 206 420Q204 432 192 434Q182 431 180 422Z',
      ],
      [
        '#5FA83A',
        'M256 350Q254 376 238 400Q230 412 220 420Q240 396 246 372Z' +
          'M178 411Q192 418 208 408Q202 418 190 419Q182 417 178 411Z' +
          'M206 344Q218 350 234 342Q226 352 216 352Q208 350 206 344Z',
      ],
    ],
  },
  schlagzeuger: {
    haar: ['#C39D37', '#FBDC7C'],
    haut: [
      [
        '#E75A3B',
        'M236 132Q262 126 300 128Q310 140 306 150Q280 138 258 146Q242 148 236 132Z' +
          'M288 206Q304 212 322 202Q320 218 304 222Q290 220 288 206Z' +
          'M250 190Q252 206 250 218Q245 210 247 198Z' +
          'M256 263Q270 269 286 261Q282 275 268 276Q258 273 256 263Z',
      ],
      [
        '#C03219',
        'M306 160Q322 172 322 192Q314 200 306 204Q314 188 306 172Z' +
          'M252 253Q268 259 288 252Q280 260 268 260Q258 260 252 253Z' +
          'M324 214Q322 236 308 256Q300 268 290 276Q304 252 310 234Z',
      ],
    ],
    striche: [
      '#922B1A',
      'M246 150Q256 146 264 150M300 232L308 220M304 238L313 224M309 243L317 230',
    ],
  },
  saengerin: {
    haar: ['#A3321B', '#E2623F'],
    haut: [
      [
        '#8ECB55',
        'M292 108Q312 88 332 88Q344 96 348 108Q330 104 312 112Q300 116 292 108Z' +
          'M268 172Q284 178 298 168Q298 182 284 186Q270 184 268 172Z' +
          'M330 138Q336 152 336 166Q330 160 330 148Z' +
          'M312 218Q324 224 336 217Q332 228 322 229Q314 226 312 218Z',
      ],
      ['#69A933', 'M308 209Q322 216 340 208Q332 216 322 216Q314 215 308 209Z'],
    ],
  },
};

const feder = (farbe, d) => `<path fill="${farbe}" d="${d}"/>`;
const pfadVon = (gruppe, farbe) =>
  gruppe.match(new RegExp(`<path data-farbe="${farbe}"[^>]* d="([^"]+)"`))[1];

/** Für die Prop kleide der Figur, Ansicht von vorn. */
const feinFuer = (name) => (svg) => {
  const { haar, haut, striche } = GESICHT[name];
  const start = svg.indexOf('data-mimik="neutral"');
  const kopf = svg.slice(start);
  const vorlinien = start + kopf.search(/<path data-farbe="(weiss|iris|lippen|linien)"/);
  const schnitt = (id, farbe) =>
    `<clipPath id="${id}"><path d="${pfadVon(kopf, farbe)}"/></clipPath>`;
  const { dunkel, hell } = FEINHAAR[name];
  return (
    svg.slice(0, vorlinien) +
    schnitt(`fein-haar-${name}`, 'haar') +
    schnitt(`fein-haut-${name}`, 'haut') +
    `<g clip-path="url(#fein-haar-${name})">${feder(haar[0], dunkel)}${feder(haar[1], hell)}</g>` +
    `<g clip-path="url(#fein-haut-${name})">${haut.map(([f, d]) => feder(f, d)).join('')}` +
    (striche
      ? `<path fill="none" stroke="${striche[0]}" stroke-width="1.1" stroke-linecap="round" d="${striche[1]}"/>`
      : '') +
    '</g>' +
    svg.slice(vorlinien)
  );
};
export const FEIN = Object.fromEntries(Object.keys(GESICHT).map((n) => [n, feinFuer(n)]));
