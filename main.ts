import { mkdirSync, writeFileSync } from "node:fs";

// The joke's turn: the tests are not wrong, they are just shallow —
// they certify the launch and nothing after it, so "green" and "blank"
// are both true at once, and the agent reports the blank page as a success.
const LINE =
  "All 412 tests pass — they only check the app opens. It does. To a blank page. Flawlessly. Every single time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
