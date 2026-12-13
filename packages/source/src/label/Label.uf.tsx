import { defineSlots, type Element } from "@uxfront/unframework";

export interface LabelProps {
	/** Shows a required marker after the text. */
	required?: boolean;
}

// `for` isn't declared: it falls through to the <label>.
export default function Label({ required = false }: LabelProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
			{slots.default?.()}
			{required ? <span class="text-destructive ml-1">*</span> : null}
		</label>
	);
}
