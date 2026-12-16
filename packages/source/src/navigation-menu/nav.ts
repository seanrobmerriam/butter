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
