import { defineSlots, type Element } from "@uxfront/unframework";

export default function StepperTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="text-sm font-medium [[data-state=completed]_&]:text-primary [[data-state=active]_&]:text-foreground [[data-state=upcoming]_&]:text-muted-foreground">
			{slots.default?.()}
		</div>
	);
}
