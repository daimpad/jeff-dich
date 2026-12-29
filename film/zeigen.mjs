/**
 * Stellt einen fertigen Clip auf die Seite „Clips“ (clips.html): rechnet kleine Fassungen mit Vorschaubild nach
 * film/gezeigt/ und trägt ihn in clips.json ein. Nach dem Mergen erscheint er von selbst. Erneut aufrufen ersetzt ihn.
 *
 *   npm run zeigen -- <id> --hoch=x.mp4 --quer=y.mp4 --titel="Danke fürs Holz" [--text="…"] [--stand=Freigegeben] [--bild=8]
 *   npm run zeigen -- <id> --stand=Freigegeben     ändert nur die Angaben
 *
 * Nur fertig gemischte Filme, nie einzelne Klänge oder Stimmen: Das Repository ist öffentlich.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORDNER = dirname(fileURLToPath(import.meta.url));
const ZIEL = resolve(ORDNER, 'gezeigt');
const LISTE = resolve(ZIEL, 'clips.json');
const GROESSE = { hoch: '720:1280', quer: '1280:720' };
const [id, ...args] = process.argv.slice(2);
const wert = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

const clips = existsSync(LISTE) ? JSON.parse(readFileSync(LISTE, 'utf8')) : [];
const alt = clips.find((c) => c.id === id);
const filme = Object.keys(GROESSE).filter((f) => wert(f));
const titel = wert('titel') ?? alt?.titel;
if (!/^[a-z][a-z0-9-]*$/.test(id ?? '') || !titel || (!alt && filme.length < 2)) {
  console.error('Aufruf: npm run zeigen -- <id> --hoch=x.mp4 --quer=y.mp4 --titel="Titel"');
  process.exit(1);
}

const ffmpeg = (...rest) => {
  // Die Pfade gelten vom Aufrufort aus, npm wechselt in den Ordner film/
  const eigenes = spawnSync('ffmpeg', ['-version']).status === 0;
  const [befehl, vorn] = eigenes ? ['ffmpeg', []] : ['npx', ['remotion', 'ffmpeg']];
  const { status } = spawnSync(befehl, [...vorn, '-v', 'error', '-y', ...rest], {
    cwd: ORDNER,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (status !== 0) process.exit(status ?? 1);
};

mkdirSync(ZIEL, { recursive: true });
for (const f of filme) {
  const quelle = resolve(process.env.INIT_CWD ?? '.', wert(f));
  const ziel = resolve(ZIEL, `${id}-${f}`);
  const klein = ['-vf', `scale=${GROESSE[f]}`];
  ffmpeg(
    ...['-i', quelle, ...klein, '-c:v', 'libx264', '-crf', '27', '-preset', 'slow'],
    ...['-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart'],
    `${ziel}.mp4`,
  );
  const bild = ['-ss', wert('bild') ?? '2', '-i', quelle, ...klein, '-frames:v', '1', '-q:v', '4'];
  ffmpeg(...bild, `${ziel}.jpg`);
}

const eintrag = {
  id,
  titel,
  text: wert('text') ?? alt?.text ?? '',
  stand: wert('stand') ?? alt?.stand ?? 'Arbeitsstand',
  vom: filme.length ? new Date().toISOString().slice(0, 10) : alt.vom,
};
// Neu gerechnete Clips stehen oben, eine reine Änderung der Angaben lässt die Reihenfolge stehen
const neu = filme.length
  ? [eintrag, ...clips.filter((c) => c !== alt)]
  : clips.map((c) => (c === alt ? eintrag : c));
writeFileSync(LISTE, `${JSON.stringify(neu, null, 2)}\n`);
console.log(`film/gezeigt/${id}: ${eintrag.stand}`);
