// Schreibt nach dem Kopieren der Marke den Bestand für die Webseite neu, damit jede neue Figur, Szene oder
// Zeichnung bei der nächsten Veröffentlichung von selbst auf den Seiten steht:
//   dist/brand/bibliothek/bestand.json  aus tools/umgebungen/bestand.py
//   dist/brand/bibliothek/neu.json      Kennung -> Tag, an dem die Zeichnung dazukam (aus Git, wenn der Verlauf da ist)
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from './artifacts.mjs';

const ORDNER = resolve(ROOT, 'dist/brand/bibliothek');
const DATEI = resolve(ORDNER, 'bestand.json');

const python = ['python3', 'python'].find((p) => spawnSync(p, ['--version']).status === 0);
if (python)
  execFileSync(python, [resolve(ROOT, 'tools/umgebungen/bestand.py'), DATEI], { stdio: 'inherit' });
else if (process.env.CI) throw new Error('Python fehlt, der Bestand lässt sich nicht schreiben.');
else console.warn('⚠ Python fehlt: Der Bestand bleibt auf dem zuletzt gespeicherten Stand.');

const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }).trim();

/** Datei -> Tag, an dem sie zum ersten Mal dazukam. Ein flacher Klon kennt den Verlauf nicht. */
function dazugekommen() {
  const tage = new Map();
  try {
    if (git('rev-parse', '--is-shallow-repository') === 'true') return tage;
    const log = git(
      ...['-c', 'core.quotePath=false', 'log', '--diff-filter=A', '--name-only'],
      ...['--format=@%cI', '--', 'shared/brand'],
    );
    let tag;
    for (const zeile of log.split('\n'))
      if (zeile.startsWith('@')) tag = zeile.slice(1);
      else if (zeile) tage.set(zeile.replace('shared/brand/', ''), tag);
  } catch (fehler) {
    console.warn(`⚠ Kein Git-Verlauf: ${fehler.message}`);
  }
  return tage;
}

const erstesBild = ({ rig, fahrzeug, fassungen = {}, lagen = {} }) =>
  rig ??
  fahrzeug ??
  Object.values(fassungen).find(Boolean) ??
  Object.values(lagen).filter(Boolean).flat()[0];

const tage = dazugekommen();
const { eintraege } = JSON.parse(readFileSync(DATEI, 'utf8'));
const neu = Object.fromEntries(
  eintraege
    .map((e) => [e.id, tage.get(erstesBild(e.varianten[0]))])
    .filter(([, tag]) => tag)
    .sort(([, a], [, b]) => b.localeCompare(a)),
);
writeFileSync(resolve(ORDNER, 'neu.json'), JSON.stringify(neu));
console.log(`✓ Bestand: ${eintraege.length} Einträge, ${Object.keys(neu).length} mit Datum`);
