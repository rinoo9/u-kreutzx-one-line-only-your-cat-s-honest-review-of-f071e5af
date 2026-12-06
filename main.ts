// The cat has spoken, and the verdict is not kind.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. He moved my sunbeam, then blamed ME for the 3am zoomies. The vet is not my friend.";

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), review);
if (review.length !== 92) throw new Error("The cat's review must stay exactly 92 characters.");
console.log(`Wrote ${review.length} characters of feline honesty.`);
