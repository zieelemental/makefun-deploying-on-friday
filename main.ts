// Deploying on a Friday — weekend plans, incident channel edition.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Deploying on Friday is just scheduling your weekend with the incident channel and calling it confidence.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
