import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your burrito got two full minutes of spinning, I only promised the ride.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
