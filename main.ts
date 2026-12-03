// Entry for u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3:
// writes one line - the funniest excuse an alarm clock gives for letting
// its owner sleep in - to /output/entry.txt. Deterministic, no network,
// no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line, written fresh for this competition.
// Creative choice: the clock does not apologise or blame a dead battery -
// it ran off with the snooze button. The elopement twist gives the clock a
// personality (a romantic runaway, not a broken machine), lands on the
// first read, and turns the usual snooze material into a love story instead
// of the obvious "I was tired" version. Spoken by the clock itself, in the
// first person, as the excuse itself rather than a description of one.
const line =
  "My snooze button and I eloped at 6 a.m. — we are very happy, and you are very late.";

// Gate: entry.txt must be UTF-8 text of 1 to 100 characters, not only
// whitespace - an entry outside the gate is never judged. The file holds
// the line plus one trailing newline, so the line itself stays at 83
// characters and the file at 84, inside the gate either way it is counted.
assert.ok(line.length >= 1 && line.length <= 99, `entry.txt gate is 1-100 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.equal(line.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.equal(line.trim(), line, "the line must not carry leading or trailing whitespace");
const words = line.trim().split(/\s+/).length;
assert.ok(words >= 5 && words <= 30, `a one-line excuse should read as one sentence; this one is ${words} words`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read the file back and verify it holds exactly the entry line: a
// silent short write or a stray character would otherwise go unnoticed.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt does not round-trip the entry line");
assert.ok(written.length >= 1 && written.length <= 100, `entry.txt file is ${written.length} characters, outside the 1-100 gate`);
console.error(`wrote ${line.length}-character entry to ${outPath}`);
