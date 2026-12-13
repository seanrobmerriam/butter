const NUMERIC = /^-?\d+(\.\d+)?$/;

/** Compares two cells: numerically when both are plain numbers (after `$`, `,`, `%` and spaces), as text otherwise. */
export function compareCells(a: unknown, b: unknown): number {
	const rawA = String(a ?? "").trim();
	const rawB = String(b ?? "").trim();
	const numA = rawA.replace(/[$,%\s]/g, "");
	const numB = rawB.replace(/[$,%\s]/g, "");
	if (NUMERIC.test(numA) && NUMERIC.test(numB)) return parseFloat(numA) - parseFloat(numB);
	return rawA.localeCompare(rawB);
}

/** A row's value for a column key. Rows are plain objects. */
export function cellValue(row: unknown, key: string): unknown {
	return typeof row === "object" && row !== null ? (row as { [field: string]: unknown })[key] : undefined;
}

/** A cell's text, as the table shows it without a `cell` slot. */
export function cellText(value: unknown): string {
	return value === null || value === undefined ? "" : String(value);
}
