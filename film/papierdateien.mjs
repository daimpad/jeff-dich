/*
 * Schneidet im fertigen Bündel die Muffs, die Orte und die Dinge der Bibliothek als Papier zu (Scherenschnitt von „Klo vier“ und
 * „Musikwettbewerb“).
 * Aufruf: node papierdateien.mjs <Bündel> [Browser]. Die Dateien in shared/brand bleiben unverändert.
 */
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { openBrowser } from '@remotion/renderer';

const [buendel, browserExecutable] = process.argv.slice(2);
const ordner = join(buendel, 'public');
const DINGE =
  /^(biergarnitur|hufeisen|kaffeekanne|lavalampe|tasse_nacht|treckerreifen|trompete|klopapier|fischgraete|ente|badelatschen|gummihuhn|kassette|tampon|bassdrum|bierkrug|kuh-fein|dorfhund|gitarre-v)[_.]/;
const RAEUME = /^(kneipe|dorfgemeinschaftshaus|grillhuette)_nacht$|^bushaltestelle_(nacht|tag)$/;
const MUENDER = {
  weit: [1.05, 1.4],
  breit: [1.2, 0.6],
  rund: [0.55, 1.05],
  klein: [0.75, 0.45],
  zu: [0.9, 0.13],
};
/** Erschrocken ist der Mund klein, gähnend groß */
const GROESSE = { meckert: 1, ertappt: 1.8, gaehnt: 0.75 };
const svgs = (pfad, muster = /./) =>
  readdirSync(join(ordner, pfad), { recursive: true })
    .filter((f) => f.endsWith('.svg') && muster.test(f.split('/').at(-1)))
    .map((f) => join(ordner, pfad, f));
const liste = [
  ...['figuren/muff', 'figuren/breider-muff'].flatMap((p) => svgs(p).map((f) => [f, 'muff'])),
  ...svgs('umgebungen/landschaften', /^steiningen_(tag|nacht)\.svg$/).map((f) => [f, 'ding']),
  ...svgs('umgebungen/ebenen/buehne_tag', /hint|vorn/).map((f) => [f, 'buehne']),
  ...svgs('umgebungen/ebenen/buehne_nacht', /hint|vorn/).map((f) => [f, 'buehne']),
  ...svgs('umgebungen/ebenen', /^band\.svg$/).map((f) => [f, 'band']),
  ...svgs('bibliothek', DINGE).map((f) => [f, 'ding']),
  ...svgs('bibliothek', /^(dorfkatze-sitzt_|tasse_tag)/).map((f) => [f, 'tinte']),
  ...['raeume', 'landschaften', 'ebenen']
    .flatMap((p) => svgs(`umgebungen/${p}`))
    .filter((f) => f.split(/[/.]/).some((teil) => RAEUME.test(teil)))
    .map((f) => [f, 'ding']),
];
// Beide Module als ein Skript für den Browser
const quelle = ['schere.js', 'arten.js']
  .map((f) => readFileSync(new URL(`src/klo-vier/${f}`, import.meta.url), 'utf8'))
  .join('\n')
  .replace(/^import .*$/gm, '')
  .replace(/^export /gm, '');
const browser = await openBrowser('chrome', { browserExecutable });
const seite = await browser.newPage({ context: () => null, logLevel: 'error', indent: false });
const skript = join(ordner, 'papier.html');
writeFileSync(
  skript,
  `<!doctype html><meta charset="utf8"><body><script>${quelle}\nwindow.alsPapier = alsPapier;</script>`,
);
await seite.goto({ url: `file://${skript}`, timeout: 30000 });
let neu = 0;
for (const [datei, art] of liste) {
  const text = readFileSync(datei, 'utf8');
  if (text.includes('data-fertig')) continue;
  const papier = await seite.evaluate((t, a) => globalThis.alsPapier(t, a), text, art);
  writeFileSync(datei, papier);
  // Ausgetauschte Münder für die halben Ansichten, ausgewählt in muffs.jsx und rutsche.jsx
  const [, miene] = datei.match(/\/(meckert|ertappt|gaehnt)_(?:halb|seite)_/) ?? [];
  if (miene)
    for (const [form, mass] of Object.entries(MUENDER)) {
      const [b, h] = mass.map((m) => (m * GROESSE[miene]).toFixed(2));
      writeFileSync(
        datei.replace(`${miene}_`, `${miene}-${form}_`),
        papier.replace('<g data-teil="mund"', `<g transform="scale(${b} ${h})" data-teil="mund"`),
      );
    }
  neu += 1;
}
await browser.close({ silent: true });
if (existsSync(skript)) rmSync(skript);
console.log(`${neu} von ${liste.length} Zeichnungen zugeschnitten`);
