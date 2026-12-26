// Browser behaviour for the Astro RadioGroup, which renders on the server only and can't hand its
// `name`, value and `disabled` to its items through context. Gives every radio inside the group's
// name, checks the one matching its value, and disables them with the group, as the other
// frameworks do. The build inlines this after every RadioGroup. It sets up each group once, and
// again after Astro's client-side navigations.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const group of document.querySelectorAll<HTMLElement>('[data-slot="radio-group"]:not([data-radio-group-ready])')) {
		if (stillParsing(group)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (group.closest("astro-island")) continue;
		group.dataset.radioGroupReady = "";
		const name = group.dataset.name ?? "";
		const value = group.dataset.value ?? "";
		const disabled = group.dataset.disabled === "true";
		for (const radio of group.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
			if (!radio.name) radio.name = name;
			if (radio.name !== name) continue;
			radio.checked = radio.value === value;
			if (disabled) {
				radio.disabled = true;
				radio.closest<HTMLElement>('[data-slot="radio-group-item"]')?.setAttribute("data-disabled", "");
			}
		}
		group.addEventListener("change", (event) => {
			const target = event.target;
			if (target instanceof HTMLInputElement && target.type === "radio" && target.name === name) group.dataset.value = target.value;
		});
	}
}

setUp();
const flag = "__butteruiRadioGroup";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
