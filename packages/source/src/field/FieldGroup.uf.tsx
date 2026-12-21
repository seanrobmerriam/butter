import { defineSlots, type Element } from "@uxfront/unframework";

export default function FieldGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="grid gap-6" data-slot="field-group">
			{slots.default?.()}
		</div>
	);
}
