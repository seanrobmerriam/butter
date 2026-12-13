import { defineSlots, type Element } from "@uxfront/unframework";

export default function CommandShortcut() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class="ml-auto text-xs tracking-widest text-muted-foreground" data-command-shortcut>
			{slots.default?.()}
		</span>
	);
}
