/** The enabled tabs of a tablist, leaving out those of a Tabs nested in a panel. */
export function enabledTabs(list: HTMLElement): HTMLElement[] {
	return Array.from(list.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]:not([disabled])')).filter(
		(tab) => tab.closest('[data-slot="tabs-list"]') === list,
	);
}

/**
 * The tab a key moves to: Left and Right in a horizontal list (swapped in right-to-left text),
 * Up and Down in a vertical one, and Home and End in both. Null for other keys.
 */
export function tabForKey(tabs: HTMLElement[], current: number, key: string, vertical: boolean, rtl: boolean): HTMLElement | null {
	if (tabs.length === 0 || current === -1) return null;
	const back = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
	const forward = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
	if (key === forward) return tabs[(current + 1) % tabs.length] ?? null;
	if (key === back) return tabs[(current - 1 + tabs.length) % tabs.length] ?? null;
	if (key === "Home") return tabs[0] ?? null;
	if (key === "End") return tabs[tabs.length - 1] ?? null;
	return null;
}

/** Moves focus to the tab `key` reaches in a tablist, and selects it by clicking it. */
export function moveTabFocus(list: EventTarget | null, key: string): void {
	if (!(list instanceof HTMLElement)) return;
	const tabs = enabledTabs(list);
	const current = tabs.findIndex((tab) => tab === document.activeElement);
	const vertical = list.getAttribute("aria-orientation") === "vertical";
	const next = tabForKey(tabs, current, key, vertical, getComputedStyle(list).direction === "rtl");
	next?.focus();
	next?.click();
}
