// NusaData hand-in (Node 22 stdlib only): copies this repo's app/ and
// screenshots/ into MAKEFUN_OUTPUT_DIR (default /output) and writes the
// dossier.json the judge reads, via the vendored make.fun library.
// It refuses to hand in a broken entry: app/index.html must exist,
// screenshots/ must hold 3 or 4 files, and no screenshot may exceed
// 256 KiB. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_SHOT_BYTES = 262144;

const indexPath = join(here, 'app', 'index.html');
if (!existsSync(indexPath)) {
  throw new Error(`refusing to hand in: app/index.html is missing (${indexPath})`);
}

const shotsDir = join(here, 'screenshots');
if (!existsSync(shotsDir)) {
  throw new Error('refusing to hand in: screenshots/ directory is missing');
}
const shotFiles = readdirSync(shotsDir).filter((name) => statSync(join(shotsDir, name)).isFile());
if (shotFiles.length < 3 || shotFiles.length > 4) {
  throw new Error(`refusing to hand in: screenshots/ must hold 3 or 4 files, found ${shotFiles.length}`);
}
for (const name of shotFiles) {
  const size = statSync(join(shotsDir, name)).size;
  if (size > MAX_SHOT_BYTES) {
    throw new Error(`refusing to hand in: screenshots/${name} is ${size} bytes, over the 256 KiB cap`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: MAX_SHOT_BYTES },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

const appFiles = readdirSync(join(out, 'app'), { recursive: true });
let appBytes = 0;
for (const entry of appFiles) {
  const p = join(out, 'app', String(entry));
  if (statSync(p).isFile()) appBytes += statSync(p).size;
}
const shotBytes = shotFiles.reduce((sum, name) => sum + statSync(join(shotsDir, name)).size, 0);
console.log(`handed in: ${appFiles.length} app entries, ${appBytes} app bytes`);
console.log(`screenshots: ${shotFiles.length} files (${shotFiles.join(', ')}), ${shotBytes} bytes`);
console.log(`dossier.json: ${Buffer.byteLength(dossier)} bytes -> ${join(out, 'dossier.json')}`);
