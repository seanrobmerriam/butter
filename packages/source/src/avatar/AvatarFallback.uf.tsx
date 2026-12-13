import { defineSlots, type Element } from "@uxfront/unframework";

export default function AvatarFallback() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground text-sm font-medium">
			{slots.default?.()}
		</span>
	);
}
