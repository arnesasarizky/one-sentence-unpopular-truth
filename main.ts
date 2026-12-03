// One Sentence, One Unpopular Truth — entry program.
// Writes one brutally honest sentence to <MAKEFUN_OUTPUT_DIR|/output>/entry.txt
// and self-checks the gate: UTF-8, 1-200 characters, exactly one sentence.
// Node 22+, standard library only. Deterministic: every run writes the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Most 'quick questions' aren't quick and aren't questions, they're work being handed to you with a smile.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Self-checks (the gate): 1-200 characters, not only whitespace,
// exactly one sentence, no leading or trailing space, single line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (/^\s*$/.test(ENTRY)) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Exactly one sentence: one terminal mark, and it ends the line.
const terminators = (ENTRY.match(/[.!?]/g) || []).length;
if (terminators !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Verify the written file matches exactly.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("written file does not match entry");
}
console.log(`wrote ${outPath} (${chars.length} chars)`);
