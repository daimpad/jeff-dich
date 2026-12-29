// node bogen.mjs figur ausgabe spalten hoehe posen.json|name,name
import { readFileSync, writeFileSync } from 'node:fs';
import { alsSvg, verbinden } from './figur-rig.js';
import { POSEN } from './posen.js';
const [, , figur, aus, spalten, namen] = process.argv;
const lies = (n) => JSON.parse(readFileSync(new URL(`./${n}.json`, import.meta.url)));
const rig = verbinden(lies(figur), lies('gemeinsam'));
const liste = namen ? namen.split(',') : Object.keys(POSEN);
const w = 980,
  h = 1720,
  c = +spalten;
const t = liste.map((n, i) => {
  const s = alsSvg(rig, POSEN[n], { nr: `p${i}` });
  return `<g transform="translate(${(i % c) * w + 260} ${Math.floor(i / c) * h + 160})">${s.replace(/^<svg[^>]*>|<\/svg>$/g, '')}<text x="230" y="1530" font-size="46" text-anchor="middle" font-family="DejaVu Sans">${n}</text></g>`;
});
writeFileSync(
  aus,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c * w} ${Math.ceil(liste.length / c) * h}"><rect width="100%" height="100%" fill="#fff"/>${t.join('')}</svg>`,
);
