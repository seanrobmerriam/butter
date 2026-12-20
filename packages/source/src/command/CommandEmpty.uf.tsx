import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { CommandStateKey, type CommandState } from "./Command.uf.tsx";

// Shows once no item matches the query.
export default function CommandEmpty() {
	const slots = defineSlots<{ default?(): Element }>();
	const empty = computed((): CommandState => ({ query: "", active: "", matches: 1 }));
	const state = inject(CommandStateKey, empty);
	return (
		<div
			class={["py-6 text-center text-sm text-muted-foreground", state.value.matches > 0 ? "hidden" : null]}
			data-command-empty
			data-slot="command-empty"
		>
			{slots.default?.() ?? "No results found."}
		</div>
	);
}
