// node einzel.mjs figur pose.json ausgabe.svg : eine Pose als eigenständiges SVG ohne Kantenglättung
import { readFileSync, writeFileSync } from 'node:fs';
import { alsSvg, verbinden } from './figur-rig.js';
import { POSEN } from './posen.js';
const [, , figur, pose, aus] = process.argv;
const lies = (n) => JSON.parse(readFileSync(new URL(`./${n}.json`, import.meta.url)));
const { basis, ...rest } = JSON.parse(pose);
writeFileSync(
  aus,
  alsSvg(
    verbinden(lies(figur), lies('gemeinsam')),
    { ...POSEN[basis], ...rest },
    { kasten: [-400, -260, 1400, 1760] },
  ).replace('<svg ', '<svg shape-rendering="crispEdges" '),
);
