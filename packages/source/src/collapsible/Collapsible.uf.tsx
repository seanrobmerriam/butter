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

export const CollapsibleOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.collapsible.open");
export const CollapsibleContentIdKey: InjectionKey<string> = Symbol("astroaccess.collapsible.content-id");

const scope = "[data-collapsible]";

/** Shows and hides its CollapsibleContent when its CollapsibleTrigger is clicked (`v-model:open`). */
export default function Collapsible() {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open", { default: false });
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(CollapsibleOpenKey, isOpen);
	provide(CollapsibleContentIdKey, `${id}-content`);

	function onClick(event: MouseEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-collapsible-trigger]", scope)) open.value = !open.value;
	}

	return (
		<div
			role="presentation"
			class="w-full"
			data-collapsible
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
		>
			{slots.default?.()}
		</div>
	);
}
