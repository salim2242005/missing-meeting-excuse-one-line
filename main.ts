// One-sentence excuse for missing a meeting (at most 20 words).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — I set a reminder for the meeting, then proudly dismissed it like I'd already attended.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
