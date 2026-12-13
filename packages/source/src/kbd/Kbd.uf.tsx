import { defineSlots, type Element } from "@uxfront/unframework";

export default function Kbd() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<kbd class="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none">
			{slots.default?.()}
		</kbd>
	);
}
