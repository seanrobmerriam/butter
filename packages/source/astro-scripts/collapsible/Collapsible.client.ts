// Browser behaviour for the Astro Collapsible, which renders on the server only. Its parts can't
// share an id or the open state through context there, so this links the trigger to the content,
// applies `defaultOpen` and `disabled`, and toggles on click, as the other frameworks do. Each
// change dispatches an `openchange` event with `{ open }`. The build inlines this after every
// Collapsible. It sets up each one once, and again after Astro's client-side navigations.
// This script is inlined once per component on the page, so the id counter lives on window.
import { stillParsing } from "../shared/parsing";

function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="collapsible"]:not([data-collapsible-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.collapsibleReady = "";
		const own = <T extends HTMLElement>(slot: string) =>
			[...root.querySelectorAll<T>(`[data-slot="${slot}"]`)].filter((part) => part.closest('[data-slot="collapsible"]') === root);
		const triggers = own<HTMLButtonElement>("collapsible-trigger");
		const contents = own<HTMLElement>("collapsible-content");
		const disabled = root.dataset.disabled === "true";
		let open = root.dataset.state === "open";
		const id = `butterui-collapsible-${nextCount()}`;
		contents.forEach((content, index) => (content.id ||= index === 0 ? id : `${id}-${index}`));

		function render() {
			const state = open ? "open" : "closed";
			root.dataset.state = state;
			for (const trigger of triggers) {
				trigger.dataset.state = state;
				trigger.setAttribute("aria-expanded", String(open));
				trigger.setAttribute("aria-controls", contents.map((content) => content.id).join(" "));
				trigger.disabled = disabled;
			}
			for (const content of contents) {
				content.dataset.state = state;
				content.inert = !open;
			}
		}

		root.addEventListener("click", (event) => {
			const trigger = event.target instanceof Element ? event.target.closest('[data-slot="collapsible-trigger"]') : null;
			if (disabled || !trigger || !triggers.includes(trigger as HTMLButtonElement)) return;
			open = !open;
			render();
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		});
		render();
	}
}

setUp();
const flag = "__butteruiCollapsible";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
