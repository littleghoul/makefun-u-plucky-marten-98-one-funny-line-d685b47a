import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error("Set MAKEFUN_OUTPUT_DIR to the output directory.");

const line = "Dad wrote instructions for everything. We scattered his ashes as shown in Fig. 2.";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
