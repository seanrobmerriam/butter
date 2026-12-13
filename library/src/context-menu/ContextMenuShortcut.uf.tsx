import { defineSlots, type Element } from "@uxfront/unframework";

export default function ContextMenuShortcut() {
	const slots = defineSlots<{ default?(): Element }>();
	return <span class="ml-auto text-xs tracking-widest text-muted-foreground">{slots.default?.()}</span>;
}
