// Library Voices at 3:04 — one calm status line for the 3 A.M. outage page.
// Writes the line to entry.txt in the output directory: MAKEFUN_OUTPUT_DIR
// when set, else /output when it exists, else a local output/ folder.
// The output directory itself is never removed or recreated.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "3:04 a.m.: checkout is down, carts are safe, and Maya and Jon are reading the logs in library voices; next update 3:19.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`status line must be one line of 1-140 chars, got ${line.length}`);
}

const here = fileURLToPath(new URL(".", import.meta.url));
const out =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (existsSync("/output") ? "/output" : join(here, "output"));

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to ${join(out, "entry.txt")}`);
