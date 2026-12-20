/** An item's element. */
function item(root: Element | null, id: string): HTMLElement | null {
	return root?.querySelector<HTMLElement>(`[data-navigation-menu-item][data-item-id="${CSS.escape(id)}"]`) ?? null;
}

/** An item's trigger, if it has a panel. */
export function itemTrigger(root: Element | null, id: string): HTMLElement | null {
	return item(root, id)?.querySelector<HTMLElement>("[data-navigation-menu-trigger]") ?? null;
}

/** The links and buttons of an item's panel. */
export function contentLinks(root: Element | null, id: string): HTMLElement[] {
	const content = item(root, id)?.querySelector("[data-navigation-menu-content]");
	return content ? Array.from(content.querySelectorAll<HTMLElement>("a, button")) : [];
}

/** Whether focus moved out of the open item. */
export function leftItem(root: Element | null, open: string | null, next: EventTarget | null): boolean {
	if (open === null) return false;
	const current = item(root, open);
	return !(next instanceof Node && current?.contains(next));
}

/** The top-level triggers and links of a navigation menu, in order, leaving out a nested menu's. */
export function topLevel(root: Element | null): HTMLElement[] {
	if (!root) return [];
	return Array.from(
		root.querySelectorAll<HTMLElement>("[data-navigation-menu-trigger], [data-navigation-menu-link][data-variant=trigger]"),
	).filter((element) => element.closest("[data-navigation-menu]") === root && !element.closest("[data-navigation-menu-content]"));
}

/** The top-level trigger or link Left or Right moves to from `from` (swapped right to left), wrapping. */
export function adjacentTop(root: Element | null, from: EventTarget | null, key: string): HTMLElement | null {
	const items = topLevel(root);
	const index = items.findIndex((element) => element === from);
	if (index === -1 || items.length === 0) return null;
	const rtl = root !== null && getComputedStyle(root).direction === "rtl";
	const step = (key === "ArrowRight") !== rtl ? 1 : -1;
	return items[(index + step + items.length) % items.length] ?? null;
}
