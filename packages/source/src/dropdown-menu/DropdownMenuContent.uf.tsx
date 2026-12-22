import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign, type FloatingSide } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.uf.tsx";

export interface DropdownMenuContentProps {
	align?: FloatingAlign;
	side?: FloatingSide;
	/** Pixels between the trigger and the menu. */
	sideOffset?: number;
}

export default function DropdownMenuContent({ align = "end", side = "bottom", sideOffset = 4 }: DropdownMenuContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DropdownMenuOpenKey, closed);
	const id = inject(DropdownMenuContentIdKey);
	return (
		<div
			id={id}
			role="menu"
			tabindex="-1"
			class={[contentBase, floatingClasses(side, align), "data-[state=closed]:hidden"]}
			style={{ margin: `${sideOffset}px` }}
			data-menu-content
			data-slot="dropdown-menu-content"
			data-side={side}
			data-align={align}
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
