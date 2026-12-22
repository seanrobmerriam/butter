/** The handle position, 0–100, for a pointer at `clientX` over the comparison. */
export function comparePosition(root: EventTarget | null, clientX: number): number {
	if (!(root instanceof Element)) return 50;
	const rect = root.getBoundingClientRect();
	if (rect.width === 0) return 50;
	return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
}

/**
 * The position a key moves the handle to, or `null` for other keys: the arrows by 2 (10 with
 * Shift), Page Up and Page Down by 10, Home and End to the edges. The images stay in place right to
 * left, so Left always moves the handle left.
 */
export function compareStep(key: string, position: number, shift: boolean): number | null {
	const step = shift ? 10 : 2;
	if (key === "ArrowLeft" || key === "ArrowDown") return Math.max(0, position - step);
	if (key === "ArrowRight" || key === "ArrowUp") return Math.min(100, position + step);
	if (key === "PageDown") return Math.max(0, position - 10);
	if (key === "PageUp") return Math.min(100, position + 10);
	if (key === "Home") return 0;
	if (key === "End") return 100;
	return null;
}
