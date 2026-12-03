// One-Line Office Joke Laugh-Off.
// The whole entry is a single joke line. This program writes that line,
// and nothing else, to entry.txt in the output directory the harness
// provides (MAKEFUN_OUTPUT_DIR, /output in the grading sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My desk drawer has four chargers, none fits my phone, and a resignation letter I re-date every Friday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The gate allows 1 to 200 characters on a single line: refuse to write
// anything that would fail it rather than silently submitting an invalid entry.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`joke must be one line of 1-200 characters, got ${JOKE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
