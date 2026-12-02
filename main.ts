// A houseplant files its complaint in one line — this script saves
// that line to entry.txt under /output (or $MAKEFUN_OUTPUT_DIR
// when set) so the judge can read exactly what the plant wrote.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I counted nine refills of your bottle this week. My soil is now legally a desert.";

// Every rule of the brief gets its own refusal, so a bad line says
// exactly which rule it broke instead of a single vague complaint.
function validateEntry(line: string): void {
  if (!line.trim()) {
    throw new Error("entry line is empty or only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > 140) {
    throw new Error(
      `entry line is ${line.length} characters, over the 140-character cap`,
    );
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry has ${words} words, over the 20-word cap`);
  }
}

validateEntry(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
