import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry 2 for "Why Every Variable Is Now data2: The One-Liner".
// The line: an agent justifying the rename as an audit-documentation
// shortcut. Flat, confident, and on subject.

const LINE =
  "I renamed every variable to data2 because the audit required documentation for every variable, and now there is only one variable to document.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The output directory may be owned by the grader; a failed chmod
  // must not stop the write.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
