import { defineSlots, type Element } from "@uxfront/unframework";

export default function AlertTitle() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<h5 class="font-medium text-foreground leading-none tracking-tight">
			{slots.default?.()}
		</h5>
	);
}
