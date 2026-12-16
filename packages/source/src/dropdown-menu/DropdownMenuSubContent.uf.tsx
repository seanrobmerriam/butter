import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub.uf.tsx";

export default function DropdownMenuSubContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DropdownMenuSubOpenKey, closed);
	const id = inject(DropdownMenuSubContentIdKey);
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
