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

export interface AlertDialogIds {
	content: string;
	title: string;
	description: string;
}

export const AlertDialogOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.alert-dialog.open");
export const AlertDialogIdsKey: InjectionKey<AlertDialogIds> = Symbol("astroaccess.alert-dialog.ids");

const scope = "[data-alert-dialog]";

/**
 * A modal alert dialog. It owns the open state (`v-model:open`), and handles its parts' events
 * here: a AlertDialogTrigger opens it, an AlertDialogAction, AlertDialogCancel close it, Escape closes it,
 * and Tab stays inside the content while it's open (its focus guards). Focus moves into the content on open and back
 * to where it was on close, and the page doesn't scroll under it.
 */
export default function AlertDialog() {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open", { default: false });
	const root = useTemplateRef<HTMLDivElement>();
	const returnFocus = ref<HTMLElement | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(AlertDialogOpenKey, isOpen);
	provide(AlertDialogIdsKey, { content: `${id}-content`, title: `${id}-title`, description: `${id}-description` });

	watch(
		() => open.value,
		(value) => {
			if (value) {
				returnFocus.value = activeElement();
				lockScroll();
				focusFirst(ownPart(root.value, "[data-alert-dialog-content]", scope));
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
		if (ownTarget(target, self, "[data-alert-dialog-trigger]", scope)) open.value = true;
		else if (
			ownTarget(target, self, "[data-alert-dialog-action]", scope) ||
			ownTarget(target, self, "[data-alert-dialog-cancel]", scope)
		)
			open.value = false;
	}

	// Escape closes it while focus is in its own content (a modal opened from it closes first).
	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && open.value && inOwnModal(event.target, ownPart(root.value, "[data-alert-dialog-content]", scope))) {
			open.value = false;
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			data-alert-dialog
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
