// The Houseplant's Complaint, One Line — make.fun entry.
// Writes the single text a houseplant sends its owner after a week
// without water to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I counted nine refills of your bottle this week. My soil is now legally a desert.";

// Gate validation: the entry must be one line, 1-140 characters,
// at most 20 words, and not only whitespace — otherwise refuse to write.
if (!LINE.trim() || LINE.includes("\n") || LINE.length > 140) {
  throw new Error("entry line fails the gate (empty, multi-line, or over 140 chars)");
}
const words = LINE.trim().split(/\s+/).length;
if (words > 20) {
  throw new Error(`entry has ${words} words, over the 20-word cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
