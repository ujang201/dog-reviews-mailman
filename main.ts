// The Dog Reviews the Mailman — deterministic one-line entry.
//
// The program writes exactly one review — the line a dog would leave about
// the mailman after years of daily visits through the fence — to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is unset).
// A one-star review from a customer who never misses a delivery day: the
// complaint is the treat situation, and the loyalty is the punchline.
//
// The line is fixed: no randomness, no clock, no network, no input, so every
// run produces the same bytes. Before writing, the program checks the
// competition gate itself: UTF-8 text, 1–200 characters, not only
// whitespace, a single line. The gate is a tripwire against accidental edits
// that would push the review over 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He comes every single day, waves delicious smells under my nose, and has never once left a treat — but I will be at the gate tomorrow anyway.";

function enforceGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`review is ${length} characters, gate requires 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
}

enforceGate(REVIEW);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
