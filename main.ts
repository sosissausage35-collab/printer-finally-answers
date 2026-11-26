// The Printer Finally Answers — make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// Writes one original line, in the office printer's own voice, to
// /output/entry.txt. Fully deterministic: the same line on every run.
// No network, no secrets, no files read from outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

// The comeback. The printer keeps a ledger — every sheet it has ever
// fed, counted — and sets it against the one crumpled page the human
// fed it sideways, then blamed the machine for. The mirror ("I have
// fed ... / You fed me ...") is the joke's hinge; "Error 51: user
// error" is the machine's flat, passive-aggressive verdict; the last
// sentence answers the thumping the brief describes. One read, no
// setup, no second sentence.
const ENTRY =
  "I have fed 41,209 sheets without a single complaint. " +
  "You fed me one crumpled page, sideways, and called me broken. " +
  "Error 51: user error. Please stop thumping me.";

const OUT_PATH = "/output/entry.txt";

// Gate self-check, mirroring the competition's sealed scorer: the
// entry must be 1 to 240 characters, a single line, not only
// whitespace. Fail loudly instead of writing an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 240) {
  throw new Error(`entry is ${chars.length} characters, must be 1-240`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the line, nothing else.
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${chars.length} characters to ${OUT_PATH}`);
