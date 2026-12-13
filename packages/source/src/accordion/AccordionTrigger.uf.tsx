import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.uf.tsx";

export default function AccordionTrigger() {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const isOpen = inject(AccordionItemOpenKey, closed);
	const item = inject(AccordionItemInfoKey);

	return (
		<button
			type="button"
			id={item?.triggerId}
			aria-controls={item?.contentId}
			aria-expanded={isOpen.value ? "true" : "false"}
			data-accordion-trigger
			data-value={item?.value}
			data-state={isOpen.value ? "open" : "closed"}
			class="flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180"
		>
			{slots.default?.()}
			<HugeIcon icon={ArrowDown01Icon} size={16} class="shrink-0 transition-transform duration-200" />
		</button>
	);
}
