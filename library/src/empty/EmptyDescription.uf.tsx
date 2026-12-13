import { defineSlots, type Element } from "@uxfront/unframework";

export default function EmptyDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="text-sm text-muted-foreground max-w-xs text-balance">
			{slots.default?.()}
		</div>
	);
}
