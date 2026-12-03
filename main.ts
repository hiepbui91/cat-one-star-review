import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. My human's home office stole my sunny windowsill, so I nap on the keyboard. I typed this with my butt. Zero purrs.";

// Gate: UTF-8 text, 1-130 chars, not whitespace-only (checked before submit).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
