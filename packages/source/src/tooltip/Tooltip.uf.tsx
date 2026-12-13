import {
	computed,
	defineSlots,
	onUnmounted,
	provide,
	ref,
	useId,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";

export const TooltipOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.tooltip.open");
export const TooltipContentIdKey: InjectionKey<string> = Symbol("astroaccess.tooltip.content-id");

/**
 * A tooltip that shows while the pointer or focus is on its TooltipTrigger, which it describes. The content sits inside this root, so moving the pointer from the trigger onto the
 * content keeps it open. Escape closes it at once.
 */
export default function Tooltip() {
	const slots = defineSlots<{ default?(): Element }>();
	const open = ref(false);
	const timer = ref<ReturnType<typeof setTimeout> | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(TooltipOpenKey, isOpen);
	provide(TooltipContentIdKey, `${id}-content`);

	function clearTimer() {
		clearTimeout(timer.value ?? undefined);
		timer.value = null;
	}

	function show() {
		clearTimer();
		timer.value = setTimeout(() => {
			open.value = true;
		}, 0);
	}

	function hide() {
		clearTimer();
		timer.value = setTimeout(() => {
			open.value = false;
		}, 0);
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape") {
			clearTimer();
			open.value = false;
		}
	}

	onUnmounted(() => clearTimer());

	return (
		<div
			role="presentation"
			class="relative inline-block"
			data-tooltip
			data-state={isOpen.value ? "open" : "closed"}
			onMouseenter={() => show()}
			onMouseleave={() => hide()}
			onFocusin={() => show()}
			onFocusout={() => hide()}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
