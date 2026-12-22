// Browser behaviour for the Astro HoverCard, which renders on the server only, so its card can't
// see the open state through context there. This opens it after `openDelay` ms of hover or focus,
// closes it `closeDelay` ms after both leave, and Escape closes it at once, as the other frameworks
// do. Each change dispatches an `openchange` event with `{ open }`. The build inlines this after
// every HoverCard. It sets up each one once, and again after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="hover-card"]:not([data-hover-card-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.hoverCardReady = "";
		const content = [...root.querySelectorAll<HTMLElement>("[data-hover-card-content]")].find(
			(part) => part.closest("[data-hover-card]") === root,
		);
		if (!content) continue;
		const openDelay = Number(root.dataset.openDelay ?? 200);
		const closeDelay = Number(root.dataset.closeDelay ?? 300);
		let open = false;
		let timer: ReturnType<typeof setTimeout> | undefined;

		function set(next: boolean) {
			clearTimeout(timer);
			if (next === open) return;
			open = next;
			const state = open ? "open" : "closed";
			root.dataset.state = state;
			content!.dataset.state = state;
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		}
		function later(next: boolean, wait: number) {
			clearTimeout(timer);
			timer = setTimeout(() => set(next), wait);
		}

		root.addEventListener("mouseenter", () => later(true, openDelay));
		root.addEventListener("mouseleave", () => later(false, closeDelay));
		root.addEventListener("focusin", () => later(true, openDelay));
		root.addEventListener("focusout", () => later(false, closeDelay));
		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && open && root.isConnected) set(false);
		});
	}
}

setUp();
const flag = "__butteruiHoverCard";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
