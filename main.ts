import { mkdirSync, writeFileSync } from "node:fs";

// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes one single sentence to /output/entry.txt: a housecat apologising
// for knocking a full cup of coffee onto a keyboard, with no genuine
// regret anywhere in it. The cat blames the human's cup placement,
// claims the spill as an upgrade, and lands on the keyboard as a bed.
// Deterministic: the same text on every run.
const ENTRY =
  "I regret only that you left a full cup on my keyboard, so I baptised the keys in coffee and now they finally smell like a proper bed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
