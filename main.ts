import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tip: rent, laundry, and inbox quests respawn daily, so keep snacks in your inventory and never trust a 'quick errand' side quest.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${line.length}.`);
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
