import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin closing-price call for 7 December 2026 (Binance BTC/USDT daily close).
//
// The entry is a single fixed text: one exact price in USD plus one sentence
// of concrete reasoning naming the level and the catalyst behind the number.
// It is grounded in the market as of 6 December 2026: BTC crashed to $42,266
// on 5 December (intraday low $40,833) on quantum-computing fears, after
// closing $45,500 on 4 December and $52,853 on 3 December. The $41,850 call
// sits just under the $42,000 level the reasoning says fails again, so the
// number follows from the mechanism the sentence names rather than sitting
// beside it. The call is fixed and deterministic: no network, no clock, no
// randomness, so repeated runs produce byte-identical output.
//
// Before writing, the entry is validated against the competition gate: the
// text must be 1-240 characters, hold exactly one price call (one "$" amount
// in its first sentence; the reasoning sentence may name other dollar levels
// it refers to), and hold exactly two sentences: the price call, then the
// one sentence of reasoning behind it.
const TEXT =
  "Bitcoin closes 7 December at $41,850. After the 5 December crash to a " +
  "$40,833 low on quantum-computing fears, sellers stay in control and the " +
  "$42,000 level fails again as dip buyers stay sidelined.";

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry length ${text.length} outside 1-240 chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const sentences = text.split(/(?<=[.!?])\s+/);
  if (sentences.length !== 2) {
    throw new Error(`entry must hold two sentences, found ${sentences.length}`);
  }
  const callPrices = sentences[0].match(/\$\d[\d,]*/g) ?? [];
  if (callPrices.length !== 1) {
    throw new Error(`price call must hold exactly one price, found ${callPrices.length}`);
  }
}

checkEntry(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
