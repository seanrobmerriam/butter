import {
	computed,
	defineSlots,
	inject,
	provide,
	useId,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { AccordionOpenKey } from "./Accordion.uf.tsx";

export interface AccordionItemProps {
	value: string;
}

export interface AccordionItemInfo {
	value: string;
	triggerId: string;
	contentId: string;
}

export const AccordionItemOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.accordion-item.open");
export const AccordionItemInfoKey: InjectionKey<AccordionItemInfo> = Symbol("astroaccess.accordion-item.info");

export default function AccordionItem({ value }: AccordionItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string[] => []);
	const open = inject(AccordionOpenKey, none);
	const id = useId();

	const isOpen = computed(() => open.value.includes(value));

	provide(AccordionItemOpenKey, isOpen);
	provide(AccordionItemInfoKey, { value, triggerId: `${id}-trigger`, contentId: `${id}-content` });

	return (
		<div class="border-b" data-accordion-item data-value={value} data-state={isOpen.value ? "open" : "closed"}>
			{slots.default?.()}
		</div>
	);
}
