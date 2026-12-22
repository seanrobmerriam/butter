// Browser behaviour for the Astro Switch, which renders on the server only. Clicking it flips
// aria-checked, the state the track and thumb are styled by, and the value its hidden input
// submits, then dispatches a `checkedchange` event on the switch with `{ checked }`. The build
// inlines this after every Switch. It sets up each one once, and again after Astro's client-side
// navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-slot="switch"]:not([data-switch-ready])')) {
		if (stillParsing(button)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (button.closest("astro-island")) continue;
		button.dataset.switchReady = "";
		button.addEventListener("click", () => {
			const checked = button.getAttribute("aria-checked") !== "true";
			const state = checked ? "checked" : "unchecked";
			button.setAttribute("aria-checked", String(checked));
			button.dataset.state = state;
			const thumb = button.querySelector<HTMLElement>('[data-slot="switch-thumb"]');
			if (thumb) thumb.dataset.state = state;
			const input = button.querySelector<HTMLInputElement>('[data-slot="switch-input"]');
			if (input) input.value = checked ? "on" : "off";
			button.dispatchEvent(new CustomEvent("checkedchange", { bubbles: true, detail: { checked } }));
		});
	}
}

setUp();
const flag = "__butteruiSwitch";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
