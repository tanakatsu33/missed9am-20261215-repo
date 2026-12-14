import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "My toddler hid my phone in the fridge at 6:12 — it rang 14 times inside a yogurt pot before the milk gave it up at 9:03.";

// Reject both ASCII newlines and Unicode line/paragraph separators.
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
// Count Unicode code points rather than UTF-8 bytes.
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 120) {
  throw new Error("Entry must contain 1 to 120 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
