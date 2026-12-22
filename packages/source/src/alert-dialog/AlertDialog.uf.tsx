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

export interface AlertDialogIds {
	content: string;
	title: string;
	description: string;
}

export const AlertDialogOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.alert-dialog.open");
export const AlertDialogIdsKey: InjectionKey<AlertDialogIds> = Symbol("butterui.alert-dialog.ids");

export interface AlertDialogProps {
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

const scope = "[data-alert-dialog]";

/**
 * A modal alert dialog. It owns the open state (`v-model:open`), and handles its parts' events
 * here: an AlertDialogTrigger opens it, and an AlertDialogAction, AlertDialogCancel or Escape
 * closes it. A click outside doesn't, so the choice is deliberate. Tab stays inside the content
 * while it's open (its focus guards). Focus moves to AlertDialogCancel (the safe choice) on open,
 * or the first control without one, and back to where it was on close. The page doesn't scroll
 * under it.
 */
export default function AlertDialog({ defaultOpen = false }: AlertDialogProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const root = useTemplateRef<HTMLDivElement>();
	const returnFocus = ref<HTMLElement | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value ?? defaultOpen);

	provide(AlertDialogOpenKey, isOpen);
	provide(AlertDialogIdsKey, { content: `${id}-content`, title: `${id}-title`, description: `${id}-description` });

	function focusInitial() {
		const cancel = ownPart(root.value, "[data-alert-dialog-cancel]", scope);
		if (cancel && !cancel.hasAttribute("disabled")) cancel.focus();
		else focusFirst(ownPart(root.value, "[data-alert-dialog-content]", scope));
	}

	watch(
		() => isOpen.value,
		(value) => {
			if (value) {
				returnFocus.value = activeElement();
				lockScroll();
				focusInitial();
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
			focusInitial();
		}
	});
	onUnmounted(() => {
		if (isOpen.value) unlockScroll();
	});

	function onClick(event: MouseEvent) {
		const target = event.target;
		const self = event.currentTarget;
		if (ownTarget(target, self, "[data-alert-dialog-trigger]", scope)) open.value = true;
		else if (
			ownTarget(target, self, "[data-alert-dialog-action]", scope) ||
			ownTarget(target, self, "[data-alert-dialog-cancel]", scope)
		)
			open.value = false;
	}

	// Escape closes it while focus is in its own content (a modal opened from it closes first).
	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && isOpen.value && inOwnModal(event.target, ownPart(root.value, "[data-alert-dialog-content]", scope))) {
			open.value = false;
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			data-alert-dialog
			data-slot="alert-dialog"
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
