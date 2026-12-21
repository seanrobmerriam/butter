/** Where `value` sits between `min` and `max`, as a percentage. */
export function percentOf(value: number, min: number, max: number): number {
	return max === min ? 0 : ((value - min) / (max - min)) * 100;
}

/** The stepped value at `percent` of the track, within `min` and `max`. */
export function valueAt(percent: number, min: number, max: number, step: number): number {
	const raw = (percent / 100) * (max - min) + min;
	const stepped = Math.round(raw / step) * step;
	return Math.min(max, Math.max(min, Math.round(stepped * 1e10) / 1e10));
}

/** Whether an element lays out right to left. */
export function isRtl(element: Element | null): boolean {
	return element ? getComputedStyle(element).direction === "rtl" : false;
}

/** The pointer's position along a track, as a percentage (bottom-up when vertical, right-to-left in RTL). */
export function pointerPercent(track: Element | null, clientX: number, clientY: number, vertical: boolean): number {
	if (!track) return 0;
	const rect = track.getBoundingClientRect();
	const percent = vertical
		? ((rect.bottom - clientY) / rect.height) * 100
		: isRtl(track)
			? ((rect.right - clientX) / rect.width) * 100
			: ((clientX - rect.left) / rect.width) * 100;
	return Math.min(100, Math.max(0, percent));
}

/** The index of the value closest to `target`. */
export function closestIndex(values: number[], target: number): number {
	let best = 0;
	values.forEach((value, index) => {
		if (Math.abs(value - target) < Math.abs((values[best] ?? 0) - target)) best = index;
	});
	return best;
}

/** The keys a thumb handles. */
export const SLIDER_KEYS = ["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"];

/**
 * The value a key moves a thumb to, or `null` for other keys. Page Up and Page Down move ten
 * steps. In right-to-left pages, the left arrow increases the value.
 */
export function keyValue(key: string, value: number, min: number, max: number, step: number, rtl = false): number | null {
	const up = rtl ? "ArrowLeft" : "ArrowRight";
	const down = rtl ? "ArrowRight" : "ArrowLeft";
	if (key === up || key === "ArrowUp") return Math.min(max, value + step);
	if (key === down || key === "ArrowDown") return Math.max(min, value - step);
	if (key === "PageUp") return Math.min(max, value + step * 10);
	if (key === "PageDown") return Math.max(min, value - step * 10);
	if (key === "Home") return min;
	if (key === "End") return max;
	return null;
}

/** Captures the pointer on an element, so a drag keeps reporting moves outside it. */
export function capturePointer(target: EventTarget | null, pointerId: number): void {
	if (target instanceof Element) target.setPointerCapture(pointerId);
}
