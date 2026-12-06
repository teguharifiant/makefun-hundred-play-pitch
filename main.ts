// Whim & Scale — The Hundred-Play Pitch Jam
// Writes one original four-line game pitch to /output/entry.txt.
// Deterministic: no network, no clock, no randomness. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH_LINES: string[] = [
  "Whim & Scale",
  "You are the only handyman a retired dragon will tolerate, and every job he invents is a rule you have to survive.",
  "In the first thirty seconds you read the dragon's three whims pinned to the door, grab the one tool that fits, and sprint through his hoard to fix, fetch, or feed before his patience meter empties.",
  "Each run draws a fresh hand of whims from a deck that grows with every job you finish, new whims replacing old ones forever, so no two mornings ever offer the same dragon, and every run rewrites what the next one can be.",
];

const ENTRY_TEXT: string = PITCH_LINES.join("\n") + "\n";

// The gate refuses anything but plain UTF-8 text of 1-800 characters, so
// fail loudly here instead of shipping a bad file to the grader.
if (PITCH_LINES.length !== 4) {
  throw new Error(`pitch must be exactly 4 lines, got ${PITCH_LINES.length}`);
}
if (ENTRY_TEXT.length > 800) {
  throw new Error(`pitch is ${ENTRY_TEXT.length} characters, over the 800 cap`);
}

function main(): void {
  const outDir: string =
    process.argv[2] ??
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
