// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ExecutionEnv } from "../types.ts";

/** Filesystem and shell context required by the built-in execution tools. */
export interface ExecutionToolContext {
	env: ExecutionEnv;
}
