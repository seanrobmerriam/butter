import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { floatingClasses, type FloatingAlign } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.uf.tsx";

export interface DropdownMenuContentProps {
	align?: FloatingAlign;
	side?: "bottom" | "left" | "right";
}

export default function DropdownMenuContent({ align = "end", side = "bottom" }: DropdownMenuContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DropdownMenuOpenKey, closed);
	const id = inject(DropdownMenuContentIdKey);
	return (
		<div
			id={id}
			role="menu"
			tabindex="-1"
			class={[contentBase, floatingClasses(side, align), "m-1", open.value ? null : "hidden"]}
			data-menu-content
			data-side={side}
			data-align={align}
			data-state={open.value ? "open" : "closed"}
			onKeydown={(event) => {
				if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") event.preventDefault();
				moveMenuFocus(event.currentTarget, event.key, event.target);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
