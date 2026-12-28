import { defineSlots, type Element } from "@uxfront/unframework";

export interface SuggestionsProps {
	/** The group's accessible name. */
	label?: string;
	/** Keeps the suggestions on one line that scrolls sideways, instead of wrapping. */
	scroll?: boolean;
}

/** A row of Suggestions. */
export default function Suggestions({ label = "Suggestions", scroll = false }: SuggestionsProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			role="group"
			aria-label={label}
			class={["flex gap-2", scroll ? "w-full overflow-x-auto p-1 [scrollbar-width:none]" : "flex-wrap"]}
			data-slot="suggestions"
			data-scroll={scroll ? "" : undefined}
		>
			{slots.default?.()}
		</div>
	);
}
