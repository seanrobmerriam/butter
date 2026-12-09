/** The handle position, 0–100, for a pointer at `clientX` over the comparison. */
export function comparePosition(root: EventTarget | null, clientX: number): number {
	if (!(root instanceof Element)) return 50;
	const rect = root.getBoundingClientRect();
	return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
}

/** The position a key moves the handle to, or `null` for other keys. */
export function compareStep(key: string, position: number, shift: boolean): number | null {
	const step = shift ? 10 : 2;
	if (key === "ArrowLeft" || key === "ArrowDown") return Math.max(0, position - step);
	if (key === "ArrowRight" || key === "ArrowUp") return Math.min(100, position + step);
	if (key === "Home") return 0;
	if (key === "End") return 100;
	return null;
}
