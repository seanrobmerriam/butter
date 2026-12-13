import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.uf.tsx";

export default function CollapsibleContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CollapsibleOpenKey, closed);
	const id = inject(CollapsibleContentIdKey);
	return (
		<div
			id={id}
			class={["overflow-hidden", open.value ? null : "hidden"]}
			data-collapsible-content
			data-state={open.value ? "open" : "closed"}
		>
			{slots.default?.()}
		</div>
	);
}
