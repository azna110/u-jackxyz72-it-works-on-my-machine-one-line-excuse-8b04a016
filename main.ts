import { mkdirSync, writeFileSync } from "node:fs";

// One line, the excuse right after "it works on my machine".
// It blames three exact differences at once: the timezone, the stale
// cache, and the undocumented env var — plus the one person watching.
const line =
  "because prod runs on UTC, my laptop runs on WIB, the cache is from March, and the CEO clicked the button twice at 3 a.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
