// One line: a product review of being human, in a single sentence
// of 25 words or fewer, closing with a star rating.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "Came for the sunsets, stayed because cancelling requires paperwork, and somehow the free trial includes taxes, small talk, and mysterious knee noises. ★★★☆☆";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 200 characters", line.length <= 200],
  ["line must stay within 25 words", line.trim().split(/\s+/).length <= 25],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Human review line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
