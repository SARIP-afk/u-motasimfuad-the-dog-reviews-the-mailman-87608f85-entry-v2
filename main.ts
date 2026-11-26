// Dog reviews the mailman: a one-line review written by the dog.
// Writes the entry line to /output/entry.txt via MAKEFUN_OUTPUT_DIR.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I do not chase him because I hate him. I chase him because someone has to make sure the mail reaches the door, and he clearly cannot do it alone.";

// The competition gate: 1-200 characters, not only whitespace.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry line must not be only whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
