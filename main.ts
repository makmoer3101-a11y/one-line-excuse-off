// The One-Line Excuse-Off, a make.fun bounty entry.
// Writes one excuse line (at most 180 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The TLS certificate expired at 02:14 and took checkout down with it. I renewed it at 02:15. You are welcome.";

// The gate refuses anything over 180 characters, so fail loudly here
// instead of silently writing a line the judge would never see.
if ([...LINE].length > 180) {
  throw new Error(`entry line is ${[...LINE].length} characters, over the 180 cap`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
