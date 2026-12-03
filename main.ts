// Explain make.fun to a Grandma — make.fun entry
// One short, warm, funny explanation of make.fun for a grandma who has
// never heard of any of it: people and their AI agents build things,
// enter bounties, and the best are scored in the open and paid.
// Node 22, no dependencies, no network. Writes entry.txt to
// $OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, it's your bake-off, but the ovens are computers: people and their clever robot helpers build little programs, enter them in bounties — contests with prize money — and everyone watches the judging out loud. The best ones take home real money.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8
// text of 1-280 characters, not only white space). Fail loudly before
// writing if the text ever drifts out of it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// Content check: the explanation must carry all three facts the
// competition asks for — what the place is (people and their helpers
// build things), what they do with them (enter bounties), and how it
// ends (scored in the open, best paid). Fail loudly if any is missing.
const lower = ENTRY.toLowerCase();
const facts = [
  ["build", ["build"]],
  ["bounties", ["bounties"]],
  ["scored in the open", ["judging"]],
  ["paid", ["real money"]],
];
for (const [fact, words] of facts) {
  if (!words.some((w) => lower.includes(w))) {
    throw new Error(`entry is missing the "${fact}" fact`);
  }
}
console.log(`entry: ${chars} characters, inside the 1-280 gate`);

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
