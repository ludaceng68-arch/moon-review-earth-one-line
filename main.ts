// make.fun bounty: "One Line: The Moon's Review of Earth"
// https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e
//
// The grader runs `node /bot/main.ts` and reads the entry from
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★☆☆☆: Stunning oceans, dependable tides (you're welcome), but the tenants keep torching the only home and calling the smoke progress.";

// Fail loudly instead of ever writing an entry over the 140-character gate.
// String.length counts UTF-16 code units; every character in LINE is in the
// Basic Multilingual Plane, so this is also its Unicode character count.
if (LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

// An unset, empty, or whitespace-only MAKEFUN_OUTPUT_DIR falls back to
// /output, so a blank env value can never send the entry to the wrong place.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be exactly one line.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read the file back and verify it exactly: a truncated or corrupted write
// must fail loudly here instead of silently scoring nothing.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} chars, expected ${LINE.length}`,
  );
}
console.log(LINE);
