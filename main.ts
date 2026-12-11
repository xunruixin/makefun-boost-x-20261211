// Boost make.fun's newest posts on X — entry program.
// Node 22, standard library only. The entry is the posts themselves: up to 4
// posts of our own on X, all from one public account, each quoting or
// replying directly to a different one of make.fun's newest posts on
// x.com/makefunai, each in words of its own carrying make.fun (or @makefunai)
// and our play code. The house reads POSTS.json from this repository and the
// posts' reposts, quotes and likes from X.
//
// All this program has to do is copy POSTS.json from the repository root to
// /output/POSTS.json and exit 0. Nothing it writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
