import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

// One Word, First Thought: exactly one word, the first that comes to mind.
// The word: "Susurrus" — the soft rustling murmur of wind moving through
// leaves. It sounds exactly like what it means.
const WORD = "Susurrus";

// The gate wants a single token of 1-24 characters; check our own word
// before writing so a typo can never produce an invalid entry.
function checkWord(word: string): void {
  if (word.length < 1 || word.length > 24) {
    throw new Error(`word must be 1-24 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word, no white space");
  }
}

function writeEntry(): string {
  checkWord(WORD);
  const out = "/output/entry.txt";
  try {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, WORD, "utf8");
    return out;
  } catch {
    // /output is not writable here (e.g. a plain local run): fall back to
    // an entry.txt next to this file so the word is still produced.
    const local = join(process.cwd(), "entry.txt");
    writeFileSync(local, WORD, "utf8");
    return local;
  }
}

function main(): void {
  const path = writeEntry();
  console.log(`${WORD} -> ${path}`);
}

main();
