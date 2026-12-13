import { defineSlots, inject, type Element } from "@uxfront/unframework";
import { CommandIdKey } from "./Command.uf.tsx";

export default function CommandList() {
	const slots = defineSlots<{ default?(): Element }>();
	const base = inject(CommandIdKey, "");
	return (
		<div
			id={`${base}-list`}
			class="max-h-[300px] overflow-y-auto overflow-x-hidden"
			data-command-list
			role="listbox"
			aria-label="Suggestions"
		>
			{slots.default?.()}
		</div>
	);
}
