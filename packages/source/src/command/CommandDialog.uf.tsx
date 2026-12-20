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
	cancelDefault,
	isHotkey,
	lockScroll,
	ownPart,
	ownTarget,
	unlockScroll,
} from "../lib/dom";

export interface CommandDialogIds {
	content: string;
	title: string;
	description: string;
}

export const CommandDialogOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.command-dialog.open");
export const CommandDialogIdsKey: InjectionKey<CommandDialogIds> = Symbol("butterui.command-dialog.ids");

const scope = "[data-command-dialog]";

/**
 * A command palette in a modal dialog (`v-model:open`). A CommandDialogTrigger or Cmd/Ctrl+K
 * opens it; picking an item, the overlay or Escape closes it. Put a Command in its
 * CommandDialogContent.
 */
export interface CommandDialogProps {
	/** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
	hotkey?: string;
}

export default function CommandDialog({ hotkey = "k" }: CommandDialogProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open", { default: false });
	const root = useTemplateRef<HTMLDivElement>();
	const returnFocus = ref<HTMLElement | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(CommandDialogOpenKey, isOpen);
	provide(CommandDialogIdsKey, { content: `${id}-content`, title: `${id}-title`, description: `${id}-description` });

	watch(
		() => open.value,
		(value) => {
			if (value) {
				returnFocus.value = activeElement();
				lockScroll();
				focusFirst(ownPart(root.value, "[data-command-dialog-content]", scope));
			} else {
				unlockScroll();
				returnFocus.value?.focus();
				returnFocus.value = null;
			}
		},
		{ flush: "post" },
	);
	function onHotkey(event: KeyboardEvent) {
		if (!isHotkey(event, hotkey)) return;
		cancelDefault(event);
		open.value = !open.value;
	}
	onMounted(() => document.addEventListener("keydown", onHotkey));
	onUnmounted(() => {
		document.removeEventListener("keydown", onHotkey);
		if (open.value) unlockScroll();
	});

	function onClick(event: MouseEvent) {
		const target = event.target;
		const self = event.currentTarget;
		if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) open.value = true;
		else if (
			ownTarget(target, self, "[data-command-dialog-close]", scope) ||
			ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
			ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
		)
			open.value = false;
	}

	// Escape closes it while focus is in its own content (a modal opened from it closes first).
	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && open.value && inOwnModal(event.target, ownPart(root.value, "[data-command-dialog-content]", scope))) {
			open.value = false;
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			data-command-dialog
			data-slot="command-dialog"
			data-hotkey={hotkey}
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
