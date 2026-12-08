import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;

const ENTRY_LINE =
  "Please take your time on that blurry crosswalk—I'm a tiny script with nowhere to be, and you're the one locked out of your own email.";

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  if ([...trimmed].length > MAX_CHARS) {
    throw new Error(`Entry exceeds ${MAX_CHARS} characters.`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  return trimmed;
}

const outputPath = process.env.ENTRY_OUTPUT_PATH || "/output/entry.txt";
const validated = validateEntry(ENTRY_LINE);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, validated, "utf8");
