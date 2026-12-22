// Browser behaviour for the Astro ImageCompare, which renders on the server only: dragging anywhere
// or the keys on the focused handle move the divider, as in the other frameworks. Each move
// dispatches a `positionchange` event with `{ position }`, 0–100. The build inlines this after
// every ImageCompare. It sets up each one once, and again after Astro's client-side navigations.
import { comparePosition, compareStep } from "../../src/image-compare/compare";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="image-compare"]:not([data-image-compare-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.imageCompareReady = "";
		const handle = root.querySelector<HTMLElement>("[data-image-compare-handle]");
		let position = Number(handle?.getAttribute("aria-valuenow") ?? "50");
		let dragging = false;

		function set(next: number) {
			if (next === position) return;
			position = next;
			root.style.setProperty("--position", `${position}%`);
			handle?.setAttribute("aria-valuenow", String(Math.round(position)));
			handle?.setAttribute("aria-valuetext", `${Math.round(position)}%`);
			root.dispatchEvent(new CustomEvent("positionchange", { bubbles: true, detail: { position } }));
		}

		root.addEventListener("pointerdown", (event) => {
			dragging = true;
			root.setPointerCapture(event.pointerId);
			set(comparePosition(root, event.clientX));
		});
		root.addEventListener("pointermove", (event) => {
			if (dragging) set(comparePosition(root, event.clientX));
		});
		// Focus moves to the handle once the pointer lets go, so the arrows can fine-tune.
		root.addEventListener("pointerup", () => {
			dragging = false;
			handle?.focus({ preventScroll: true });
		});
		root.addEventListener("pointercancel", () => (dragging = false));
		handle?.addEventListener("keydown", (event) => {
			const next = compareStep(event.key, position, event.shiftKey);
			if (next === null) return;
			event.preventDefault();
			set(next);
		});
	}
}

setUp();
const flag = "__butteruiImageCompare";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
