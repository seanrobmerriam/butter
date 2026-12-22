// Browser behaviour for the Astro Field, which renders on the server only and can't share ids with
// its parts through context. Gives the description and error ids, then links the control to the
// label, description and error, and sets aria-invalid from the Field's `invalid`, as the other
// frameworks do. The build inlines this after every Field. It sets up each Field once, and again
// after Astro's client-side navigations.
import { wireFieldControl } from "../../src/field/field-control";
import { stillParsing } from "../shared/parsing";

// This script is inlined once per component on the page, so the id counter lives on window.
function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

function setUp() {
	for (const field of document.querySelectorAll<HTMLElement>('[data-slot="field"]:not([data-field-ready])')) {
		if (stillParsing(field)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (field.closest("astro-island")) continue;
		field.dataset.fieldReady = "";
		const base = `butterui-field-${nextCount()}`;
		const description = field.querySelector<HTMLElement>('[data-slot="field-description"]');
		const error = field.querySelector<HTMLElement>('[data-slot="field-error"]');
		if (description && !description.id) description.id = `${base}-description`;
		if (error && !error.id) error.id = `${base}-error`;
		wireFieldControl(
			field,
			{ control: `${base}-control`, description: description?.id ?? "", error: error?.id ?? "" },
			field.dataset.invalid === "true",
		);
	}
}

setUp();
const flag = "__butteruiField";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
