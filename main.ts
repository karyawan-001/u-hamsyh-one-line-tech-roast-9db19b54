import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line tech roast: the chatbot's canned empathy, caught lying.
const ROAST =
  "The chatbot said 'I understand your frustration' — the first human thing it ever said, and it was lying.";

function checkRoast(line) {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Roast must be 1-160 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Roast must not be only whitespace.");
  }
}

function main() {
  checkRoast(ROAST);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
  console.log(`Wrote ${[...ROAST].length}-character roast to ${join(outDir, "entry.txt")}`);
}

main();
