import {
	computed,
	defineSlots,
	onMounted,
	onUnmounted,
	provide,
	ref,
	useId,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { describeTarget } from "./describe";

export const TooltipOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.tooltip.open");
export const TooltipContentIdKey: InjectionKey<string> = Symbol("butterui.tooltip.content-id");

export interface TooltipProps {
	/** Milliseconds the pointer rests on the trigger before it shows. Focus shows it at once. */
	delay?: number;
}

/**
 * A tooltip that shows while the pointer or focus is on its TooltipTrigger, and describes the
 * focused element inside it. The content sits inside this root, so moving the pointer from the
 * trigger onto the content keeps it open. Escape closes it at once, wherever focus is.
 */
export default function Tooltip({ delay = 300 }: TooltipProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = ref(false);
	const timer = ref<ReturnType<typeof setTimeout> | null>(null);
	const id = useId();
	const contentId = `${id}-content`;
	const isOpen = computed(() => open.value);

	provide(TooltipOpenKey, isOpen);
	provide(TooltipContentIdKey, contentId);

	function clearTimer() {
		clearTimeout(timer.value ?? undefined);
		timer.value = null;
	}

	function later(next: boolean, wait: number) {
		clearTimer();
		timer.value = setTimeout(() => {
			open.value = next;
		}, wait);
	}

	function onFocusin(event: FocusEvent) {
		describeTarget(event.target, contentId);
		clearTimer();
		open.value = true;
	}

	function onDocumentKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && open.value) {
			clearTimer();
			open.value = false;
		}
	}

	onMounted(() => document.addEventListener("keydown", onDocumentKeydown));
	onUnmounted(() => {
		clearTimer();
		document.removeEventListener("keydown", onDocumentKeydown);
	});

	return (
		<div
			role="presentation"
			class="relative inline-block"
			data-tooltip
			data-slot="tooltip"
			data-delay={delay}
			data-state={isOpen.value ? "open" : "closed"}
			onMouseenter={() => later(true, delay)}
			onMouseleave={() => later(false, 100)}
			onFocusin={(event) => onFocusin(event)}
			onFocusout={() => later(false, 0)}
		>
			{slots.default?.()}
		</div>
	);
}
