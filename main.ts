// Your Houseplant's One-Line Review of You — entry program.
//
// Writes the entry review to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
// Deterministic: no input, no network, no randomness —
// the same line, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Four stars: waters me on schedule, praises me daily, but keeps rotating me toward the window like I'm a rotisserie chicken with feelings.";

// Fail loudly rather than write an entry the gate would refuse:
// exactly one sentence, 1-199 characters, not only whitespace,
// on a single line, ending with exactly one sentence-terminating mark.
const terminators = [...ENTRY].filter((c) => c === "." || c === "?" || c === "!").length;
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-199`);
}
if (terminators !== 1 || ENTRY.trim().length === 0) {
  throw new Error("entry must be exactly one sentence");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line with no newline characters");
}
const last = ENTRY[ENTRY.length - 1];
if (last !== "." && last !== "!" && last !== "?") {
  throw new Error("entry must end with exactly one sentence-terminating mark (. ! or ?)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
