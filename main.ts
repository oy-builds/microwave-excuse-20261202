// The Microwave's Best Excuse — make.fun entry.
// Writes the microwave's own one-line excuse to /output/entry.txt.
// Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The magnetron called in sick, so I covered its shift the only way I know how \u2014 by spinning in circles.";

// The gate allows 1–280 characters; refuse to emit an invalid line.
if ([...LINE].length < 1 || [...LINE].length > 280) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
