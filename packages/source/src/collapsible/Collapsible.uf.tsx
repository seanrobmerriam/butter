import {
	computed,
	defineModel,
	defineSlots,
	provide,
	useId,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownTarget } from "../lib/dom";

export const CollapsibleOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.collapsible.open");
export const CollapsibleDisabledKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.collapsible.disabled");
export const CollapsibleContentIdKey: InjectionKey<string> = Symbol("butterui.collapsible.content-id");

export interface CollapsibleProps {
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
	/** Stops the trigger from opening or closing it. */
	disabled?: boolean;
}

const scope = '[data-slot="collapsible"]';

/** Shows and hides its CollapsibleContent when its CollapsibleTrigger is clicked (`v-model:open`). */
export default function Collapsible({ defaultOpen = false, disabled = false }: CollapsibleProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const id = useId();
	const isOpen = computed(() => open.value ?? defaultOpen);
	const isDisabled = computed(() => disabled);

	provide(CollapsibleOpenKey, isOpen);
	provide(CollapsibleDisabledKey, isDisabled);
	provide(CollapsibleContentIdKey, `${id}-content`);

	function onClick(event: MouseEvent) {
		if (disabled) return;
		if (ownTarget(event.target, event.currentTarget, '[data-slot="collapsible-trigger"]', scope)) open.value = !isOpen.value;
	}

	return (
		<div
			role="presentation"
			class="w-full"
			data-slot="collapsible"
			data-state={isOpen.value ? "open" : "closed"}
			data-disabled={disabled ? "true" : undefined}
			onClick={(event) => onClick(event)}
		>
			{slots.default?.()}
		</div>
	);
}
