// The Router's Alibi: one comedic line in the router's own voice,
// excusing a dropped connection at the worst possible moment.
// Gate: UTF-8, 1 to 140 characters, one line, not blank.
// The joke: the router confesses, then turns the blame back on the
// owner with the update's own sales pitch. Verified this session:
// writes exactly 121 characters, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I dropped you mid-proposal to install a firmware update I did not need. It promised better performance. So did you, once.";
const MAX = 140;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
