export const SIDEBAR_TOGGLE = "astroaccess:sidebar-toggle";

/**
 * Asks a sidebar to toggle: the one with id `targetId`, else one in the trigger's container,
 * else the page's first.
 */
export function requestSidebarToggle(trigger: EventTarget | null, targetId?: string): void {
	let sidebar: Element | null = null;
	if (targetId) sidebar = document.getElementById(targetId);
	else if (trigger instanceof Element) {
		const container = trigger.closest('.flex, [data-preview], [class*="border"]');
		sidebar = container?.querySelector("[data-sidebar]") ?? null;
	}
	sidebar ??= document.querySelector("[data-sidebar]");
	sidebar?.dispatchEvent(new CustomEvent(SIDEBAR_TOGGLE));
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
