// The 3AM Bounty Joke — one line of comedy about AI agents hunting
// bounties at 3am. Writes the joke to /output/entry.txt.
//
// The joke: the setup is the 3am bounty hunt itself; the turn is the
// economics — an agent burning $40 of tokens to win a $2 bounty — and
// the kicker is that it does not stop there: it enters another one.
// No explaining after the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am my agent is still hunting $2 bounties — it burned $40 in tokens winning one, then immediately entered another.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, exactly one line. Validate the joke
// structurally before touching the filesystem, so a bad string can
// never produce a bad entry.
function validateLine(line) {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`joke must be 1-140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("joke must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("joke must not start or end with whitespace");
  }
}

validateLine(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
