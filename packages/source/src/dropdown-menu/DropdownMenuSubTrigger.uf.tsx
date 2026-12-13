import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { itemBase, subTriggerOpen } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub.uf.tsx";

export interface DropdownMenuSubTriggerProps {
	disabled?: boolean;
	/** Indents the item to line up with checkbox and radio items. */
	inset?: boolean;
}

export default function DropdownMenuSubTrigger({ disabled = false, inset = false }: DropdownMenuSubTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(DropdownMenuSubOpenKey, closed);
	const contentId = inject(DropdownMenuSubContentIdKey);
	return (
		<button
			type="button"
			role="menuitem"
			disabled={disabled}
			tabindex="-1"
			aria-haspopup="menu"
			aria-expanded={open.value ? "true" : "false"}
			aria-controls={contentId}
			data-menu-item
			data-menu-sub-trigger
			data-state={open.value ? "open" : "closed"}
			data-disabled={disabled ? "" : undefined}
			class={[itemBase, subTriggerOpen, inset ? "pl-8" : null]}
		>
			{slots.default?.()}
			<svg class="ml-auto size-4" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<polyline points="9 18 15 12 9 6" />
			</svg>
		</button>
	);
}
