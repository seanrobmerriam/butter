// Browser behaviour for the Astro Toggle, which renders on the server only. Clicking it flips
// aria-pressed and the state it's styled by, then dispatches a `pressedchange` event on it with
// `{ pressed }`. The build inlines this after every Toggle. It sets up each one once, and again
// after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-slot="toggle"]:not([data-toggle-ready])')) {
		if (stillParsing(button)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (button.closest("astro-island")) continue;
		button.dataset.toggleReady = "";
		button.addEventListener("click", () => {
			const pressed = button.getAttribute("aria-pressed") !== "true";
			button.setAttribute("aria-pressed", String(pressed));
			button.dataset.state = pressed ? "on" : "off";
			button.dispatchEvent(new CustomEvent("pressedchange", { bubbles: true, detail: { pressed } }));
		});
	}
}

setUp();
const flag = "__butteruiToggle";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
