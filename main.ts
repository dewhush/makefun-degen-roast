import { writeFileSync, mkdirSync } from "node:fs";

// Roast a Degen Portfolio: one text, 160 characters or fewer.
const entryText = "Your portfolio has 47 coins, one thesis (number go up), and a stop-loss set to prayer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
