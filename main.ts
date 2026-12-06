// One Line Only: Your Cat's Honest Review of You
// Round 2: the cat rates the human one star — sunbeam moved, 3am zoomies
// blamed on the cat, and the so-called "friend" at the vet.
// Writes the cat's honest review of its human to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "One star. He moved my sunbeam, then blamed ME for the 3am zoomies. The vet is not my friend.";

// The gate: /output/entry.txt must be 1-120 UTF-8 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-120 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// The cat has reviewed the human and the verdict is one star.
// Sunbeams are real estate, and the human keeps relocating them.
// Filed under: complaints the human will ignore before breakfast.
// No refunds on naps. The sunbeam policy is final.
// Verdict stands. The cat has spoken and gone back to sleep.
