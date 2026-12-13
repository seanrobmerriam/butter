import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.uf.tsx";

// A wrapper rather than a <button>, so `<DropdownMenuTrigger><Button /></DropdownMenuTrigger>` stays valid HTML.
export default function DropdownMenuTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DropdownMenuOpenKey, closed);
	const contentId = inject(DropdownMenuContentIdKey);
	return (
		<span
			role="button"
			tabindex="0"
			class="inline-flex cursor-pointer"
			data-menu-trigger
			data-state={open.value ? "open" : "closed"}
			aria-haspopup="menu"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={contentId}
			onKeydown={(event) => {
				if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") event.preventDefault();
				if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") clickTarget(event.currentTarget);
			}}
		>
			{slots.default?.()}
		</span>
	);
}
