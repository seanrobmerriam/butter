import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { FieldIdsKey } from "./Field.uf.tsx";

export interface FieldLabelProps {
	/** Shows a required marker after the text. */
	required?: boolean;
}

// `for` names the field's control; a `for` the caller passes wins.
export default function FieldLabel({ required = false }: FieldLabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(FieldIdsKey);
	return (
		<label
			for={ids?.control}
			class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
			data-field-label
		>
			{slots.default?.()}
			{required ? <span class="text-destructive ml-1">*</span> : null}
		</label>
	);
}
