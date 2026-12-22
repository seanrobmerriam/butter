import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.uf.tsx";

// Grows and shrinks with a grid-rows transition, which needs no measuring; `inert` keeps the
// closed content out of the tab order and the accessibility tree. The rows follow data-state, so
// the Astro script only has to change that.
export default function CollapsibleContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const open = inject(CollapsibleOpenKey, closed);
	const id = inject(CollapsibleContentIdKey);
	return (
		<div
			id={id}
			class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none data-[state=open]:grid-rows-[1fr]"
			data-slot="collapsible-content"
			data-state={open.value ? "open" : "closed"}
			inert={!open.value}
		>
			<div class="min-h-0 overflow-hidden">{slots.default?.()}</div>
		</div>
	);
}
