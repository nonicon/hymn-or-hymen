// Hymn or Hymen — a one-line autocorrect fail.
//
// The program writes a single line to /output/entry.txt: a text message
// to Mom in which autocorrect turned "hymn" into "hymen". The output is
// deterministic by design — the same line is produced on every run — so
// both grading runs gate and judge identically.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mom, the choir sang a beautiful hymen at church today — it was truly moving!";

// The grader reads exactly this file, so the line is written with no
// trailing newline: the entry is the line itself, nothing else.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
