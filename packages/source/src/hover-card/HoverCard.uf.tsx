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

export interface HoverCardProps {
	/** Milliseconds the pointer or focus rests on the trigger before the card opens. */
	openDelay?: number;
	/** Milliseconds after the pointer or focus leaves before the card closes. */
	closeDelay?: number;
	/** Renders a `<span>` rather than a `<div>`, so the card can sit in a paragraph. Set it on HoverCardContent too. */
	inline?: boolean;
}

export const HoverCardOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.hover-card.open");
export const HoverCardContentIdKey: InjectionKey<string> = Symbol("butterui.hover-card.content-id");

/**
 * A card that opens while the pointer or focus rests on its HoverCardTrigger. The content sits
 * inside this root, so moving the pointer from the trigger onto the content keeps it open. Escape
 * closes it at once, wherever focus is. It adds to what the trigger already says, so keep anything
 * people need elsewhere too: touch screens can't hover.
 */
export default function HoverCard({ openDelay = 200, closeDelay = 300, inline = false }: HoverCardProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = ref(false);
	const timer = ref<ReturnType<typeof setTimeout> | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(HoverCardOpenKey, isOpen);
	provide(HoverCardContentIdKey, `${id}-content`);

	function clearTimer() {
		clearTimeout(timer.value ?? undefined);
		timer.value = null;
	}

	function show() {
		clearTimer();
		timer.value = setTimeout(() => {
			open.value = true;
		}, openDelay);
	}

	function hide() {
		clearTimer();
		timer.value = setTimeout(() => {
			open.value = false;
		}, closeDelay);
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
		<component
			is={inline ? "span" : "div"}
			role="presentation"
			class="relative inline-block"
			data-hover-card
			data-slot="hover-card"
			data-open-delay={openDelay}
			data-close-delay={closeDelay}
			data-state={isOpen.value ? "open" : "closed"}
			onMouseenter={() => show()}
			onMouseleave={() => hide()}
			onFocusin={() => show()}
			onFocusout={() => hide()}
		>
			{slots.default?.()}
		</component>
	);
}
