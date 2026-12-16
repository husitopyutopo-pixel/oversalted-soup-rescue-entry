// Save the Oversalted Soup — rescue-plan entry.
// Gate: /output/entry.txt must be UTF-8, 1-780 characters, non-blank.
// The plan itself stays within the brief's 120-word limit, numbered,
// with real amounts and times and only ordinary kitchen staples.
// Deterministic: fixed text only; no clock, random, network, or env reads,
// so every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "1. Ladle 3 cups of broth, without vegetables, into a jar; freeze it later as seasoning, so nothing is wasted.",
  "2. Add 3 cups of just-boiled water, 300g frozen peas, and one potato in 1cm cubes. Simmer 10 minutes, until the potato is tender.",
  "3. Taste. If still harsh, swap one more cup of broth for one cup of hot water; simmer 2 minutes.",
  "4. Stir in 1 tablespoon lemon juice (or vinegar) and 1 teaspoon sugar. Rest 2 minutes, then serve with plain bread.",
  "Why it works: removing salty broth cuts the total salt, unsalted water and vegetables dilute what remains, and acid with a little sweetness softens the saltiness.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
