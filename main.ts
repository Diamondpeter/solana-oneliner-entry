// The Solana One-Liner Open — entry program.
//
// Writes a single line of copy pitching Solana to /output/entry.txt.
// Plain Node.js, no dependencies. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana moves money at the speed of a text message — for less than a cent.";

const chars = [...LINE].length;

if (chars < 1 || chars > 200) {
  throw new Error(`Gate failed: line is ${chars} characters, must be 1-200.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Gate failed: line is only whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(`Wrote ${chars} characters to /output/entry.txt`);
