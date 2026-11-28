// Gobble Dash — entry program for turkey-run-game-01 (Node 22, standard
// library only). Copies game/ and screenshots/ beside this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally)
// and writes dossier.json with the kit's buildDossier, byte for byte the
// way the gate rebuilds it.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function countEntries(dir) {
  let n = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    n += 1;
    if (st.isDirectory()) {
      const sub = countEntries(p);
      n += sub.n;
      bytes += sub.bytes;
    } else {
      bytes += st.size;
    }
  }
  return { n, bytes };
}

const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');
const gameStats = countEntries(gameDir);
if (gameStats.n > 993 || gameStats.bytes > 48 * 1024 * 1024) {
  throw new Error(`game/ over gate caps: ${gameStats.n} entries, ${gameStats.bytes} bytes`);
}
const shots = existsSync(shotsDir) ? readdirSync(shotsDir).filter((f) => !f.startsWith('.')) : [];
if (shots.length < 3 || shots.length > 4) throw new Error(`need 3-4 screenshots, found ${shots.length}`);
for (const s of shots) {
  const size = statSync(join(shotsDir, s)).size;
  if (size > 256 * 1024) throw new Error(`screenshot ${s} over 256 KiB`);
}

mkdirSync(out, { recursive: true });
cpSync(gameDir, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`gobble-dash: wrote ${join(out, 'dossier.json')} (${dossier.length} bytes)`);
