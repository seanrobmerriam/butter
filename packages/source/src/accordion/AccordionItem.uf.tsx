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
import { AccordionDisabledKey, AccordionOpenKey } from "./Accordion.uf.tsx";

export interface AccordionItemProps {
	value: string;
	/** Stops this item from opening or closing. */
	disabled?: boolean;
}

export interface AccordionItemInfo {
	value: string;
	triggerId: string;
	contentId: string;
}

export const AccordionItemOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.accordion-item.open");
export const AccordionItemDisabledKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.accordion-item.disabled");
export const AccordionItemInfoKey: InjectionKey<AccordionItemInfo> = Symbol("butterui.accordion-item.info");

export default function AccordionItem({ value, disabled = false }: AccordionItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const none = computed((): string[] => []);
	const open = inject(AccordionOpenKey, none);
	const enabled = computed(() => false);
	const allDisabled = inject(AccordionDisabledKey, enabled);
	const id = useId();

	const isOpen = computed(() => open.value.includes(value));
	const isDisabled = computed(() => disabled || allDisabled.value);

	provide(AccordionItemOpenKey, isOpen);
	provide(AccordionItemDisabledKey, isDisabled);
	provide(AccordionItemInfoKey, { value, triggerId: `${id}-trigger`, contentId: `${id}-content` });

	return (
		<div
			class="border-b last:border-b-0"
			data-slot="accordion-item"
			data-value={value}
			data-state={isOpen.value ? "open" : "closed"}
			data-disabled={isDisabled.value ? "true" : undefined}
		>
			{slots.default?.()}
		</div>
	);
}
