import { computed, defineOptions, inject } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Search01Icon } from "../icon/icons";
import { itemId } from "./match";
import { CommandIdKey, CommandStateKey, type CommandState } from "./Command.uf.tsx";

export interface CommandInputProps {
	placeholder?: string;
	/** The input's accessible name (default: the placeholder). */
	label?: string;
}

export default function CommandInput({ placeholder = "Search...", label, ...rest }: CommandInputProps) {
	// Attributes belong on the input, not its wrapper.
	defineOptions({ inheritAttrs: false });
	const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
	const state = inject(CommandStateKey, empty);
	const base = inject(CommandIdKey, "");
	return (
		<div class="flex items-center gap-2 border-b px-3" data-slot="command-input-wrapper">
			<HugeIcon icon={Search01Icon} class="size-4 shrink-0 text-muted-foreground" />
			<input
				type="text"
				data-command-input
				data-slot="command-input"
				role="combobox"
				aria-label={label ?? placeholder}
				aria-expanded="true"
				aria-autocomplete="list"
				aria-haspopup="listbox"
				aria-controls={`${base}-list`}
				aria-activedescendant={state.value.active ? itemId(base, state.value.active) : undefined}
				autocomplete="off"
				autocorrect="off"
				spellcheck="false"
				class="flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
				placeholder={placeholder}
				{...rest}
			/>
		</div>
	);
}
