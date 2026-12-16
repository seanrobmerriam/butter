import { defineSlots, type Element } from "@uxfront/unframework";

export default function AlertDescription() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="mt-1 text-muted-foreground text-sm [&_p]:leading-relaxed">
			{slots.default?.()}
		</div>
	);
}
