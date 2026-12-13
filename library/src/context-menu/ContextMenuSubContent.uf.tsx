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
			data-state={open.value ? "open" : "closed"}
			class={[subContentBase, open.value ? null : "hidden"]}
			onKeydown={(event) => {
				if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
				moveMenuFocus(event.currentTarget, event.key, event.target);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
