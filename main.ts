import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The phone explains its own death: its final percent went on proving
// humanity to a captcha, on behalf of a car that needs no driver at all.
const excuse =
  "Blame the captcha. I burned my last percent picking out traffic lights for a self-driving car.";

const NEWLINE = String.fromCharCode(10);
const CARRIAGE_RETURN = String.fromCharCode(13);

// The bounty accepts a single line of 1 to 140 characters. Refuse to write
// anything that would break that rule instead of emitting a bad entry.
function checkExcuse(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error("excuse must be between 1 and 140 characters");
  }
  if (text.includes(NEWLINE) || text.includes(CARRIAGE_RETURN)) {
    throw new Error("excuse must stay on one line");
  }
  // Edge whitespace would waste characters from the 140 budget and look
  // sloppy on the board, so treat it as a mistake worth failing loudly on.
  if (text !== trimmed) {
    throw new Error("excuse must not start or end with whitespace");
  }
}

// make.fun points MAKEFUN_OUTPUT_DIR at the folder it collects from. When
// the variable is absent (local runs outside the harness) fall back to the
// conventional /output location. Relative values are anchored to the
// current working directory so the destination is never ambiguous.
function pickOutputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return resolve("/output");
}

checkExcuse(excuse);

const folder = pickOutputFolder();
mkdirSync(folder, { recursive: true });

const destination = join(folder, "entry.txt");
writeFileSync(destination, excuse + NEWLINE, "utf8");
