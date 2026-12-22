// Browser behaviour for the Astro Command, which renders on the server only. Its parts can't share
// the query or the highlighted item through context there, so this runs the command as the other
// frameworks do: typing filters the items (by value and keywords), hides the separators while
// there's a query, shows CommandEmpty when nothing matches, Up and Down move the highlight, and
// Enter or a click picks the highlighted item, which dispatches an `itemselect` event with
// `{ value }`. The build inlines this after every Command. It sets up each one once, and again
// after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

// This script is inlined once per component on the page, so the id counter lives on window.
function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

const normalize = (text: string) => text.toLowerCase().replace(/[-_\s]+/g, " ").trim();

function keywords(item: HTMLElement): string[] {
	try {
		const parsed: unknown = JSON.parse(item.dataset.keywords ?? "[]");
		return Array.isArray(parsed) ? parsed.map(String) : [];
	} catch {
		return [];
	}
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="command"]:not([data-command-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.commandReady = "";
		const own = (selector: string) =>
			[...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest("[data-command]") === root);
		const input = own("[data-command-input]")[0] as HTMLInputElement | undefined;
		const list = own("[data-command-list]")[0];
		const items = own("[data-command-item]");
		const separators = own("[data-command-separator]");
		const empties = own("[data-command-empty]");
		const base = `butterui-command-${nextCount()}`;
		if (list) {
			list.id = `${base}-list`;
			input?.setAttribute("aria-controls", list.id);
		}
		items.forEach((item, index) => (item.id = `${base}-item-${index}`));
		let query = "";
		let active = "";

		const selectable = () => items.filter((item) => !item.classList.contains("hidden") && item.dataset.disabled !== "true");

		function render() {
			for (const item of items) {
				const selected = item.dataset.value === active;
				item.dataset.selected = String(selected);
				// A Combobox's items mark the chosen option instead, which its own script keeps.
				if (!item.hasAttribute("data-combobox-item")) item.setAttribute("aria-selected", String(selected));
			}
			const current = items.find((item) => item.dataset.value === active && !item.classList.contains("hidden"));
			if (current) input?.setAttribute("aria-activedescendant", current.id);
			else input?.removeAttribute("aria-activedescendant");
		}

		function filter() {
			const needle = normalize(query);
			for (const item of items) {
				const texts = [item.dataset.value ?? "", ...keywords(item)];
				item.classList.toggle("hidden", needle !== "" && !texts.some((text) => normalize(text).includes(needle)));
			}
			for (const separator of separators) separator.classList.toggle("hidden", needle !== "");
			const shown = selectable();
			for (const empty of empties) empty.classList.toggle("hidden", shown.length > 0);
			if (!shown.some((item) => item.dataset.value === active)) active = shown[0]?.dataset.value ?? "";
			render();
		}

		const itemOf = (target: EventTarget | null) => {
			const item = target instanceof Element ? target.closest<HTMLElement>("[data-command-item]") : null;
			return item && items.includes(item) ? item : null;
		};

		root.addEventListener("input", (event) => {
			if (event.target !== input) return;
			query = input.value;
			filter();
		});
		root.addEventListener("click", (event) => {
			const item = itemOf(event.target);
			const value = item?.dataset.value;
			if (value === undefined || item!.dataset.disabled === "true") return;
			active = value;
			render();
			root.dispatchEvent(new CustomEvent("itemselect", { bubbles: true, detail: { value } }));
		});
		const point = (event: Event) => {
			const value = itemOf(event.target)?.dataset.value;
			if (value === undefined || value === active) return;
			active = value;
			render();
		};
		root.addEventListener("mouseover", point);
		root.addEventListener("focusin", point);
		root.addEventListener("keydown", (event) => {
			if (event.key === "ArrowDown" || event.key === "ArrowUp") {
				event.preventDefault();
				const shown = selectable();
				if (shown.length === 0) return;
				const index = shown.findIndex((item) => item.dataset.value === active);
				const step = event.key === "ArrowDown" ? 1 : -1;
				const next = shown[index === -1 ? (step > 0 ? 0 : shown.length - 1) : (index + step + shown.length) % shown.length]!;
				next.scrollIntoView({ block: "nearest" });
				active = next.dataset.value ?? "";
				render();
			} else if (event.key === "Enter") {
				event.preventDefault();
				selectable().find((item) => item.dataset.value === active)?.click();
			}
		});
		if (input) query = input.value;
		filter();
	}
}

setUp();
const flag = "__butteruiCommand";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
