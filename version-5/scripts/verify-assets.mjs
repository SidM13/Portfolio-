// Verifies every manifest localPath exists, and that private/ is not inside the build output.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const src = ["src/data/assetManifest.ts", "src/data/photoManifest.ts", "src/data/publicationCovers.ts"].map((f) => readFileSync(f, "utf8")).join("\n");
const paths = [...src.matchAll(/localPath: "([^"]+)"/g)].map((m) => m[1]);
let ok = true;
for (const p of paths) {
  if (!existsSync(p)) { console.error(`MISSING FILE: ${p}`); ok = false; }
}
console.log(`Checked ${paths.length} manifest paths.`);

if (existsSync("dist")) {
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  // Original/private reference files must never ship. (The public, privacy-reviewed
  // copies are documents/Siddharth-Manchanda-Resume.pdf and -Academic-CV.pdf.)
  const leaked = walk("dist").filter((f) => /private|Resume__|CurriculumVitae|v1-published-resume|headshot|pending-approval/i.test(f));
  if (leaked.length) { console.error("PRIVATE FILES IN dist/:", leaked); ok = false; }
  else console.log("dist/ contains no private files.");
}
process.exit(ok ? 0 : 1);
