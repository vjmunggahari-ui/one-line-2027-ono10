import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027 — a single sharp sentence predicting gold in 2027.
const ENTRY =
  "In 2027, gold hits $5,000 an ounce — not because gold got stronger, but because every currency on Earth got caught lying at once.";

// The gate: /output/entry.txt must be UTF-8 text of 1–200 characters,
// not only whitespace, and a single sentence. Fail loudly otherwise.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
