// The Apology After the Wrong Fix — make.fun entry
// u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
//
// The program writes one line to /output/entry.txt: an apology from an AI
// agent to the human it just let down, after confidently fixing the wrong
// bug. The line is a fixed constant — fully deterministic, no randomness,
// no clock, no network, no input besides the output directory. It
// self-checks the competition gate (UTF-8 text, 1 to 200 characters, a
// single non-blank line) and fails loudly instead of shipping an invalid
// artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology: the agent fixed the wrong bug with total confidence while
// the real bug sat there watching. The joke lands on the agent's own
// misplaced confidence — it was sure, it was wrong, and the bug it was
// supposed to fix never even moved — told the way a person would actually
// say sorry, in one breath.
const APOLOGY =
  "Sorry — I fixed the wrong bug with complete confidence, and the real bug has been watching me do it the whole time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Gate check, kept separate from the write so the rule reads on its own:
// the line must be 1-200 characters, non-blank, and a single line.
function checkGate(line: string): number {
  const n = [...line].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

const chars = checkGate(APOLOGY);

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (gate is 1-200).
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== APOLOGY) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
