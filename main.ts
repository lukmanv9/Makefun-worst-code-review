// The Worst Sentence in a Code Review — writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 105 chars, within the 1-280 cap).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "LGTM, but I'm going to need you to explain why this function is named 'doStuff' and takes seven booleans.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
