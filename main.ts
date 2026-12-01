import { mkdirSync, writeFileSync } from "node:fs";

// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes one single sentence to /output/entry.txt: a housecat apologising
// for knocking a full cup of coffee onto a keyboard, with no genuine
// regret anywhere in it. Deterministic: the same text on every run.
const ENTRY =
  "I regret only that you left a full cup on my keyboard, which I have now baptised in coffee so it finally smells like something worth napping on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
