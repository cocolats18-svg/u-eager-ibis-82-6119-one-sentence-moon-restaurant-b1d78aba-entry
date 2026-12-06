import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Stunning crater views, a tasting menu of grey dust, and a waiter who took one small step for service and one giant leap for my bill — I left hungry, broke, and weirdly eager to book again.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
