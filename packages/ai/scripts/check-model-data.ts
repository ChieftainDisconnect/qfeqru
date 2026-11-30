#!/usr/bin/env node
// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh

import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateGeneratedModelData } from "./model-data.ts";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

try {
	validateGeneratedModelData(packageRoot);
	console.log("Generated model data is valid.");
} catch (error) {
	console.error(error instanceof Error ? error.message : String(error));
	console.error("\nModel data is missing or stale. Run `npm run hydrate:model-data:snapshot` from the repository root.");
	process.exitCode = 1;
}
