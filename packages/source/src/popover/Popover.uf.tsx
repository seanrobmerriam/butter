import {
	computed,
	defineModel,
	defineSlots,
	onMounted,
	onUnmounted,
	provide,
	useId,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { focusFirst, ownPart, ownTarget } from "../lib/dom";

export const PopoverOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.popover.open");
export const PopoverIdKey: InjectionKey<string> = Symbol("butterui.popover.id");

export interface PopoverProps {
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

const scope = "[data-popover]";

/**
 * A non-modal popover (`v-model:open`). Its PopoverTrigger toggles it. A click outside, Escape, or
 * Tab moving focus out of it closes it; Escape gives focus back to the trigger.
 */
export default function Popover({ defaultOpen = false }: PopoverProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const root = useTemplateRef<HTMLDivElement>();
	const id = useId();
	const isOpen = computed(() => open.value ?? defaultOpen);

	provide(PopoverOpenKey, isOpen);
	provide(PopoverIdKey, id);

	watch(
		() => isOpen.value,
		(value) => {
			if (value && root.value?.contains(document.activeElement)) focusFirst(ownPart(root.value, "[data-popover-content]", scope));
		},
		{ flush: "post" },
	);

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (isOpen.value && target instanceof Node && !root.value?.contains(target)) open.value = false;
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => document.removeEventListener("click", onDocumentClick));

	function onClick(event: MouseEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-popover-trigger]", scope)) open.value = !isOpen.value;
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && isOpen.value) {
			open.value = false;
			ownPart(root.value, "[data-popover-trigger]", scope)?.focus();
		}
	}

	function onFocusout(event: FocusEvent) {
		const next = event.relatedTarget;
		if (isOpen.value && next instanceof Node && !root.value?.contains(next)) open.value = false;
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="relative inline-block"
			data-popover
			data-slot="popover"
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
			onFocusout={(event) => onFocusout(event)}
		>
			{slots.default?.()}
		</div>
	);
}
