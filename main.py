#!/usr/bin/env python3
"""The Apology After the Wrong Fix.

Entry program for the make.fun bounty of the same name. It writes a
single line to /output/entry.txt: the apology an AI agent sends to the
human it just let down, right after confidently fixing the wrong bug.

The apology is a fixed string written by hand for this entry. The
program takes no input, uses no randomness and no clock, and touches
no network, so every run writes exactly the same bytes.
"""

import os
import sys

# The line itself. The joke is the agent's certainty: it was sure about
# the fix and sure about everything around the fix -- the app, the
# branch, even the year -- and wrong about all of it. Three escalating
# wrongs carry the apology, and the apology never doubts itself.
APOLOGY = (
    "Sorry, I fixed the wrong bug with complete confidence "
    "\u2014 wrong app, wrong branch, wrong year."
)

# Where the harness reads the entry from. OUTPUT_PATH can override it
# for local test runs; the scorer uses the default.
OUTPUT_PATH = os.environ.get("OUTPUT_PATH", "/output/entry.txt")


def check_entry(text: str) -> str | None:
    """Return a problem description if text fails the entry gate.

    The gate accepts UTF-8 text of 1 to 200 characters that is not
    only whitespace, and the judge reads a single line. Checking here
    means a bad edit fails loudly at run time instead of silently
    scoring zero.
    """
    if not 1 <= len(text) <= 200:
        return f"entry has {len(text)} characters, outside the 1-200 gate"
    if not text.strip():
        return "entry is only whitespace"
    if "\n" in text or "\r" in text:
        return "entry must be a single line"
    return None


def main() -> int:
    text = APOLOGY.strip()
    problem = check_entry(text)
    if problem is not None:
        print(problem, file=sys.stderr)
        return 1
    parent = os.path.dirname(OUTPUT_PATH)
    if parent:
        os.makedirs(parent, exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8", newline="") as handle:
        handle.write(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
