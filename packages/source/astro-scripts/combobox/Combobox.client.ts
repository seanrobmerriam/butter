// Browser behaviour for the Astro Combobox, which renders on the server only. Its Popover and
// Command run through their own scripts; this one keeps the choice: picking an item sets the
// hidden input, the trigger's label and the check, and closes the popover, and the clear button
// empties it. Each change dispatches a `valuechange` event with `{ value }`. The build inlines this
// after every Combobox. It sets up each one once, and again after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="combobox"]:not([data-combobox-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.comboboxReady = "";
		const own = (selector: string) =>
			[...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest("[data-combobox]") === root);
		const trigger = own("[data-combobox-trigger]")[0];
		const label = own("[data-combobox-value]").find((part) => part !== root);
		const clear = own("[data-combobox-clear-wrapper]")[0];
		const hidden = own("[data-combobox-input]")[0] as HTMLInputElement | undefined;
		const items = own("[data-combobox-item]");
		const placeholder = root.dataset.placeholder ?? "";
		let value = root.dataset.comboboxValue ?? "";

		function set(next: string, close: boolean) {
			if (next === value) return;
			value = next;
			const item = items.find((candidate) => candidate.dataset.value === value);
			root.dataset.comboboxValue = value;
			if (hidden) hidden.value = value;
			if (label) label.textContent = item ? (item.dataset.label ?? item.textContent?.trim() ?? value) : placeholder;
			trigger?.setAttribute("data-empty", String(!item));
			clear?.classList.toggle("hidden", !item);
			for (const candidate of items) candidate.setAttribute("aria-selected", String(candidate === item));
			if (close) {
				const content = root.querySelector("[data-popover-content]");
				content?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
			}
			root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value } }));
		}

		root.addEventListener("itemselect", (event) => {
			const detail = (event as CustomEvent<{ value: string }>).detail;
			set(detail.value, true);
		});
		root.addEventListener("click", (event) => {
			if (event.target instanceof Element && event.target.closest("[data-combobox-clear]")) {
				set("", false);
				trigger?.focus();
			}
		});
	}
}

setUp();
const flag = "__butteruiCombobox";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
