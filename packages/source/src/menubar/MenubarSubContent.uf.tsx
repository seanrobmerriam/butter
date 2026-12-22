import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { MenubarSubContentIdKey, MenubarSubOpenKey } from "./MenubarSub.uf.tsx";

export default function MenubarSubContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(MenubarSubOpenKey, closed);
	const id = inject(MenubarSubContentIdKey);
	return (
		<div
			id={id}
			role="menu"
			tabindex="-1"
			data-menu-sub-content
			data-slot="menubar-sub-content"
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
