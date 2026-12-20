import { menuItems } from "../lib/menu";

/** The menus of a menubar, in order, by id. */
function menuIds(menubar: Element | null): string[] {
	if (!menubar) return [];
	return Array.from(menubar.querySelectorAll<HTMLElement>("[data-menubar-trigger]"))
		.filter((trigger) => trigger.closest("[data-menubar]") === menubar)
		.map((trigger) => trigger.dataset["menuId"] ?? "")
		.filter((id) => id !== "");
}

/** The id of the menu `step` places from `from`, wrapping around. */
export function adjacentMenu(menubar: Element | null, from: string, step: 1 | -1): string | null {
	const ids = menuIds(menubar);
	const index = ids.indexOf(from);
	if (index === -1 || ids.length === 0) return null;
	return ids[(index + step + ids.length) % ids.length] ?? null;
}

/** A menu's trigger. */
export function menuTrigger(menubar: Element | null, menu: string): HTMLElement | null {
	return menubar?.querySelector<HTMLElement>(`[data-menubar-trigger][data-menu-id="${CSS.escape(menu)}"]`) ?? null;
}

/** A menu's content. */
export function menuContent(menubar: Element | null, menu: string): HTMLElement | null {
	return menubar?.querySelector<HTMLElement>(`[data-menu-content][data-menu-id="${CSS.escape(menu)}"]`) ?? null;
}

/** In a mega menu, Left and Right move between items as Up and Down do. */
export function stepMegaItem(from: EventTarget | null, step: 1 | -1): void {
	if (!(from instanceof Element)) return;
	const items = menuItems(from.closest("[data-menu-content]"));
	const index = items.findIndex((item) => item === from.closest("[data-menu-item]"));
	if (items.length === 0) return;
	items[(index + step + items.length) % items.length]?.focus();
}

/** Whether `target` is inside an element matching `selector`. */
export function within(target: EventTarget | null, selector: string): boolean {
	return target instanceof Element && target.closest(selector) !== null;
}

/**
 * Keeps the bar one tab stop: `current` (or the first trigger, for `null`) has tabindex 0 and the
 * other triggers -1, so Tab leaves the bar and comes back to the trigger last used.
 */
export function rovingTriggers(menubar: Element | null, current: Element | null): void {
	if (!menubar) return;
	const triggers = Array.from(menubar.querySelectorAll<HTMLElement>("[data-menubar-trigger]")).filter(
		(trigger) => trigger.closest("[data-menubar]") === menubar,
	);
	const active = current && triggers.includes(current as HTMLElement) ? current : triggers[0];
	for (const trigger of triggers) trigger.tabIndex = trigger === active ? 0 : -1;
}
