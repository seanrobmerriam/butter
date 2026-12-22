import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { ownTriggers, triggerForKey } from "./items";
import { AccordionItemDisabledKey, AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem.uf.tsx";

export interface AccordionTriggerProps {
	/** The heading level the trigger sits in, for screen readers' heading lists (default 3). */
	level?: 1 | 2 | 3 | 4 | 5 | 6;
}

// The trigger button inside a heading, as the WAI-ARIA accordion pattern has it.
export default function AccordionTrigger({ level = 3 }: AccordionTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const closed = computed(() => false);
	const isOpen = inject(AccordionItemOpenKey, closed);
	const isDisabled = inject(AccordionItemDisabledKey, closed);
	const item = inject(AccordionItemInfoKey);

	return (
		<div role="heading" aria-level={level} class="flex" data-slot="accordion-heading">
			<button
				type="button"
				id={item?.triggerId}
				aria-controls={item?.contentId}
				aria-expanded={isOpen.value ? "true" : "false"}
				disabled={isDisabled.value}
				data-slot="accordion-trigger"
				data-value={item?.value}
				data-state={isOpen.value ? "open" : "closed"}
				onKeydown={(event) => {
					if (["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) event.preventDefault();
					if (event.currentTarget instanceof HTMLElement) {
						const root = event.currentTarget.closest('[data-slot="accordion"]');
						triggerForKey(event.key, ownTriggers(root), event.currentTarget)?.focus();
					}
				}}
				class="group/accordion-trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md py-4 text-start text-sm font-medium outline-none transition-[color,box-shadow] hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
			>
				<span class="flex-1">{slots.default?.()}</span>
				<HugeIcon
					icon={ArrowDown01Icon}
					size={16}
					class="mt-0.5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none group-data-[state=open]/accordion-trigger:rotate-180"
				/>
			</button>
		</div>
	);
}
