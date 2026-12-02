// The Most Honest Warning Label for Humans — make.fun entry
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Best before the third snooze. After that, this human is technically awake but legally not responsible for anything it says.";

// Gate: single line, plain text, 1-180 chars, at most 25 words. No trailing newline.
if (ENTRY.includes("\n") || ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error("entry violates the competition gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
