import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line joke, written as plain text to entry.txt.
// Deterministic: no network, no clock, no randomness.
const JOKE =
  "I asked my AI assistant to be more human, so now it sighs before answering and says 'per my last email' like the rest of us.";

function validateEntry(value: string): string {
  const text = value.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function main(): void {
  const text = validateEntry(JOKE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
