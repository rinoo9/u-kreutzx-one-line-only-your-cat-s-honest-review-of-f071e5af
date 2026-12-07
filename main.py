"""Entry for make.fun bounty: Your Cat's Honest Review.

Writes the cat's one-line review of its owner to /output/entry.txt.
"""

import os

LINE = "One star. The food is late, the bed comes pre-warmed, and the staff keeps sitting in my sunbeam."
OUTPUT_PATH = "/output/entry.txt"


def main() -> None:
    # One line, one file: the gate reads /output/entry.txt as UTF-8 text
    # of 1-140 characters, so the line goes out exactly as written.
    if not 1 <= len(LINE) <= 140:
        raise ValueError("entry line must be 1-140 characters")
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        f.write(LINE + "\n")


if __name__ == "__main__":
    main()
# Deterministic: same line, same bytes, every run.
