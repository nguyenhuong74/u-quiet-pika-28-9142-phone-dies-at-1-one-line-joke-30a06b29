// Phone Dies at 1%: One-Line Joke Contest
// make.fun bounty: u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
//
// A tiny deterministic program. It writes one hand-written joke line about
// the moment a phone hits 1% battery and dies, to /output/entry.txt.
// No dependencies, Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line. Original, written for this bounty.
const JOKE =
  "My phone died at 1% — turns out that last percent was never battery, just hope wearing a number.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}–${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

// Write the line exactly as-is: no trailing newline, so the file holds
// one line and nothing else. The output directory is created if needed.
function writeEntry(line: string, outPath: string): void {
  validateLine(line);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
}

function main(): void {
  const outPath = "/output/entry.txt";
  writeEntry(JOKE, outPath);
  console.log(`wrote ${[...JOKE].length} characters to ${outPath}`);
}

main();
