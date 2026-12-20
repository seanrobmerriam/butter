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
			data-slot="dropdown-menu-sub-content"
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
