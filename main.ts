// SPDX-License-Identifier: MIT
// One-Line Tech Roast — writes a single roast line to /output/entry.txt.
// Node 22+, stdlib only, deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My phone finished my apology at 2 a.m. before I'd even felt sorry, and it was right.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
