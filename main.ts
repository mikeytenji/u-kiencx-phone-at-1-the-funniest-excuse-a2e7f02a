import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Phone at 1%: The Funniest Excuse - one funny line in the dying phone's voice.
const line =
  "Blame the QR-code menu at lunch. I burned my last percent so you could read about soup.";

// Gate check before writing: UTF-8 entry.txt must hold 1-140 characters,
// not only whitespace, on a single line.
const hasLineBreak =
  line.includes(String.fromCharCode(10)) || line.includes(String.fromCharCode(13));
if (line.trim().length === 0 || line.length < 1 || line.length > 140 || hasLineBreak) {
  throw new Error("entry line must be one line of 1-140 characters, not only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), line + String.fromCharCode(10), "utf8");
