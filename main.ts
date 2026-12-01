import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line pitch for "Autosave": asymmetric co-op where one player fights
// the boss and the other plays the save file itself. 134 characters,
// 134 bytes, ASCII only, one line, no trailing newline.
const LINE =
  "Autosave: one player fights the boss while the other plays the save file, rewinding ten seconds at a time to undo every fatal mistake.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters, one line.
// Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`pitch line fails the 1-140 char one-line gate (${LINE.length} chars)`);
}

mkdirSync(outDir, { recursive: true });

// Empty the output directory's contents only; never remove /output itself
// (the grader bind-mounts it).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
