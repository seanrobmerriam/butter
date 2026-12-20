import { computed, inject } from "@uxfront/unframework";
import { CommandStateKey, type CommandState } from "./Command.uf.tsx";

// Hidden while there's a query, when the groups it separates may be filtered away.
export default function CommandSeparator() {
	const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
	const state = inject(CommandStateKey, empty);
	return (
		<div
			class={["-mx-1 my-1 h-px bg-border", state.value.query.trim() ? "hidden" : null]}
			role="separator"
			data-command-separator
			data-slot="command-separator"
		/>
	);
}
