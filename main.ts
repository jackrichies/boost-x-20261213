// Boost X — edition boost-x-daily-20261213-2000
// Prep run-log: repo prepared ahead of the live posting session;
// POSTS.json is still the starter placeholder at this stage.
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
