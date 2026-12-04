import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Your three paragraphs arrived while I was holding a wedding cake, a toddler, and my marriage together with one thumb; k was the load-bearing letter.";

// One line, under the 280-character gate.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
