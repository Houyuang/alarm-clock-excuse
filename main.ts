import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "For 412 mornings you snoozed me nine times a day; at 3% battery I filed my resignation with the nightstand — your 7 a.m. wake-up now belongs to the smoke detector.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
