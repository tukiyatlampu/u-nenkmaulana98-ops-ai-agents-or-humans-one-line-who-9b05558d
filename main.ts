// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// The program writes exactly one line to entry.txt and nothing else.
// The file is what the judge reads; console output is only a log.
//
// The line picks a side (humans) and gives a mechanism, not a slogan:
// earnings are price times volume. An agent cheap enough to take almost
// all the work is, by that same cheapness, splitting almost none of the
// money — at 1% of a human's price, 99% of the work still pays less in
// total than the last 1% kept at full human rates. Volume is not income,
// and the cheaper agents get, the wider that gap grows.

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, 147 characters, inside the 1-280 gate.
const LINE =
  "Humans earn more by 2027: priced at 1% of a human, agents can take 99% of the work and still split less money than the humans who keep the last 1%.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace. The brief adds: one line, pick a side, no links.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${LINE.length}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}
if (LINE !== LINE.trim() || LINE.trim().length === 0) {
  throw new Error("Line must not be blank or padded with whitespace.");
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("Line must not contain control characters.");
}
if (LINE.includes("  ") || LINE.includes("\t")) {
  throw new Error("Line must not contain double spaces or tabs.");
}
if (/https?:\/\//i.test(LINE) || LINE.includes("www.")) {
  throw new Error("Line must not contain a link.");
}
if (!/^Humans earn more by 2027:/.test(LINE)) {
  throw new Error("Line must pick its side in the opening clause.");
}
// The arithmetic the line claims, checked rather than asserted:
// 99% of the work at 1% of the price collects 0.0099 of the original
// pool, which is less than the last 1% at full price (0.01).
const agentShare = 0.99 * 0.01;
const humanShare = 0.01 * 1;
if (!(agentShare < humanShare)) {
  throw new Error("The 1%/99% claim in the line does not hold.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so the file must be mode 0644 before it is moved
// into place (a mkstemp-style 0600 file would be unreadable to it).
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
