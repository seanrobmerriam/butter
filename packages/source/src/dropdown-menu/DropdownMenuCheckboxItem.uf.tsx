import { defineModel, defineSlots, type Element } from "@uxfront/unframework";
import { indicatorItemBase } from "../lib/menu-styles";

export interface DropdownMenuCheckboxItemProps {
	disabled?: boolean;
}

// Toggles `v-model:checked`; the menu stays open.
export default function DropdownMenuCheckboxItem({ disabled = false }: DropdownMenuCheckboxItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const checked = defineModel<boolean>("checked", { default: false });
	return (
		<button
			type="button"
			role="menuitemcheckbox"
			aria-checked={checked.value ? "true" : "false"}
			disabled={disabled}
			tabindex="-1"
			data-menu-item
			data-menu-checkbox-item
			data-checked={checked.value ? "true" : "false"}
			data-disabled={disabled ? "" : undefined}
			class={indicatorItemBase}
			onClick={() => (checked.value = !checked.value)}
		>
			<span class="absolute left-2 flex size-3.5 items-center justify-center">
				{checked.value ? (
					<svg class="size-4" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<polyline points="20 6 9 17 4 12" />
					</svg>
				) : null}
			</span>
			{slots.default?.()}
		</button>
	);
}
