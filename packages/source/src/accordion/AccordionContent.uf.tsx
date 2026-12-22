import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.uf.tsx";

export default function AccordionContent() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const isOpen = inject(AccordionItemOpenKey, closed);
	const item = inject(AccordionItemInfoKey);

	// The grid-rows transition animates the height without measuring it; `inert` keeps a closed
	// panel's content out of the tab order and the accessibility tree. The rows follow data-state,
	// so the Astro script only has to change that.
	return (
		<div
			id={item?.contentId}
			role="region"
			aria-labelledby={item?.triggerId}
			data-slot="accordion-content"
			data-state={isOpen.value ? "open" : "closed"}
			inert={!isOpen.value}
			class="grid grid-rows-[0fr] text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none data-[state=open]:grid-rows-[1fr]"
		>
			<div class="overflow-hidden">
				<div class="pb-4 pt-0">{slots.default?.()}</div>
			</div>
		</div>
	);
}
