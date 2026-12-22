import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { itemId, matchesQuery } from "./match";
import { CommandIdKey, CommandStateKey, type CommandState } from "./Command.uf.tsx";

export interface CommandItemProps {
	/** What the Command's `select` reports, and what the query matches. */
	value: string;
	/** More words the query matches. */
	keywords?: string[];
	disabled?: boolean;
}

export default function CommandItem({ value, keywords = [], disabled = false }: CommandItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
	const state = inject(CommandStateKey, empty);
	const base = inject(CommandIdKey, "");
	const shown = computed(() => matchesQuery(state.value.query, [value, ...keywords]));
	const selected = computed(() => state.value.active === value);
	return (
		<div
			id={itemId(base, value)}
			class={[
				"relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
				"hover:bg-accent hover:text-accent-foreground",
				"data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
				"data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
				shown.value ? null : "hidden",
			]}
			data-command-item
			data-slot="command-item"
			data-value={value}
			data-keywords={keywords.length > 0 ? JSON.stringify(keywords) : undefined}
			data-selected={selected.value ? "true" : "false"}
			data-disabled={disabled ? "true" : undefined}
			role="option"
			aria-selected={selected.value ? "true" : "false"}
			aria-disabled={disabled ? "true" : undefined}
		>
			{slots.default?.()}
		</div>
	);
}
