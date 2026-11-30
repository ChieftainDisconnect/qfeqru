// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { vi } from "vitest";

/** Enable network code paths for tests that replace external I/O with local fixtures or mocks. */
export function allowNetwork(): void {
	vi.stubEnv("PI_OFFLINE", undefined);
}
