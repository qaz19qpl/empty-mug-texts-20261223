// What Your Empty Mug Texts You at 3 PM
// Writes one short text message, in the first person, from an empty
// desk mug begging its drinker for an afternoon refill.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3pm, empty mug here. you've tipped me back three times hoping i'd refill myself. i won't — refill me before i become a pen holder.";

// Self-check: the gate wants UTF-8 text of 1-160 characters, not blank.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1-160 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
const bytes = Buffer.from(entry, "utf8");
writeFileSync(outputPath, bytes);

// Make the file itself readable; never chmod the output directory.
try {
  chmodSync(outputPath, 0o644);
} catch {
  // Permissions are best-effort; the written bytes are what matter.
}

// Read back and verify byte for byte before declaring success.
const written = readFileSync(outputPath);
if (!written.equals(bytes)) {
  throw new Error("entry.txt read-back does not match the entry text");
}

process.exit(0);
