export const SIDEBAR_TOGGLE = "butterui:sidebar-toggle";

/**
 * Asks a sidebar to toggle: the one with id `targetId`, else the nearest one around the trigger
 * (the first sidebar inside the trigger's closest ancestor that holds one).
 */
export function requestSidebarToggle(trigger: EventTarget | null, targetId?: string): void {
	findSidebar(trigger, targetId)?.dispatchEvent(new CustomEvent(SIDEBAR_TOGGLE));
}

/** The sidebar a trigger toggles: the one with id `targetId`, else the nearest one around it. */
export function findSidebar(trigger: EventTarget | null, targetId?: string): HTMLElement | null {
	let sidebar: HTMLElement | null = targetId ? document.getElementById(targetId) : null;
	if (!sidebar && trigger instanceof Element) {
		for (let node = trigger.parentElement; node && !sidebar; node = node.parentElement) {
			sidebar = node.querySelector<HTMLElement>("[data-sidebar]");
		}
	}
	return sidebar;
}

/** Sets `aria-expanded` on the triggers that name this sidebar by id. */
export function syncTriggers(sidebar: Element | null, open: boolean): void {
	if (!sidebar?.id) return;
	for (const trigger of document.querySelectorAll(`[data-sidebar-trigger][aria-controls="${CSS.escape(sidebar.id)}"]`)) {
		trigger.setAttribute("aria-expanded", open ? "true" : "false");
	}
}

/** Whether the viewport is narrower than the sidebar's mobile breakpoint. */
export function isMobileViewport(): boolean {
	return typeof window !== "undefined" && window.innerWidth < 768;
}

export function readSidebarState(key: string): boolean | null {
	try {
		const stored = localStorage.getItem(key);
		return stored === "open" ? true : stored === "closed" ? false : null;
	} catch {
		return null;
	}
}

export function writeSidebarState(key: string, open: boolean): void {
	try {
		localStorage.setItem(key, open ? "open" : "closed");
	} catch {
		// Private browsing: the state just won't persist
	}
}
