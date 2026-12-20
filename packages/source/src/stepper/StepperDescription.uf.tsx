import { defineSlots, type Element } from "@uxfront/unframework";

export default function StepperDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	return <div class="text-xs text-muted-foreground" data-slot="stepper-description">{slots.default?.()}</div>;
}
