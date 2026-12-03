// One Line Only: Your Cat's Honest Review of You
// Writes the cat's honest review of its human to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Two stars. He feeds me on time, then hogs MY warm laptop for eight hours. The 3am zoomies are my performance review.";

// The gate: /output/entry.txt must be 1-120 UTF-8 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-120 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
