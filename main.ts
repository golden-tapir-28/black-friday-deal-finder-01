// Deal Scout — a Black Friday deal finder, handed in as a static site.
//
// The site is this directory's app/ folder: plain static files a browser
// opens at app/index.html (ES modules and CSS, no build step, no network),
// its 26 deals held in its own data file, each deal linking out to its
// store. The screenshots in screenshots/ are real renders of that site,
// taken by its maker in a desktop browser and on a phone.
//
// This program hands the entry in: it copies app/ and screenshots/ from
// beside this file to the output directory and writes dossier.json there,
// the summary the judge reads (the screenshots, the first load's files and
// bytes, and the site's source), built with the vendored make.fun library.
// Leave vendor/makefun-frontend.ts as it is: the scorer requires
// dossier.json to be byte for byte what its own copy writes.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function countEntries(dir) {
  let count = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    count += 1;
    if (statSync(path).isDirectory()) count += countEntries(path);
  }
  return count;
}

// Fail fast on a broken entry instead of handing in an empty one: the
// site must open at app/index.html, and the screenshots must be the 3 or 4
// real renders the bounty asks for.
if (!existsSync(join(here, "app", "index.html"))) fail("app/index.html is missing");
const shotDir = join(here, "screenshots");
if (!existsSync(shotDir)) fail("screenshots/ is missing");
const shotFiles = readdirSync(shotDir).filter((name) => !name.startsWith("."));
if (shotFiles.length < 3 || shotFiles.length > 4) {
  fail(`screenshots/ holds ${shotFiles.length} images, expected 3 or 4`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

const appEntries = countEntries(join(out, "app"));
const shotEntries = readdirSync(join(out, "screenshots")).length;
const dossierBytes = statSync(join(out, "dossier.json")).size;
console.log(`handed in ${appEntries} app entries and ${shotEntries} screenshots to ${out} (dossier.json ${dossierBytes} bytes)`);
