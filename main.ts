// One-Liner Laughs — make.fun entry
//
// The joke: my fitness watch proudly cheers a brand-new step record, and
// the record turns out to be pure pacing — thousands of steps spent hunting
// for the TV remote. That is the first turn. The second, sharper turn is
// the kicker at the end: the remote was in my other hand the whole time,
// so the watch was not just flattering a lazy day, it was applauding a
// completely pointless one. The deadpan cheer from the watch against the
// narrator's own uselessness is what makes it land.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line is a plain constant: the whole entry is one fixed sentence,
// written verbatim. No input, no network, no randomness.
const LINE =
  "My fitness watch cheered my new step record — 3,000 steps pacing for the TV remote, which was in my other hand the whole time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Validate the gate: 1-200 UTF-8 chars, single line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}

console.log(`entry length: ${chars.length} characters`);
console.log(LINE);
