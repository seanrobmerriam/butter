import { defineSlots, type Element } from "@uxfront/unframework";

export default function AvatarFallback() {
	const slots = defineSlots<{ default?(): Element }>();
	// The text size comes from the Avatar's size.
	return (
		<span
			class="flex h-full w-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground"
			data-slot="avatar-fallback"
		>
			{slots.default?.()}
		</span>
	);
}
