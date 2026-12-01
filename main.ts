import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — a single jab at AI that sets up an apology and
// snaps it somewhere nobody asked for: the same wrong answer, nicer font.
const line =
  "The model apologized, corrected itself, then confidently gave me the same wrong answer in a nicer font.";

// The gate requires 1–160 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`line must be 1-160 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read the file back and refuse to finish unless it round-trips exactly:
// a silently wrong artifact would fail the gate and waste the entry.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt did not round-trip");
}
