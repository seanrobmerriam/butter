import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { CommandIdKey } from "./Command.uf.tsx";

export interface CommandListProps {
	/** The list's accessible name. */
	label?: string;
}

export default function CommandList({ label = "Suggestions" }: CommandListProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const base = inject(CommandIdKey, "");
	return (
		<div
			id={`${base}-list`}
			class="max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1"
			data-command-list
			data-slot="command-list"
			role="listbox"
			aria-label={label}
		>
			{slots.default?.()}
		</div>
	);
}
