import {
	computed,
	defineModel,
	defineSlots,
	provide,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownTarget } from "../lib/dom";

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
	/** `single` keeps at most one item open; `multiple` lets any number be open. */
	type?: AccordionType;
	/** The items open at first, when `v-model:value` isn't bound. */
	defaultValue?: string[];
}

/** The values of the open items. */
export const AccordionOpenKey: InjectionKey<ComputedRef<string[]>> = Symbol("astroaccess.accordion.open");

export default function Accordion({ type = "single", defaultValue = [] }: AccordionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	/** The values of the open items. */
	const value = defineModel<string[]>("value");

	const open = computed(() => value.value ?? defaultValue);

	provide(AccordionOpenKey, open);

	// The accordion owns its state: a trigger only carries its item's value, and the click
	// reaches the accordion it belongs to (never an enclosing one).
	function onClick(event: MouseEvent) {
		const trigger = ownTarget(event.target, event.currentTarget, "[data-accordion-trigger]", "[data-accordion]");
		const item = trigger?.dataset["value"];
		if (item === undefined) return;
		const current = open.value;
		if (current.includes(item)) value.value = current.filter((v) => v !== item);
		else value.value = type === "single" ? [item] : [...current, item];
	}

	return (
		<div role="presentation" class="w-full" data-accordion data-type={type} onClick={(event) => onClick(event)}>
			{slots.default?.()}
		</div>
	);
}
