import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

if (!existsSync(resolve(import.meta.dirname, 'game', 'index.html'))) {
  throw new Error('game/index.html missing — nothing to hand in');
}
if (readdirSync(resolve(import.meta.dirname, 'screenshots')).length === 0) {
  console.warn('warning: screenshots/ is empty');
}
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(resolve(import.meta.dirname, folder), resolve(destination, folder), { recursive: true });
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(resolve(destination, 'dossier.json'), dossier);
console.log(`dossier.json: ${Buffer.byteLength(dossier, 'utf8')} bytes`);
