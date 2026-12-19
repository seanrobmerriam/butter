import { defineSlots, type Element } from "@uxfront/unframework";

export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

export interface InputGroupAddonProps {
	/** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
	align?: InputGroupAddonAlign;
}

export default function InputGroupAddon({ align = "inline-start" }: InputGroupAddonProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class={[
				"flex items-center gap-1 text-muted-foreground",
				align === "inline-start" || align === "inline-end" ? "px-3" : "px-3 py-2",
			]}
			data-slot="input-group-addon"
			data-align={align}
		>
			{slots.default?.()}
		</div>
	);
}
