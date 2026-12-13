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

export const PopoverOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.popover.open");
export const PopoverContentIdKey: InjectionKey<string> = Symbol("astroaccess.popover.content-id");

const scope = "[data-popover]";

/**
 * A non-modal popover (`v-model:open`). Its PopoverTrigger toggles it; a click outside or Escape
 * closes it, and Escape gives focus back to the trigger.
 */
export default function Popover() {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open", { default: false });
	const root = useTemplateRef<HTMLDivElement>();
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(PopoverOpenKey, isOpen);
	provide(PopoverContentIdKey, `${id}-content`);

	watch(
		() => open.value,
		(value) => {
			if (value) focusFirst(ownPart(root.value, "[data-popover-content]", scope));
		},
		{ flush: "post" },
	);

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (open.value && target instanceof Node && !root.value?.contains(target)) open.value = false;
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => document.removeEventListener("click", onDocumentClick));

	function onClick(event: MouseEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-popover-trigger]", scope)) open.value = !open.value;
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && open.value) {
			open.value = false;
			ownPart(root.value, "[data-popover-trigger]", scope)?.focus();
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="relative inline-block"
			data-popover
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
