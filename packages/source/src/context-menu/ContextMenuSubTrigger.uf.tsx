import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowRight01Icon } from "../icon/icons";
import { itemBase, subTriggerChevron, subTriggerOpen } from "../lib/menu-styles";
import { ContextMenuSubContentIdKey, ContextMenuSubOpenKey } from "./ContextMenuSub.uf.tsx";

export interface ContextMenuSubTriggerProps {
	disabled?: boolean;
	/** Indents the item to line up with checkbox and radio items. */
	inset?: boolean;
}

export default function ContextMenuSubTrigger({ disabled = false, inset = false }: ContextMenuSubTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(ContextMenuSubOpenKey, closed);
	const contentId = inject(ContextMenuSubContentIdKey);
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
			data-slot="context-menu-sub-trigger"
			data-state={open.value ? "open" : "closed"}
			data-disabled={disabled ? "" : undefined}
			class={[itemBase, subTriggerOpen, inset ? "ps-8" : null]}
		>
			{slots.default?.()}
			<HugeIcon icon={ArrowRight01Icon} size="sm" class={subTriggerChevron} />
		</button>
	);
}
