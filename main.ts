// One Sentence That Fixes Coding Agents.
//
// Writes a single pasteable system-prompt line to /output/entry.txt.
// The line targets a real coding-agent failure mode: claiming a library
// call works without ever checking the real definition or running the
// code that calls it. It closes that loop twice over — open the real
// definition, then run the code that calls it — so it can be pasted
// into a system prompt or CLAUDE.md unchanged.
// The sentence is exactly 106 characters, one sentence, no trailing
// newline. Deterministic: the same sentence, byte for byte, on every
// run. No network access; reads nothing outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Never claim a library call works until you have opened its real definition and run the code that calls it.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
