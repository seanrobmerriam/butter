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

/**
 * Moves focus between a level's items for ArrowDown, ArrowUp, Home and End, and to the next item
 * whose text starts with a typed letter (typeahead); other keys do nothing.
 */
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
	else if (isTypeaheadKey(key)) next = typeaheadIndex(items, current, key);
	else return;
	if (next >= 0) items[next]?.focus();
}

/** Whether a key is a single printable character, which jumps to a matching item. */
export function isTypeaheadKey(key: string): boolean {
	return key.length === 1 && key !== " ";
}

/** The next item after `current` whose text starts with `key`, wrapping around; -1 for none. */
function typeaheadIndex(items: HTMLElement[], current: number, key: string): number {
	const letter = key.toLocaleLowerCase();
	for (let step = 1; step <= items.length; step++) {
		const index = (current + step) % items.length;
		if ((items[index]?.textContent ?? "").trim().toLocaleLowerCase().startsWith(letter)) return index;
	}
	return -1;
}

/** Whether a key moves focus within a menu level. */
export function isMenuKey(key: string): boolean {
	return key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End";
}

/** Whether `element` lays out right to left, which swaps the keys that open and close submenus. */
export function isRtl(element: Element | null): boolean {
	return element !== null && getComputedStyle(element).direction === "rtl";
}

/** The key that opens a submenu from its trigger: ArrowRight, or ArrowLeft right to left. */
export function subOpenKey(element: Element | null): string {
	return isRtl(element) ? "ArrowLeft" : "ArrowRight";
}

/** The key that closes a submenu from inside it: ArrowLeft, or ArrowRight right to left. */
export function subCloseKey(element: Element | null): string {
	return isRtl(element) ? "ArrowRight" : "ArrowLeft";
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

/**
 * Where a context menu opens: at the pointer, or below the start of the focused element when the
 * keyboard (the context-menu key or Shift+F10) opened it, which reports no pointer position.
 */
export function contextMenuPoint(target: EventTarget | null, button: number, x: number, y: number): { x: number; y: number } {
	const fromKeyboard = button !== 2 && x === 0 && y === 0;
	if (fromKeyboard && target instanceof Element) {
		const rect = target.getBoundingClientRect();
		return { x: isRtl(target) ? rect.right : rect.left, y: rect.bottom };
	}
	return { x, y };
}

/** Moves a fixed menu at `point` back inside the window, 8px from its edges, once it's displayed. */
export function fitInViewport(menu: HTMLElement, point: { x: number; y: number }): { x: number; y: number } {
	const margin = 8;
	const { width, height } = menu.getBoundingClientRect();
	return {
		x: Math.max(margin, Math.min(point.x, window.innerWidth - width - margin)),
		y: Math.max(margin, Math.min(point.y, window.innerHeight - height - margin)),
	};
}
