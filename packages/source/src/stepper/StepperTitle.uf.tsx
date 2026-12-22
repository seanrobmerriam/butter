import { defineSlots, type Element } from "@uxfront/unframework";

export default function StepperTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="text-sm font-medium text-muted-foreground in-[[data-slot=stepper-item][data-state=completed]]:text-foreground in-[[data-slot=stepper-item][data-state=active]]:text-foreground"
			data-slot="stepper-title"
		>
			{slots.default?.()}
		</div>
	);
}
