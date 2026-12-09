/** The value one step from `current`, kept within `min` and `max`; an empty field steps from `min` or 0. */
export function stepValue(current: number | undefined, delta: number, min?: number, max?: number): number {
	const start = current === undefined || Number.isNaN(current) ? min ?? 0 : current;
	let next = current === undefined || Number.isNaN(current) ? start : start + delta;
	// Avoid float drift such as 0.30000000000000004
	next = Math.round(next * 1e10) / 1e10;
	if (min !== undefined) next = Math.max(min, next);
	if (max !== undefined) next = Math.min(max, next);
	return next;
}

/** Whether `value` has reached `limit` (the minimum for `side` -1, the maximum for 1). */
export function atLimit(value: number | undefined, limit: number | undefined, side: 1 | -1): boolean {
	if (value === undefined || limit === undefined || Number.isNaN(value)) return false;
	return side < 0 ? value <= limit : value >= limit;
}
