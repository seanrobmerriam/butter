import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Tick02Icon } from "../icon/icons";
import { CommandIdKey, CommandStateKey, type CommandState } from "../command/Command.uf.tsx";
import { itemId, matchesQuery } from "../command/match";

export interface ComboboxItemProps {
	value: string;
	label?: string;
	description?: string;
	meta?: string;
	disabled?: boolean;
	/** Marks the chosen option with a check. */
	checked?: boolean;
}

// A Command item laid out for a combobox option; the query matches its value and label. The check
// shows on the chosen option (`aria-selected`).
export default function ComboboxItem({ value, label, description, meta, disabled = false, checked = false }: ComboboxItemProps) {
	const slots = defineSlots<{ default?(): Element; leftIcon?(): Element; rightIcon?(): Element }>();
	const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
	const state = inject(CommandStateKey, empty);
	const base = inject(CommandIdKey, "");
	const shown = computed(() => matchesQuery(state.value.query, [value, label]));
	const selected = computed(() => state.value.active === value);
	return (
		<div
			id={itemId(base, value)}
			class={[
				"group/combobox-item relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
				"hover:bg-accent hover:text-accent-foreground",
				"data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
				"data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
				shown.value ? null : "hidden",
			]}
			data-command-item
			data-combobox-item
			data-slot="combobox-item"
			data-value={value}
			data-label={label}
			data-keywords={label === undefined ? undefined : JSON.stringify([label])}
			data-selected={selected.value ? "true" : "false"}
			data-disabled={disabled ? "true" : undefined}
			role="option"
			aria-selected={checked ? "true" : "false"}
			aria-disabled={disabled ? "true" : undefined}
		>
			{slots.leftIcon?.()}
			<div class="flex min-w-0 flex-1 flex-col">
				{label === undefined ? <span class="truncate">{slots.default?.()}</span> : <span class="truncate">{label}</span>}
				{description ? <span class="truncate text-sm text-muted-foreground">{description}</span> : null}
			</div>
			{meta ? <span class="text-xs text-muted-foreground">{meta}</span> : null}
			{slots.rightIcon?.()}
			<HugeIcon icon={Tick02Icon} size="sm" class="shrink-0 text-current opacity-0 group-aria-selected/combobox-item:opacity-100" />
		</div>
	);
}
