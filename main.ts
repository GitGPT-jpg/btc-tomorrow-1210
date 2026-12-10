import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const text = "From $49,769, BTC closes tomorrow at $51,240 as spot-ETF inflows resume and trapped shorts cover; an hourly close below $48,900 kills the call.";
if (text.length > 160) throw new Error(`entry too long: ${text.length} > 160`);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
