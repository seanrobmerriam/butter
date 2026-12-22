// Browser behaviour for the Astro NumberInput, which renders on the server only. Its buttons step
// the field within `min` and `max`, as the other frameworks do, and are disabled at either limit.
// Each step fires the field's own `input` and `change` events, so forms and listeners see it like
// typing. The build inlines this after every NumberInput. It sets up each one once, and again after
// Astro's client-side navigations.
import { atLimit, stepValue } from "../../src/number-input/step";
import { stillParsing } from "../shared/parsing";

const optional = (text: string | undefined) => (text === undefined || text === "" ? undefined : Number(text));

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="number-input"]:not([data-number-input-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.numberInputReady = "";
		const field = root.querySelector<HTMLInputElement>('[data-slot="number-input-field"]');
		const decrement = root.querySelector<HTMLButtonElement>('[data-slot="number-input-decrement"]');
		const increment = root.querySelector<HTMLButtonElement>('[data-slot="number-input-increment"]');
		if (!field || field.disabled) continue;
		const min = optional(root.dataset.min);
		const max = optional(root.dataset.max);
		const step = Number(root.dataset.step ?? 1);
		const current = () => (field.value === "" ? undefined : field.valueAsNumber);

		function update() {
			if (decrement) decrement.disabled = atLimit(current(), min, -1);
			if (increment) increment.disabled = atLimit(current(), max, 1);
		}

		function stepBy(direction: 1 | -1) {
			field!.value = String(stepValue(current(), direction * step, min, max));
			field!.dispatchEvent(new Event("input", { bubbles: true }));
			field!.dispatchEvent(new Event("change", { bubbles: true }));
			update();
		}

		decrement?.addEventListener("click", () => stepBy(-1));
		increment?.addEventListener("click", () => stepBy(1));
		field.addEventListener("input", update);
		update();
	}
}

setUp();
const flag = "__butteruiNumberInput";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
