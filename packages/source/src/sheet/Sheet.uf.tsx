import {
	computed,
	defineModel,
	defineSlots,
	onMounted,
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

export const SheetOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.sheet.open");
export const SheetIdsKey: InjectionKey<SheetIds> = Symbol("butterui.sheet.ids");

export const SheetDurationKey: InjectionKey<ComputedRef<number>> = Symbol("butterui.sheet.duration");

export interface SheetProps {
	/** Milliseconds the panel takes to slide in and out. */
	duration?: number;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

const scope = "[data-sheet]";

/**
 * A modal sheet. It owns the open state (`v-model:open`), and handles its parts' events
 * here: a SheetTrigger opens it, a SheetClose and the overlay close it, Escape closes it,
 * and Tab stays inside the content while it's open (its focus guards). Focus moves into the content on open and back
 * to where it was on close, and the page doesn't scroll under it.
 */
export default function Sheet({ duration = 500, defaultOpen = false }: SheetProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const root = useTemplateRef<HTMLDivElement>();
	const returnFocus = ref<HTMLElement | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value ?? defaultOpen);
	const slideDuration = computed(() => duration);

	provide(SheetOpenKey, isOpen);
	provide(SheetDurationKey, slideDuration);
	provide(SheetIdsKey, { content: `${id}-content`, title: `${id}-title`, description: `${id}-description` });

	watch(
		() => isOpen.value,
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
	onMounted(() => {
		if (isOpen.value) {
			// Opened from the start: focus goes back to whatever had it before, as when it opens later.
			returnFocus.value = activeElement();
			lockScroll();
			focusFirst(ownPart(root.value, "[data-sheet-content]", scope));
		}
	});
	onUnmounted(() => {
		if (isOpen.value) unlockScroll();
	});

	function onClick(event: MouseEvent) {
		const target = event.target;
		const self = event.currentTarget;
		if (ownTarget(target, self, "[data-sheet-trigger]", scope)) open.value = true;
		else if (ownTarget(target, self, "[data-sheet-close]", scope) || ownTarget(target, self, "[data-sheet-overlay]", scope)) open.value = false;
	}

	// Escape closes it while focus is in its own content (a modal opened from it closes first).
	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && isOpen.value && inOwnModal(event.target, ownPart(root.value, "[data-sheet-content]", scope))) {
			open.value = false;
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			data-sheet
			data-slot="sheet"
			data-duration={duration}
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
