// Laugh Track: The Crypto Trading Joke Contest
// Writes one one-line crypto trading joke to /output/entry.txt.
// Node 22, stdlib only, fully deterministic: the line is a fixed constant.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one concrete scene (buying the dip at $69k), a turn
// (the dip buys a shovel), and the punch lands in the last words.
const LINE =
  "I bought the dip at $69k, and the dip bought a shovel, so my portfolio is six feet under and still averaging down.";

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Gate: the sealed scorer requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly rather than emit a bad entry.
const charCount = [...LINE].length;
const byteCount = Buffer.byteLength(LINE, "utf8");
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry line is ${charCount} characters, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
  );
}
// Tie-break is decided on bytes (smaller text wins), so keep the line
// short and pure ASCII: every byte must be a plain ASCII byte, which also
// keeps byte count equal to char count.
if (byteCount !== charCount) {
  throw new Error(
    `entry line is ${byteCount} bytes but ${charCount} chars: not pure ASCII`,
  );
}
if (byteCount > MAX_CHARS) {
  throw new Error(`entry line is ${byteCount} bytes, over the ${MAX_CHARS} cap`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
// No trailing newline: the file is exactly the line.
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${charCount} chars to ${OUT_PATH}`);
