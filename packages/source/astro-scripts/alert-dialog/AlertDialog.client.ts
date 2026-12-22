// Browser behaviour for the Astro AlertDialog, which renders on the server only. Its parts can't
// share ids or the open state through context there, so this links them and runs the dialog as the
// other frameworks do: an AlertDialogTrigger opens it, an AlertDialogAction, AlertDialogCancel or
// Escape closes it (a click outside doesn't), Tab stays inside, focus moves to the cancel button on
// open and back on close, and the page doesn't scroll under it. Each change dispatches an
// `openchange` event with `{ open }`. The build inlines this after every AlertDialog. It sets up
// each one once, and again after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

// This script is inlined once per component on the page, so the id counter lives on window.
function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

const FOCUSABLE =
	"a[href],button:not([disabled]),input:not([disabled]):not([type='hidden']),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex='-1']),[contenteditable='true']";

function lockScroll(lock: boolean) {
	const html = document.documentElement;
	const locks = Math.max(0, Number(html.dataset.scrollLocks ?? "0") + (lock ? 1 : -1));
	html.dataset.scrollLocks = String(locks);
	html.style.overflow = locks > 0 ? "hidden" : "";
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="alert-dialog"]:not([data-alert-dialog-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.alertDialogReady = "";
		const own = (selector: string) =>
			[...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest("[data-alert-dialog]") === root);
		const content = own("[data-alert-dialog-content]")[0];
		if (!content) continue;
		const triggers = own("[data-alert-dialog-trigger]");
		const overlays = own("[data-alert-dialog-overlay]");
		const title = own("[data-alert-dialog-title]")[0];
		const description = own("[data-alert-dialog-description]")[0];
		const base = `butterui-alert-dialog-${nextCount()}`;
		content.id ||= `${base}-content`;
		if (title) content.setAttribute("aria-labelledby", (title.id ||= `${base}-title`));
		else content.removeAttribute("aria-labelledby");
		if (description) content.setAttribute("aria-describedby", (description.id ||= `${base}-description`));
		else content.removeAttribute("aria-describedby");
		for (const trigger of triggers) trigger.setAttribute("aria-controls", content.id);

		let open = false;
		let returnFocus: HTMLElement | null = null;
		const items = () =>
			[...content.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
				(el) => !el.hasAttribute("data-focus-guard") && el.getClientRects().length > 0,
			);
		const focusEdge = (edge: "first" | "last") => {
			const list = items();
			const target = edge === "first" ? list[0] : list[list.length - 1];
			(target ?? content!).focus();
		};

		function render() {
			const state = open ? "open" : "closed";
			for (const part of [root, content!, ...overlays, ...triggers]) part.dataset.state = state;
			for (const trigger of triggers) trigger.setAttribute("aria-expanded", String(open));
		}

		function set(next: boolean) {
			if (next === open) return;
			open = next;
			render();
			if (open) {
				returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
				lockScroll(true);
				const cancel = own("[data-alert-dialog-cancel]")[0];
				if (cancel && !cancel.hasAttribute("disabled")) cancel.focus();
				else focusEdge("first");
			} else {
				lockScroll(false);
				returnFocus?.focus();
				returnFocus = null;
			}
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		}

		root.addEventListener("click", (event) => {
			const target = event.target instanceof Element ? event.target : null;
			if (!target) return;
			const ownPart = (selector: string) => {
				const match = target.closest(selector);
				return match && match.closest("[data-alert-dialog]") === root ? match : null;
			};
			if (ownPart("[data-alert-dialog-trigger]")) set(true);
			else if (ownPart("[data-alert-dialog-action]") || ownPart("[data-alert-dialog-cancel]")) set(false);
		});
		root.addEventListener("keydown", (event) => {
			const target = event.target instanceof Element ? event.target : null;
			if (event.key === "Escape" && open && target?.closest('[aria-modal="true"]') === content) set(false);
		});
		const guards = [...content.children].filter((el) => el.hasAttribute("data-focus-guard"));
		guards[0]?.addEventListener("focus", () => focusEdge("last"));
		guards[1]?.addEventListener("focus", () => focusEdge("first"));

		if (root.dataset.state === "open") {
			open = false;
			set(true);
		} else render();
	}
}

setUp();
const flag = "__butteruiAlertDialog";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
	// A dialog left open by a client-side navigation shouldn't keep the new page from scrolling.
	document.addEventListener("astro:before-swap", () => {
		const html = document.documentElement;
		delete html.dataset.scrollLocks;
		html.style.overflow = "";
	});
}
