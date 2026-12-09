// Entry program for make.fun's "One Instant Noodle Pack, One Genius Upgrade" bounty.
// Writes the upgrade sentence to <output>/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Toss the drained noodles in a screaming-hot wok with garlic and chili oil until the edges crisp, then pour the broth back over for a smoky, restaurant-grade bowl.";

// Gate: the upgrade must be one sentence of 1-180 characters (the scorer's valid range).
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-180 characters, got ${ENTRY.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
