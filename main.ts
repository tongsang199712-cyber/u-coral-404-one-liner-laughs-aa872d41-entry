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

// Gate limits for the one-liner: 1-200 UTF-8 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Validate the gate: MIN_CHARS-MAX_CHARS UTF-8 chars, single line, not only whitespace.
// Returns the character count so callers can log it.
function validateLine(line) {
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  return chars.length;
}

const chars = validateLine(LINE);

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
if (back.endsWith("\n")) {
  throw new Error("written file must not end with a newline");
}

const words = LINE.trim().split(/\s+/).length;
console.log(`entry length: ${chars} characters, ${words} words`);
console.log(LINE);
