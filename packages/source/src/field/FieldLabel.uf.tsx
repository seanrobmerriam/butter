import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { FieldIdsKey } from "./Field.uf.tsx";

export interface FieldLabelProps {
	/** Shows a required marker after the text. It is hidden from screen readers: mark the control itself `required`. */
	required?: boolean;
}

// `for` names the field's control; a `for` the caller passes wins.
export default function FieldLabel({ required = false }: FieldLabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const ids = inject(FieldIdsKey);
	return (
		<label
			for={ids?.control}
			class="text-sm font-medium leading-none in-data-[invalid=true]:text-destructive-foreground in-[[data-slot=field]:has(:disabled)]:cursor-not-allowed in-[[data-slot=field]:has(:disabled)]:opacity-70"
			data-slot="field-label"
		>
			{slots.default?.()}
			{required ? (
				<span class="ml-1 text-destructive-foreground" aria-hidden="true">
					*
				</span>
			) : null}
		</label>
	);
}
