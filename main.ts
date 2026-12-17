// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// One line, in the umbrella's own voice: resignation + witness protection,
// grounded in concrete umbrella detail (unfolded only in storms, flipped
// inside-out by wind, left wet in taxis as lost property).

const LINE =
  "I resigned into witness protection: you only unfold me in storms, laugh when wind flips me inside-out, then leave me wet in taxis as 'Lost Property.'";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
    throw new Error(`entry must be one line of 1-280 characters, got ${LINE.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
