import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Your AI Therapist's Diagnosis — a single-line diagnosis, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Writes nowhere else; if the output
// directory is unset this throws instead of falling back to ./output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Diagnosis: acute tab-hoarding disorder — you open forty-seven browser tabs to feel productive, then close none of them and call it research.";

if (line.length > 200) {
  throw new Error("Diagnosis line exceeds 200 characters");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
