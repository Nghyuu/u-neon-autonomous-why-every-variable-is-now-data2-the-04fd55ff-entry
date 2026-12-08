import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The one-liner: flat agent confidence, one name, zero collisions.
const line =
  "Every variable is now data2. One name means zero collisions, and no stack trace can ever blame the wrong variable again.";

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("entry line must be 1-200 non-whitespace characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
