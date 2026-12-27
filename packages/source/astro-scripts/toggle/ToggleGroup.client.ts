// Browser behaviour for the Astro ToggleGroup, which renders on the server only and can't hand its
// pressed values and `disabled` to its items through context. Presses the items named by the
// group's value, then handles clicks as the other frameworks do (`single` presses at most one item),
// and dispatches a `valuechange` event on the group with `{ value }`. The build inlines this after
// every ToggleGroup. It sets up each group once, and again after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const group of document.querySelectorAll<HTMLElement>('[data-slot="toggle-group"]:not([data-toggle-group-ready])')) {
		if (stillParsing(group)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (group.closest("astro-island")) continue;
		group.dataset.toggleGroupReady = "";
		const single = group.dataset.type !== "multiple";
		const items = [...group.querySelectorAll<HTMLButtonElement>('[data-slot="toggle-group-item"]')];
		let value: string[] = [];
		try {
			value = JSON.parse(group.dataset.value ?? "[]");
		} catch {}

		function render() {
			for (const item of items) {
				const pressed = value.includes(item.dataset.value ?? "");
				item.setAttribute("aria-pressed", String(pressed));
				item.dataset.state = pressed ? "on" : "off";
				if (group.dataset.disabled === "true") {
					item.disabled = true;
					item.dataset.disabled = "";
				}
			}
			group.dataset.value = JSON.stringify(value);
		}

		for (const item of items) {
			item.addEventListener("click", () => {
				const itemValue = item.dataset.value;
				if (itemValue === undefined || item.disabled) return;
				if (value.includes(itemValue)) value = value.filter((each) => each !== itemValue);
				else value = single ? [itemValue] : [...value, itemValue];
				render();
				group.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value: [...value] } }));
			});
		}
		render();
	}
}

setUp();
const flag = "__butteruiToggleGroup";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
