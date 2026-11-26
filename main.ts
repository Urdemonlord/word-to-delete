import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Word You'd Delete From the Dictionary: "goodbye"
// One word, seven letters. Delete it and nobody can ever leave:
// every parting becomes walking away in silence, no farewell left
// in the language. It is a real word every reader recognises; the
// joke lands the moment the word is gone, with no caption needed;
// the humour comes from the word itself and the gap its deletion
// leaves, not from shock; and it is not the first word the field
// thinks of (irregardless, moist, queue, synergy, literally and
// defenestration are the crowded picks). The gate allows 1 to 77
// characters, so enforce that here and fail loudly instead of
// shipping an invalid entry.
const WORD = "goodbye";

if (!/^\S{1,77}$/.test(WORD)) {
  throw new Error(`entry must be a single word of 1-77 characters, got: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");

// Read back and refuse to pass silently if the file is not exactly
// the one word: no trailing newline, no extra whitespace.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt must be exactly ${JSON.stringify(WORD)}`);
}
console.log(`wrote ${JSON.stringify(written)} (${written.length} chars)`);
