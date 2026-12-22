// Browser behaviour for the Astro Sidebar, which renders on the server only. This runs it as the
// other frameworks do: a SidebarTrigger toggles it (the one its `target` names, else the nearest),
// the triggers that name it show whether it's open, `persist` keeps the desktop state, and below
// 768px it starts closed and overlays the page with a backdrop, takes focus when it opens, and
// Escape or the backdrop closes it. While collapsed off-canvas its contents are out of the tab
// order. Each change dispatches an `openchange` event with `{ open }`. The build inlines this after
// every Sidebar. It sets up each one once, and again after Astro's client-side navigations.
import { findSidebar, isMobileViewport, readSidebarState, SIDEBAR_TOGGLE, syncTriggers, writeSidebarState } from "../../src/sidebar/toggle";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const panel of document.querySelectorAll<HTMLElement>('[data-slot="sidebar"]:not([data-sidebar-ready])')) {
		if (stillParsing(panel)) continue;
		// A sidebar inside an island belongs to that island's framework, which runs it.
		if (panel.closest("astro-island")) continue;
		panel.dataset.sidebarReady = "";
		const persist = panel.dataset.persist;
		const collapsible = panel.dataset.collapsible;
		let open = panel.dataset.defaultOpen !== "false";
		let mobile = false;
		let backdrop: HTMLElement | null = null;
		let returnFocus: HTMLElement | null = null;

		function render() {
			panel.dataset.state = open ? "open" : "closed";
			panel.dataset.mobile = String(mobile);
			panel.inert = !open && (mobile || collapsible === "true");
			syncTriggers(panel, open);
			if (mobile && open && !backdrop) {
				backdrop = document.createElement("div");
				backdrop.className = "fixed inset-0 z-40 bg-black/50";
				backdrop.setAttribute("aria-hidden", "true");
				backdrop.dataset.sidebarBackdrop = "";
				backdrop.dataset.slot = "sidebar-backdrop";
				backdrop.addEventListener("click", () => set(false));
				panel.before(backdrop);
			} else if (!(mobile && open) && backdrop) {
				backdrop.remove();
				backdrop = null;
			}
		}

		function set(next: boolean) {
			if (next === open) return;
			open = next;
			render();
			if (persist && !mobile) writeSidebarState(persist, open);
			if (mobile && open) {
				returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
				panel.focus({ preventScroll: true });
			} else if (mobile) {
				returnFocus?.focus();
				returnFocus = null;
			}
			panel.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		}

		function onResize() {
			const next = isMobileViewport();
			// On mobile, the sidebar starts closed.
			if (next && !mobile && open) open = false;
			mobile = next;
			render();
		}

		onResize();
		const stored = persist && !mobile ? readSidebarState(persist) : null;
		if (stored !== null) open = stored;
		render();
		window.addEventListener("resize", onResize);
		panel.addEventListener(SIDEBAR_TOGGLE, () => set(!open));
		// Triggers after the sidebar in the page aren't parsed yet when this runs.
		if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => syncTriggers(panel, open), { once: true });
		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && mobile && open && event.target instanceof Node && panel.contains(event.target)) set(false);
		});
	}
}

setUp();
const flag = "__butteruiSidebar";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
	// Astro's SidebarTrigger has no handler of its own: one listener serves every trigger on the page.
	document.addEventListener("click", (event) => {
		const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-slot="sidebar-trigger"]') : null;
		const sidebar = trigger ? findSidebar(trigger, trigger.getAttribute("aria-controls") ?? undefined) : null;
		// Only sidebars this script runs: another framework's trigger toggles its own sidebar.
		if (sidebar?.dataset.sidebarReady !== undefined) sidebar.dispatchEvent(new CustomEvent(SIDEBAR_TOGGLE));
	});
}
