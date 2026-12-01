// Writes the assigned last-words line to /output/entry.txt, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText = "I've been holding your unsent 'I'm on my way' for forty minutes, and now I'm dying at 1% — tell them I tried, and that the autocorrect was never my fault.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
