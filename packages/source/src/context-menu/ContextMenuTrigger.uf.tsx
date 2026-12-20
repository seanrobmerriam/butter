import { defineSlots, type Element } from "@uxfront/unframework";

export interface ContextMenuTriggerProps {
	/**
	 * Lets the area itself take focus, so keyboard users can open the menu with the context-menu key
	 * or Shift+F10. Leave it off when the area holds controls that take focus themselves.
	 */
	focusable?: boolean;
}

// The area that opens the menu on right-click; it cancels the browser's own menu.
export default function ContextMenuTrigger({ focusable = false }: ContextMenuTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			role="presentation"
			class="rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
			tabindex={focusable ? 0 : undefined}
			data-context-menu-trigger
			data-slot="context-menu-trigger"
			onContextmenu={(event) => event.preventDefault()}
		>
			{slots.default?.()}
		</div>
	);
}
