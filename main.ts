import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final pick: the toddler is both culprit and search party. "Helped me
// look for it" reads like a real message someone would send, and the
// punchline lands last, on the very concerned detective.
const entry =
  "Sorry I'm late — my toddler hid my shoe, then helped me look for it like a very concerned detective.";

function assertEntryLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("entry must not contain repeated whitespace");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

function outputDir(): string {
  const chosen = process.env.MAKEFUN_OUTPUT_DIR;
  if (chosen) {
    mkdirSync(chosen, { recursive: true });
    return chosen;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "out");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

assertEntryLine(entry);
const path = join(outputDir(), "entry.txt");
writeFileSync(path, entry, "utf8");
console.log(entry);
console.log(`${[...entry].length} characters -> ${path}`);
