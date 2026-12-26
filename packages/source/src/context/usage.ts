export interface ContextUsage {
	/** What used the tokens, such as "Input" or "Tools". */
	label: string;
	tokens: number;
	/** What they cost, in `currency`. */
	cost?: number;
}

/** A token count, short: 950, 12.5K, 1.2M. */
export function formatTokens(tokens: number): string {
	const short = (value: number, unit: string) => `${Number(value.toFixed(1))}${unit}`;
	if (tokens < 1000) return String(tokens);
	// 999,950 and up would round to "1000K".
	return tokens < 999_950 ? short(tokens / 1000, "K") : short(tokens / 1_000_000, "M");
}

/** The share of the window that's used, as a whole percentage from 0 to 100. */
export function usedPercent(used: number, max: number): number {
	return max > 0 ? Math.round(Math.min(Math.max(used / max, 0), 1) * 100) : 0;
}

/** An amount of money. The locale is fixed, so the server and the browser write the same text. */
export function formatCost(cost: number, currency: string): string {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
		maximumFractionDigits: cost > 0 && cost < 0.01 ? 4 : 2,
	}).format(cost);
}

export function usageVariant(percent: number): "default" | "warning" | "destructive" {
	return percent >= 95 ? "destructive" : percent >= 80 ? "warning" : "default";
}
