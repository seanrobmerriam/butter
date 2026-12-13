import {
	computed,
	defineModel,
	defineSlots,
	onUnmounted,
	provide,
	ref,
	useId,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import {
	activeElement,
	focusFirst,
	inOwnModal,
	lockScroll,
	ownPart,
	ownTarget,
	unlockScroll,
} from "../lib/dom";

export interface SheetIds {
	content: string;
	title: string;
	description: string;
}

export const SheetOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.sheet.open");
export const SheetIdsKey: InjectionKey<SheetIds> = Symbol("astroaccess.sheet.ids");

export const SheetDurationKey: InjectionKey<ComputedRef<number>> = Symbol("astroaccess.sheet.duration");

export interface SheetProps {
	/** Milliseconds the panel takes to slide in and out. */
	duration?: number;
}

const scope = "[data-sheet]";

/**
 * A modal sheet. It owns the open state (`v-model:open`), and handles its parts' events
 * here: a SheetTrigger opens it, a SheetClose and the overlay close it, Escape closes it,
 * and Tab stays inside the content while it's open (its focus guards). Focus moves into the content on open and back
 * to where it was on close, and the page doesn't scroll under it.
 */
export default function Sheet({ duration = 500 }: SheetProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open", { default: false });
	const root = useTemplateRef<HTMLDivElement>();
	const returnFocus = ref<HTMLElement | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value);
	const slideDuration = computed(() => duration);

	provide(SheetOpenKey, isOpen);
	provide(SheetDurationKey, slideDuration);
	provide(SheetIdsKey, { content: `${id}-content`, title: `${id}-title`, description: `${id}-description` });

	watch(
		() => open.value,
		(value) => {
			if (value) {
				returnFocus.value = activeElement();
				lockScroll();
				focusFirst(ownPart(root.value, "[data-sheet-content]", scope));
			} else {
				unlockScroll();
				returnFocus.value?.focus();
				returnFocus.value = null;
			}
		},
		{ flush: "post" },
	);
	onUnmounted(() => {
		if (open.value) unlockScroll();
	});

	function onClick(event: MouseEvent) {
		const target = event.target;
		const self = event.currentTarget;
		if (ownTarget(target, self, "[data-sheet-trigger]", scope)) open.value = true;
		else if (ownTarget(target, self, "[data-sheet-close]", scope) || ownTarget(target, self, "[data-sheet-overlay]", scope)) open.value = false;
	}

	// Escape closes it while focus is in its own content (a modal opened from it closes first).
	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && open.value && inOwnModal(event.target, ownPart(root.value, "[data-sheet-content]", scope))) {
			open.value = false;
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			data-sheet
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
