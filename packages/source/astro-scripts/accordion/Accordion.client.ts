// Browser behaviour for the Astro Accordion, which renders on the server only. Its parts can't
// share ids, values or state through context there, so this links each trigger to its panel,
// opens the items in `defaultValue`, applies `disabled`, and toggles items on click, as the other
// frameworks do (`single` keeps one open). Up, Down, Home and End move between triggers. Each
// change dispatches a `valuechange` event with `{ value }`. The build inlines this after every
// Accordion. It sets up each one once, and again after Astro's client-side navigations.
import { ownTriggers, toggleItem, triggerForKey } from "../../src/accordion/items";
import { stillParsing } from "../shared/parsing";

// This script is inlined once per component on the page, so the id counter lives on window.
function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="accordion"]:not([data-accordion-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.accordionReady = "";
		const type = root.dataset.type === "multiple" ? "multiple" : "single";
		const allDisabled = root.dataset.disabled === "true";
		let open: string[] = [];
		try {
			open = JSON.parse(root.dataset.value ?? "[]");
		} catch {
			open = [];
		}
		const items = [...root.querySelectorAll<HTMLElement>('[data-slot="accordion-item"]')].filter(
			(item) => item.closest('[data-slot="accordion"]') === root,
		);
		const parts = items.map((item) => {
			const own = (slot: string) =>
				[...item.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`)].find((part) => part.closest('[data-slot="accordion-item"]') === item);
			const trigger = own("accordion-trigger") as HTMLButtonElement | undefined;
			const content = own("accordion-content");
			const value = item.dataset.value ?? "";
			const base = `butterui-accordion-${nextCount()}`;
			if (trigger) {
				trigger.id ||= `${base}-trigger`;
				trigger.dataset.value = value;
				if (allDisabled || item.dataset.disabled === "true") trigger.disabled = true;
				if (trigger.disabled) item.dataset.disabled = "true";
			}
			if (content) {
				content.id ||= `${base}-content`;
				if (trigger) {
					trigger.setAttribute("aria-controls", content.id);
					content.setAttribute("aria-labelledby", trigger.id);
				}
			}
			return { item, trigger, content, value };
		});

		function render() {
			root.dataset.value = JSON.stringify(open);
			for (const { item, trigger, content, value } of parts) {
				const state = open.includes(value) ? "open" : "closed";
				item.dataset.state = state;
				if (trigger) {
					trigger.dataset.state = state;
					trigger.setAttribute("aria-expanded", String(state === "open"));
				}
				if (content) {
					content.dataset.state = state;
					content.inert = state === "closed";
				}
			}
		}

		root.addEventListener("click", (event) => {
			const trigger = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-slot="accordion-trigger"]') : null;
			if (!trigger || trigger.disabled || trigger.closest('[data-slot="accordion"]') !== root) return;
			open = toggleItem(open, trigger.dataset.value ?? "", type);
			render();
			root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value: [...open] } }));
		});
		root.addEventListener("keydown", (event) => {
			const trigger = event.target instanceof HTMLElement ? event.target.closest('[data-slot="accordion-trigger"]') : null;
			if (!trigger || trigger.closest('[data-slot="accordion"]') !== root) return;
			const next = triggerForKey(event.key, ownTriggers(root), trigger);
			if (!next) return;
			event.preventDefault();
			next.focus();
		});
		render();
	}
}

setUp();
const flag = "__butteruiAccordion";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
