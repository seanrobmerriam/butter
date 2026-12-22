// Browser behaviour for the Astro Tooltip, which renders on the server only. Its parts can't share
// an id or the open state through context there, so this links the trigger to the text and shows
// it as the other frameworks do: after `delay` ms of hover, at once on focus, and Escape hides it.
// Each change dispatches an `openchange` event with `{ open }`. The build inlines this after every
// Tooltip. It sets up each one once, and again after Astro's client-side navigations.
// This script is inlined once per component on the page, so the id counter lives on window.
import { stillParsing } from "../shared/parsing";

function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="tooltip"]:not([data-tooltip-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.tooltipReady = "";
		const own = (selector: string) =>
			[...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest("[data-tooltip]") === root);
		const trigger = own("[data-tooltip-trigger]")[0];
		const content = own("[data-tooltip-content]")[0];
		if (!trigger || !content) continue;
		content.id ||= `butterui-tooltip-${nextCount()}`;
		if (trigger.tabIndex === 0) trigger.setAttribute("aria-describedby", content.id);
		const delay = Number(root.dataset.delay ?? 300);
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

		root.addEventListener("mouseenter", () => later(true, delay));
		root.addEventListener("mouseleave", () => later(false, 100));
		root.addEventListener("focusin", (event) => {
			const target = event.target;
			if (target instanceof HTMLElement && target.closest("[data-tooltip-trigger]")) {
				const ids = (target.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
				if (!ids.includes(content.id)) target.setAttribute("aria-describedby", [...ids, content.id].join(" "));
			}
			set(true);
		});
		root.addEventListener("focusout", () => later(false, 0));
		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && open && root.isConnected) set(false);
		});
	}
}

setUp();
const flag = "__butteruiTooltip";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
