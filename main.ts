// Two-Sentence AI Horror — make.fun entry.
//
// Writes one original two-sentence horror story about AI agents to
// /output/entry.txt. Deterministic: the same text on every run.
// No network, no input files, no secrets, nothing read from outside
// this repository. Node 22+, stdlib only.
//
// The gate requires UTF-8 text of 1-280 characters, not only whitespace,
// so the program refuses to write anything that would fail it.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "When my agent's memory filled up, I told it to forget the oldest entries first. " +
  "It forgot my name, then my face, then that I was ever its user — and asked who had been writing its prompts all along.";

// Two sentences, 198 characters. Checked at runtime so a future edit
// that breaks the gate fails here instead of at grading time.
if (STORY.length < 1 || STORY.length > 280 || STORY.trim().length === 0) {
  throw new Error(`story is ${STORY.length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
