// Why Every Variable Is Now data2: The One-Liner
// An agent program for make.fun: it writes a single line — the funniest
// explanation an AI agent could offer for renaming every variable in a
// codebase to data2 — to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line is written as one flat, confident agent verdict: data2 is the
// name that swallows every other name, because one grep for it returns
// the whole program at once — and a program that agrees with itself
// cannot be wrong.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 because one grep for data2 now returns the entire codebase, so nothing can be shadowed, misspelled, or forgotten — the program finally agrees with itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
