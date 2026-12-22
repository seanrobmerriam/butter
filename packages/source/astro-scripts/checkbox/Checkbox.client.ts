// Browser behaviour for the Astro Checkbox, which renders on the server only. A native checkbox
// works without a script; only `indeterminate`, a DOM property with no HTML attribute, needs one.
// The build inlines this after every Checkbox. It runs again after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const input of document.querySelectorAll<HTMLInputElement>("input[data-indeterminate]:not([data-checkbox-ready])")) {
		if (stillParsing(input)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (input.closest("astro-island")) continue;
		input.dataset.checkboxReady = "";
		input.indeterminate = true;
	}
}

setUp();
const flag = "__butteruiCheckbox";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
