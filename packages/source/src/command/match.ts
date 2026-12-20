/** Lower case, with hyphens, underscores and runs of spaces read as one space. */
function normalize(text: string): string {
	return text.toLowerCase().replace(/[-_\s]+/g, " ").trim();
}

/**
 * Whether any of `texts` contains the query, ignoring case and treating hyphens and underscores
 * as spaces (so "search emoji" finds `search-emoji`); an empty query matches everything.
 */
export function matchesQuery(query: string, texts: (string | undefined)[]): boolean {
	const needle = normalize(query);
	if (!needle) return true;
	return texts.some((text) => text !== undefined && normalize(text).includes(needle));
}

/** An item's element id, from the command's id prefix and the item's value. */
export function itemId(base: string, value: string): string {
	return `${base}-item-${value.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
}

/** The command's selectable items: shown and enabled, in order. */
export function selectableItems(command: Element | null): HTMLElement[] {
	if (!command) return [];
	return Array.from(command.querySelectorAll<HTMLElement>("[data-command-item]")).filter(
		(item) => item.closest("[data-command]") === command && !item.classList.contains("hidden") && item.dataset["disabled"] !== "true",
	);
}

/** The value of the item `step` places from `active` among the selectable items, wrapping. */
export function stepActive(command: Element | null, active: string, step: 1 | -1): string | null {
	const items = selectableItems(command);
	if (items.length === 0) return null;
	const index = items.findIndex((item) => item.dataset["value"] === active);
	const next = items[index === -1 ? (step > 0 ? 0 : items.length - 1) : (index + step + items.length) % items.length];
	next?.scrollIntoView({ block: "nearest" });
	return next?.dataset["value"] ?? null;
}

/** The selectable item with this value. */
export function itemByValue(command: Element | null, value: string): HTMLElement | null {
	return selectableItems(command).find((item) => item.dataset["value"] === value) ?? null;
}
