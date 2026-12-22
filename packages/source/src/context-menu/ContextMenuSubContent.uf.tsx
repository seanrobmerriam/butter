import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { ContextMenuSubContentIdKey, ContextMenuSubOpenKey } from "./ContextMenuSub.uf.tsx";

export default function ContextMenuSubContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(ContextMenuSubOpenKey, closed);
	const id = inject(ContextMenuSubContentIdKey);
	return (
		<div
			id={id}
			role="menu"
			tabindex="-1"
			data-menu-sub-content
			data-slot="context-menu-sub-content"
			data-state={open.value ? "open" : "closed"}
			class={[subContentBase, "data-[state=closed]:hidden"]}
			onKeydown={(event) => {
				if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) event.preventDefault();
				if (!event.ctrlKey && !event.metaKey && !event.altKey) moveMenuFocus(event.currentTarget, event.key, event.target);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
