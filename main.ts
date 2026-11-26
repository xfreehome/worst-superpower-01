import { mkdirSync, writeFileSync } from "node:fs";

// Worst Superpower — one line, at most 140 characters.
// The power: teleport anywhere, but only to the exact spot
// you are already standing in, and only on Tuesdays.
const entry =
  "My superpower: I can teleport anywhere \u2014 but only to the exact spot I am already standing in, and only on Tuesdays.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} characters)`);
