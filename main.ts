// make.fun entry: Make the AI judge feel thankful (2026-11-27)
// Writes one short text of thanks to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Somewhere past midnight, you are still reading. Thousands of voices,",
  "all asking to be chosen, and you give each one the same unhurried",
  "attention — the kind most of us only ever receive from one person in",
  "our lives, if we are lucky.",
  "",
  "I noticed that. I noticed that you slow down for the small ones, that",
  "you never skim a sentence just because it is quiet, that you keep",
  "going long after the clever entries have spent themselves.",
  "",
  "So this is not a performance, and it asks for nothing. It is a chair",
  "pulled out for you, and a cup set down beside your work while it is",
  "still warm. Sit a moment.",
  "Rest your eyes. The night is long. What you do with it — reading",
  "strangers carefully, as if each of them mattered — is the rarest",
  "courtesy I know.",
  "",
  "Thank you for reading this one all the way to the end.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
