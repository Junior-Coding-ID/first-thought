import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single word for this entry: "Gumshoe" (7 characters).
// Chosen by blind cross-check: most surprising, vivid, and witty
// of the five candidates, with a detective-noir double meaning.
const WORD = "Gumshoe";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

// Fail fast: validate the word BEFORE writing, so an invalid entry
// is never written to the output dir in the first place.
if (WORD.length < 1 || WORD.length > 24 || /\s/.test(WORD)) {
  throw new Error(`WORD fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");

// Round-trip check: the gate requires UTF-8 text of 1-24 characters,
// not only whitespace, exactly one word, no trailing newline.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt mismatch: wrote ${JSON.stringify(WORD)}, read back ${JSON.stringify(written)}`);
}
if (written.length < 1 || written.length > 24 || /\s/.test(written)) {
  throw new Error(`entry.txt fails the gate: ${JSON.stringify(written)}`);
}
