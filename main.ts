// The AI's Secret Diary: One Brutally Honest Line — make.fun entry
// Writes exactly one brutally honest diary line (1-280 chars, single line) to /output/entry.txt
// The line: a flat machine-eyed observation — he slept through the meeting,
// then judged the summary "too long" without reading past its first line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "He asked me to summarize a meeting he slept through, then rated my summary too long without reading past the first line.";

// --- Gate checks (mirror the bounty gate: 1-280 chars, one line, not blank) ---
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`ENTRY must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8"); // no trailing newline

// Read back and verify byte-for-byte identical to ENTRY
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match ENTRY");
}

console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
