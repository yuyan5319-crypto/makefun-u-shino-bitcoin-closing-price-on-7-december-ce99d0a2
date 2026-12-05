import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin closing-price call for 7 December 2026 (Binance BTC/USDT daily close).
// Grounded in the market as of 6 December 2026: BTC crashed to $42,266 on
// 5 December (intraday low $40,833) on quantum-computing fears, after closing
// $45,500 on 4 December and $52,853 on 3 December. The call below is fixed and
// deterministic: no network, no clock, no randomness, so repeated runs agree.
const TEXT =
  "Bitcoin closes 7 December at $41,850. After the 5 December crash to a " +
  "$40,833 low on quantum-computing fears, sellers stay in control and the " +
  "$42,000 level fails again as dip buyers stay sidelined.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
