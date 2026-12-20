import { computed, defineModel, defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Tick02Icon } from "../icon/icons";
import { indicatorItemBase, indicatorSlot } from "../lib/menu-styles";

export interface DropdownMenuCheckboxItemProps {
	/** Checked at first, when `v-model:checked` isn't bound. */
	defaultChecked?: boolean;
	disabled?: boolean;
}

// Toggles `v-model:checked`; the menu stays open.
export default function DropdownMenuCheckboxItem({ defaultChecked = false, disabled = false }: DropdownMenuCheckboxItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const model = defineModel<boolean>("checked");
	const checked = computed(() => model.value ?? defaultChecked);
	return (
		<button
			type="button"
			role="menuitemcheckbox"
			aria-checked={checked.value ? "true" : "false"}
			disabled={disabled}
			tabindex="-1"
			data-menu-item
			data-menu-checkbox-item
			data-slot="dropdown-menu-checkbox-item"
			data-checked={checked.value ? "true" : "false"}
			data-disabled={disabled ? "" : undefined}
			class={indicatorItemBase}
			onClick={() => (model.value = !checked.value)}
		>
			<span class={indicatorSlot}>
				<HugeIcon icon={Tick02Icon} size="sm" />
			</span>
			{slots.default?.()}
		</button>
	);
}
