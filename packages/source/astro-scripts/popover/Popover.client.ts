// Browser behaviour for the Astro Popover, which renders on the server only. Its parts can't share
// an id or the open state through context there, so this links the trigger to the content and
// opens and closes it as the other frameworks do: the trigger toggles it, and a click outside,
// Escape or Tab leaving it closes it. Each change dispatches an `openchange` event with `{ open }`.
// The build inlines this after every Popover. It sets up each one once, and again after Astro's
// client-side navigations.
// This script is inlined once per component on the page, so the id counter lives on window.
import { stillParsing } from "../shared/parsing";

function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

const FOCUSABLE =
	"a[href],button:not([disabled]),input:not([disabled]):not([type='hidden']),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex='-1']),[contenteditable='true']";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="popover"]:not([data-popover-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.popoverReady = "";
		const own = (selector: string) =>
			[...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest("[data-popover]") === root);
		const trigger = own("[data-popover-trigger]")[0];
		const content = own("[data-popover-content]")[0];
		if (!trigger || !content) continue;
		const id = `butterui-popover-${nextCount()}`;
		trigger.id ||= `${id}-trigger`;
		content.id ||= `${id}-content`;
		trigger.setAttribute("aria-controls", content.id);
		if (!content.hasAttribute("aria-label")) content.setAttribute("aria-labelledby", trigger.id);
		let open = root.dataset.state === "open";

		function render() {
			const state = open ? "open" : "closed";
			for (const part of [root, trigger!, content!]) part.dataset.state = state;
			trigger!.setAttribute("aria-expanded", String(open));
		}

		function set(next: boolean, focus: "content" | "trigger" | null = null) {
			if (next === open) return;
			open = next;
			render();
			if (focus === "content") {
				const first = [...content!.querySelectorAll<HTMLElement>(FOCUSABLE)].find((el) => el.getClientRects().length > 0);
				(first ?? content!).focus();
			}
			if (focus === "trigger") trigger!.focus();
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		}

		root.addEventListener("click", (event) => {
			const target = event.target instanceof Element ? event.target.closest("[data-popover-trigger]") : null;
			if (target === trigger) set(!open, open ? null : "content");
		});
		root.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && open) set(false, "trigger");
		});
		root.addEventListener("focusout", (event) => {
			const next = event.relatedTarget;
			if (open && next instanceof Node && !root.contains(next)) set(false);
		});
		render();
		document.addEventListener("click", (event) => {
			if (open && event.target instanceof Node && root.isConnected && !root.contains(event.target)) set(false);
		});
	}
}

setUp();
const flag = "__butteruiPopover";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
