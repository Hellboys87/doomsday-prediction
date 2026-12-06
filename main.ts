import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one and only prediction: the 2038 clock overflow does us in.
const line =
  "The world ends January 19, 2038, at 03:14 UTC, when 32-bit clocks rewind to 1901 and smart weapons downgrade to steam power mid-flight.";

// Write to the grader's output dir, or a local "output" folder as fallback.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// Create the folder if needed, then drop the line in with one trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`Wrote prediction (${line.length} chars) to ${join(outputDir, "entry.txt")}`);
