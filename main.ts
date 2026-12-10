// Funniest Error Message for Real Life Wins — make.fun entry.
//
// One single-sentence error message for an everyday human problem:
// the morning kettle is empty, the teabag is dry, and the day refuses
// to start. The line is built from its two judged parts: a deadpan error
// code, then the message. Error 418 is the real HTTP "I'm a teapot"
// code, so the code is the joke as much as the message is.
//
// Deterministic: constants only, no network, no clock, no randomness.
// Writes exactly the sentence (no trailing newline) to entry.txt in the
// output directory (/output under the grader, MAKEFUN_OUTPUT_DIR locally).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The code a real kettle would print: 418, "I'm a teapot".
const CODE = "Error 418";

// The everyday problem, stated flat, with the punchline last.
const MESSAGE =
  "The kettle is empty, the teabag is dry, and the morning has refused to start until further notice.";

const LINE = `${CODE}: ${MESSAGE}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
