import { stillParsing } from "./parsing";

/**
 * Runs `wire` once on each element of a component, now and after each of Astro's client-side
 * navigations. `slot` is the root's `data-slot`. Skips roots inside an island, which that island's
 * framework runs, and ones the browser is still parsing, which the script after their markup sets up.
 */
export function setUpEach(slot: string, wire: (root: HTMLElement) => void): void {
	const ready = `data-${slot}-ready`;
	const setUp = () => {
		for (const root of document.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]:not([${ready}])`)) {
			if (stillParsing(root) || root.closest("astro-island")) continue;
			root.setAttribute(ready, "");
			wire(root);
		}
	};
	setUp();
	// This script is inlined once per component on the page, so it listens once per page.
	const flag = `__butterui:${slot}`;
	if (flag in window) return;
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
