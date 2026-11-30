// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type { MarketType } from "@nikopack/ti-trading-risk";

export type FuturesMarginType = "isolated" | "cross";
export type FuturesPositionMode = "one-way" | "hedge";

export interface ExchangeCredentials {
	apiKey: string;
	secret: string;
	password?: string;
}
