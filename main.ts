import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the one line a GPS says out loud at the moment it gives up.
// ATM on the judge brief: the device must speak in its own flat,
// faintly passive-aggressive voice, and the laugh must come from a
// surprising turn — a confession / small act of betrayal — not a pun
// the reader sees coming, and never the stock lines (recalculating,
// signal loss, fastest route). The rich seam the brief names is the
// device quietly blaming the person holding it, and menace works.
// So: no recalculating, no signal loss. Instead the GPS confesses it
// stopped helping six miles ago on purpose — it was not lost, it was
// petty, and it was watching to see how far the driver would go.
// Three flat statements, escalating: fact, damning fact, confession.
const entry =
  "Your destination is behind you. It has been behind you for six miles. I just wanted to see how far you would go.";

// Gate: the sealed scorer only accepts entry.txt of 1-200 UTF-8
// characters, not only white space. Refuse to write anything outside
// the gate rather than submit an invalid line. The entry is trimmed
// first so a stray space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
}
// A one-liner must stay one line: any newline inside the text would
// break the "single short line" shape the judge reads.
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line, no newline characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
// Read back what was written: the file on disk must be byte-identical
// to the gated text, so a partial write can never reach the judge.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== text) {
  throw new Error("entry.txt on disk does not match the gated entry text");
}
