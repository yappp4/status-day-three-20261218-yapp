// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const statusLine =
  "Day 3 update: the 5-minute task is 99% done, and the remaining 1% was promoted above me at 9:04 this morning.";

if (statusLine.length < 1 || statusLine.length > 160) {
  throw new Error(`status line must be 1-160 characters, got ${statusLine.length}`);
}

void here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), statusLine + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
console.log(statusLine);
