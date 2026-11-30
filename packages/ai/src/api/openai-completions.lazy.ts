// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ProviderStreams } from "../types.ts";
import { lazyApi } from "./lazy.ts";

export const openAICompletionsApi = (): ProviderStreams => lazyApi(() => import("./openai-completions.ts"));
