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
import { toggleItem } from "./items";

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
	/** `single` keeps at most one item open; `multiple` lets any number be open. */
	type?: AccordionType;
	/** The items open at first, when `v-model:value` isn't bound. */
	defaultValue?: string[];
	/** Disables every item. */
	disabled?: boolean;
}

/** The values of the open items. */
export const AccordionOpenKey: InjectionKey<ComputedRef<string[]>> = Symbol("butterui.accordion.open");
/** Whether the whole accordion is disabled. */
export const AccordionDisabledKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.accordion.disabled");

/**
 * Sections that expand and collapse. A trigger toggles its item; in `single` mode opening one
 * closes the others. Up and Down move between triggers, Home and End to the first and last.
 */
export default function Accordion({ type = "single", defaultValue = [], disabled = false }: AccordionProps) {
	const slots = defineSlots<{ default?(): Element }>();
	/** The values of the open items. */
	const value = defineModel<string[]>("value");

	const open = computed(() => value.value ?? defaultValue);
	const allDisabled = computed(() => disabled);

	provide(AccordionOpenKey, open);
	provide(AccordionDisabledKey, allDisabled);

	// The accordion owns its state: a trigger only carries its item's value, and the click
	// reaches the accordion it belongs to (never an enclosing one).
	function onClick(event: MouseEvent) {
		const trigger = ownTarget(event.target, event.currentTarget, '[data-slot="accordion-trigger"]', '[data-slot="accordion"]');
		const item = trigger?.dataset["value"];
		if (item === undefined || (trigger as HTMLButtonElement).disabled) return;
		value.value = toggleItem(open.value, item, type);
	}

	return (
		<div
			role="presentation"
			class="w-full"
			data-slot="accordion"
			data-type={type}
			data-value={JSON.stringify(open.value)}
			data-disabled={disabled ? "true" : undefined}
			onClick={(event) => onClick(event)}
		>
			{slots.default?.()}
		</div>
	);
}
