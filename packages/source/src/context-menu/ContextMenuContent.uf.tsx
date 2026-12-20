import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { ContextMenuOpenKey, ContextMenuPositionKey, type ContextMenuPosition } from "./ContextMenu.uf.tsx";

// Fixed at the point the menu was opened from.
export default function ContextMenuContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(ContextMenuOpenKey, closed);
	const origin = computed((): ContextMenuPosition => ({ x: 0, y: 0 }));
	const position = inject(ContextMenuPositionKey, origin);
	return (
		<div
			role="menu"
			tabindex="-1"
			class={[contentBase, "fixed data-[state=closed]:hidden"]}
			style={{ left: `${position.value.x}px`, top: `${position.value.y}px` }}
			data-menu-content
			data-slot="context-menu-content"
			data-state={open.value ? "open" : "closed"}
			onKeydown={(event) => {
				if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) event.preventDefault();
				if (!event.ctrlKey && !event.metaKey && !event.altKey) moveMenuFocus(event.currentTarget, event.key, event.target);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
