/** The ids a Field gives its parts. */
export interface FieldControlIds {
	control: string;
	description: string;
	error: string;
}

/**
 * Links a field's control to its label, description and error: the control gets an id (unless it
 * has one) that the label's `for` names, `aria-describedby` lists the description and, while
 * invalid, the error, and `aria-invalid` follows `invalid`.
 */
export function wireFieldControl(field: HTMLElement, ids: FieldControlIds, invalid: boolean): void {
	// A control that isn't a form field, such as a Combobox's button, marks itself `data-field-control`;
	// it comes before any input inside it, like a Combobox's search box.
	const control = field.querySelector<HTMLElement>('[data-field-control], input:not([type="hidden"]), select, textarea');
	if (!control) return;
	if (!control.id) control.id = ids.control;

	const label = field.querySelector<HTMLLabelElement>('[data-slot="field-label"]');
	if (label) label.htmlFor = control.id;

	const describedBy: string[] = [];
	if (field.querySelector('[data-slot="field-description"]')) describedBy.push(ids.description);
	if (invalid && field.querySelector('[data-slot="field-error"]')) describedBy.push(ids.error);

	if (describedBy.length > 0) control.setAttribute("aria-describedby", describedBy.join(" "));
	else control.removeAttribute("aria-describedby");

	if (invalid) control.setAttribute("aria-invalid", "true");
	else control.removeAttribute("aria-invalid");
}
