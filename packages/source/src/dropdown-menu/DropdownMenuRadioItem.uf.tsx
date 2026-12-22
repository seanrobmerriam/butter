import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { indicatorItemBase, indicatorSlot } from "../lib/menu-styles";
import { DropdownMenuRadioValueKey } from "./DropdownMenuRadioGroup.uf.tsx";

export interface DropdownMenuRadioItemProps {
	value: string;
	disabled?: boolean;
}

export default function DropdownMenuRadioItem({ value, disabled = false }: DropdownMenuRadioItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed(() => "");
	const selected = inject(DropdownMenuRadioValueKey, none);
	const checked = computed(() => selected.value === value);
	return (
		<button
			type="button"
			role="menuitemradio"
			aria-checked={checked.value ? "true" : "false"}
			disabled={disabled}
			tabindex="-1"
			data-menu-item
			data-menu-radio-item
			data-slot="dropdown-menu-radio-item"
			data-value={value}
			data-checked={checked.value ? "true" : "false"}
			data-disabled={disabled ? "" : undefined}
			class={indicatorItemBase}
		>
			<span class={indicatorSlot}>
				<span class="size-2 rounded-full bg-current" />
			</span>
			{slots.default?.()}
		</button>
	);
}
