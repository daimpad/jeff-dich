// Baukasten als eine einzige HTML-Datei, die ohne Server läuft: node tools/figuren/baukasten-einzeln.mjs <ausgabe.html>
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const rig = new URL('../../shared/brand/figuren/baukasten/', import.meta.url);
const lies = (n) => readFileSync(new URL(n, rig), 'utf8');
const ergebnis = await build({
  configFile: false,
  logLevel: 'error',
  build: {
    write: false,
    target: 'es2022',
    lib: { entry: fileURLToPath(new URL('baukasten.js', rig)), formats: ['es'], fileName: 'b' },
  },
});
const { code } = [ergebnis].flat()[0].output[0];
const daten = ['saengerin', 'gitarrist', 'bassistin', 'schlagzeuger', 'gemeinsam']
  .map(
    (n) =>
      `<script type="application/json" id="rig-${n}">${lies(`${n}.json`).replaceAll('</', '<\\/')}</script>`,
  )
  .join('\n');
const html = lies('baukasten.html')
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${lies('baukasten.css')}</style>`)
  .replace(/\s*<a href="\.\.\/uebersicht\.html">.*?<\/a>/, '')
  .replace(
    /<script type="module"[^>]*><\/script>/,
    () => `${daten}\n<script type="module">${code.replaceAll('</script', '<\\/script')}</script>`,
  );
writeFileSync(process.argv[2], html);
