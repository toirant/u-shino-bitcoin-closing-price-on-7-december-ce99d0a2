// Bitcoin Closing Price on 7 December — make.fun entry
// Writes one exact Bitcoin price call plus one sentence of concrete
// reasoning to /output/entry.txt. The gate requires UTF-8 text of
// 1-240 characters, not only whitespace.
//
// The call is grounded on the live market at build time
// (6 December 2026, ~00:00 WAT): BTC/USDT was trading near $42,860,
// down about 6.8% in 24 hours after a flush to an intraday low of
// $40,703, with the 4 December daily low at $42,500. The close named
// here is the Binance BTC/USDT daily close on 7 December 2026.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One exact price in USD for the Binance BTC/USDT daily close on
// 7 December 2026, plus one sentence of reasoning naming the levels
// behind that number. No range, no second guess, no extra text.
const ENTRY =
  "$41,738 — the 7 December close settles between the $40,703 intraday low and the $42,500 low of 4 December as the selloff loses momentum but finds no bid strong enough to reclaim $43,000.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Validate the entry before writing it, so a bad text can never
// reach the gate: 1-240 characters, not only whitespace, exactly
// one price and exactly one reasoning sentence.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`Entry must be 1-240 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  // Exactly one price call: the text must open with a single dollar
  // amount followed by an em dash. The reasoning sentence after it
  // may name dollar levels ($40,703, $42,500, $43,000) as the levels
  // the call is tied to, but only the opening amount is the call.
  const call = text.match(/^\$[\d,]+ — /);
  if (!call) {
    throw new Error("Entry must open with one exact price followed by an em dash");
  }
  const laterCalls = text.slice(call[0].length).match(/^\$[\d,]+ — /g);
  if (laterCalls && laterCalls.length > 0) {
    throw new Error("Entry must hold exactly one price call");
  }
  // Exactly one reasoning sentence after the price: one terminal
  // full stop, at the very end of the text.
  const stops = (text.match(/\./g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error(`Entry must hold exactly one sentence, found ${stops} full stops`);
  }
}

validateEntry(ENTRY);

// Create the output directory if it is not there already.
// Never remove /output itself: the grader mounts it and runs this
// program as an unprivileged user, so deleting it fails the run.
mkdirSync(OUTPUT_DIR, { recursive: true });

writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

// Read-back round-trip check: what landed on disk must be exactly
// the text we validated, byte for byte.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ENTRY) {
  throw new Error("Read-back mismatch: /output/entry.txt differs from ENTRY");
}

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
