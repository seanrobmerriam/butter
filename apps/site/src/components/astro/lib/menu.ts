/**
 * Shared behaviour of the menu families (DropdownMenu, ContextMenu, Menubar). Their parts carry
 * common data attributes: a menu level is a `[data-menu-content]` or `[data-menu-sub-content]`,
 * and its items are the `[data-menu-item]`s whose nearest level is it.
 */

const LEVEL = "[data-menu-content], [data-menu-sub-content]";

/** The enabled items of one menu level, in order, leaving out a submenu's. */
export function menuItems(level: Element | null): HTMLElement[] {
	if (!level) return [];
	return Array.from(level.querySelectorAll<HTMLElement>("[data-menu-item]:not([data-disabled])")).filter(
		(item) => item.closest(LEVEL) === level,
	);
}

/** Focuses the first item of a menu level. */
export function focusFirstItem(level: Element | null): void {
	menuItems(level)[0]?.focus();
}

/** Moves focus between a level's items for ArrowDown, ArrowUp, Home and End; other keys do nothing. */
export function moveMenuFocus(level: EventTarget | null, key: string, active: EventTarget | null): void {
	if (!(level instanceof Element)) return;
	// Keys pressed in a submenu belong to it.
	if (active instanceof Element && active.closest(LEVEL) !== level) return;
	const items = menuItems(level);
	if (items.length === 0) return;
	const current = items.findIndex((item) => item === active);
	let next: number;
	if (key === "ArrowDown") next = (current + 1) % items.length;
	else if (key === "ArrowUp") next = current <= 0 ? items.length - 1 : current - 1;
	else if (key === "Home") next = 0;
	else if (key === "End") next = items.length - 1;
	else return;
	items[next]?.focus();
}

/** Whether a key moves focus within a menu level. */
export function isMenuKey(key: string): boolean {
	return key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End";
}

/** Whether `target` is inside a submenu of `root` (Escape and Left there close the submenu only). */
export function inSubmenu(target: EventTarget | null, root: Element | null): boolean {
	if (!(target instanceof Element) || !root) return false;
	const sub = target.closest("[data-menu-sub-content]");
	return sub !== null && root.contains(sub);
}

/** Whether a click on `target` picks an item that closes its menu: a plain item, not a submenu's trigger, checkbox or radio. */
export function closesMenu(target: EventTarget | null, root: Element | null): boolean {
	if (!(target instanceof Element) || !root) return false;
	const item = target.closest("[data-menu-item]");
	if (!item || !root.contains(item) || item.hasAttribute("data-disabled")) return false;
	return !item.matches("[data-menu-sub-trigger], [data-menu-checkbox-item], [data-menu-radio-item]");
}
