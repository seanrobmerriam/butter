import { defineSlots, type Element } from "@uxfront/unframework";

export interface LabelProps {
	/** Shows a required marker after the text. Mark the control itself `required` too. */
	required?: boolean;
}

// `for` isn't declared: it falls through to the <label>. The label dims when the control it
// labels is disabled: a control right after it (`for` pairs) or one inside it.
export default function Label({ required = false }: LabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<label
			class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 [&:has(+:disabled)]:cursor-not-allowed [&:has(+:disabled)]:opacity-70 [&:has(:disabled)]:cursor-not-allowed [&:has(:disabled)]:opacity-70"
			data-slot="label"
		>
			{slots.default?.()}
			{required ? (
				<span aria-hidden="true" class="text-destructive-foreground ml-1">
					*
				</span>
			) : null}
		</label>
	);
}
