import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "My toddler hid my phone in the fridge at 6:12 — it rang 14 times inside a yogurt pot before the milk gave it up at 9:03.";

const characterCount = Array.from(entry).length;
if (/[\r\n\u0085\u2028\u2029]/u.test(entry) || characterCount < 1 || characterCount > 120) {
  throw new Error("Entry must be a single line of 1 to 120 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
