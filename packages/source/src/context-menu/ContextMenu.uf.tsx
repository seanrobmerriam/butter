import {
	computed,
	defineSlots,
	onMounted,
	onUnmounted,
	provide,
	ref,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { activeElement, ownPart, ownTarget } from "../lib/dom";
import { closesMenu, contextMenuPoint, fitInViewport, focusFirstItem, inSubmenu } from "../lib/menu";

export interface ContextMenuPosition {
	x: number;
	y: number;
}

export const ContextMenuOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.context-menu.open");
export const ContextMenuPositionKey: InjectionKey<ComputedRef<ContextMenuPosition>> = Symbol(
	"butterui.context-menu.position",
);

const scope = "[data-context-menu]";

/**
 * A menu that opens where its ContextMenuTrigger area is right-clicked, or below the focused
 * element for the context-menu key or Shift+F10. It stays inside the window. Choosing an item,
 * Escape, Tab or a click elsewhere closes it, and focus goes back to where it was.
 */
export default function ContextMenu() {
	const slots = defineSlots<{ default?(): Element }>();
	const root = useTemplateRef<HTMLDivElement>();
	const open = ref(false);
	const returnFocus = ref<HTMLElement | null>(null);
	const position = ref<ContextMenuPosition>({ x: 0, y: 0 });
	const isOpen = computed(() => open.value);
	const at = computed(() => position.value);

	provide(ContextMenuOpenKey, isOpen);
	provide(ContextMenuPositionKey, at);

	watch(
		() => open.value,
		(value) => {
			const content = ownPart(root.value, "[data-menu-content]", scope);
			if (value && content) {
				position.value = fitInViewport(content, position.value);
				focusFirstItem(content);
			}
		},
		{ flush: "post" },
	);

	function close(restore: boolean) {
		open.value = false;
		if (restore) returnFocus.value?.focus();
		returnFocus.value = null;
	}

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (open.value && target instanceof Node && !ownPart(root.value, "[data-menu-content]", scope)?.contains(target)) {
			close(false);
		}
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => document.removeEventListener("click", onDocumentClick));

	// The trigger cancels the browser's own menu; this opens ours where the pointer is.
	function onContextmenu(event: MouseEvent) {
		if (!ownTarget(event.target, event.currentTarget, "[data-context-menu-trigger]", scope)) return;
		returnFocus.value = activeElement();
		position.value = contextMenuPoint(event.target, event.button, event.clientX, event.clientY);
		open.value = true;
	}

	function onClick(event: MouseEvent) {
		if (closesMenu(event.target, root.value)) close(true);
	}

	function onKeydown(event: KeyboardEvent) {
		if (!open.value) return;
		if (event.key === "Escape" && !inSubmenu(event.target, root.value)) close(true);
		else if (event.key === "Tab") close(false);
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="relative"
			data-context-menu
			data-slot="context-menu"
			data-state={isOpen.value ? "open" : "closed"}
			onContextmenu={(event) => onContextmenu(event)}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
