import { defineSlots, type Element } from "@uxfront/unframework";

// The area that opens the menu on right-click; it cancels the browser's own menu.
export default function ContextMenuTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="presentation" data-context-menu-trigger onContextmenu={(event) => event.preventDefault()}>
			{slots.default?.()}
		</div>
	);
}
