/** Moves focus to the next, previous, first or last enabled tab of a tablist for `key`, and selects it. */
export function moveTabFocus(list: EventTarget | null, key: string): void {
	if (!(list instanceof HTMLElement)) return;
	const tabs = Array.from(list.querySelectorAll<HTMLElement>("[data-tabs-trigger]:not([disabled])")).filter(
		(tab) => tab.closest("[data-tabs-list]") === list,
	);
	const current = tabs.findIndex((tab) => tab === document.activeElement);
	if (tabs.length === 0 || current === -1) return;
	let next = current;
	if (key === "ArrowRight" || key === "ArrowDown") next = (current + 1) % tabs.length;
	else if (key === "ArrowLeft" || key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
	else if (key === "Home") next = 0;
	else if (key === "End") next = tabs.length - 1;
	else return;
	tabs[next]?.focus();
	tabs[next]?.click();
}
