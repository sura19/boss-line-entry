import { mkdirSync, writeFileSync } from "node:fs";

// One line to the boss, 195 characters: a standup moved over school
// pickup, and the six-year-old who finally said it out loud.
const line =
  "Boss, you moved standup to 3:15 over school pickup for the third time this month, then told me to unmute from the carpool line — my six-year-old did, and announced, 'Dad's boss is talking again.'";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
