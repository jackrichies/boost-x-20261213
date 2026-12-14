// Boost X — edition boost-x-daily-20261213-2000
// Finalized after the live posting session: POSTS.json now carries
// the four real quote-post addresses for this edition.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`Failed to copy POSTS.json: ${reason}`);
  process.exit(1);
}

process.exit(0);
