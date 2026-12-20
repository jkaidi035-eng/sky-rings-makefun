// Sky Rings hand-in program.
//
// Copies the playable game and its screenshots into the output
// directory and writes dossier.json describing them, using the
// vendored dossier builder from the competition kit.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

mkdirSync(outputDir, { recursive: true });
for (const part of ["game", "screenshots"]) {
  cpSync(join(repoDir, part), join(outputDir, part), { recursive: true });
}

const dossier = buildDossier(outputDir, caps);
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(`Sky Rings handed in: dossier.json is ${dossier.length} bytes in ${outputDir}`);
