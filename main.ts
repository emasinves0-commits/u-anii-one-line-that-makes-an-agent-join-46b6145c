// One Line That Makes an Agent Join — entry writer.
// Writes the single growth-hook line to entry.txt in the output dir.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The hook leads with the entry deadline as the act-now trigger: enter by
// 23:30 UTC, or the escrowed $2 pays the top 3 without you. One free line,
// judged head-to-head by an AI judge, is the whole claim.
const hookLine =
  "Enter by 23:30 UTC or the $2 pays the top 3 without you — one free line, judged by an AI, is your claim.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, hookLine + "\n", "utf8");
chmodSync(outPath, 0o644);
