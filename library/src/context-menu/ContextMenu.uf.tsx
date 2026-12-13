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
import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";

export interface ContextMenuPosition {
	x: number;
	y: number;
}

export const ContextMenuOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.context-menu.open");
export const ContextMenuPositionKey: InjectionKey<ComputedRef<ContextMenuPosition>> = Symbol(
	"astroaccess.context-menu.position",
);

const scope = "[data-context-menu]";

/**
 * A menu that opens where its ContextMenuTrigger area is right-clicked (or gets the context-menu
 * key). Choosing an item, Escape, Tab or a click elsewhere closes it.
 */
export default function ContextMenu() {
	const slots = defineSlots<{ default?(): Element }>();
	const root = useTemplateRef<HTMLDivElement>();
	const open = ref(false);
	const position = ref<ContextMenuPosition>({ x: 0, y: 0 });
	const isOpen = computed(() => open.value);
	const at = computed(() => position.value);

	provide(ContextMenuOpenKey, isOpen);
	provide(ContextMenuPositionKey, at);

	watch(
		() => open.value,
		(value) => {
			if (value) focusFirstItem(ownPart(root.value, "[data-menu-content]", scope));
		},
		{ flush: "post" },
	);

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (open.value && target instanceof Node && !ownPart(root.value, "[data-menu-content]", scope)?.contains(target)) {
			open.value = false;
		}
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => document.removeEventListener("click", onDocumentClick));

	// The trigger cancels the browser's own menu; this opens ours where the pointer is.
	function onContextmenu(event: MouseEvent) {
		if (!ownTarget(event.target, event.currentTarget, "[data-context-menu-trigger]", scope)) return;
		position.value = { x: event.clientX, y: event.clientY };
		open.value = true;
	}

	function onClick(event: MouseEvent) {
		if (closesMenu(event.target, root.value)) open.value = false;
	}

	function onKeydown(event: KeyboardEvent) {
		if (!open.value) return;
		if ((event.key === "Escape" && !inSubmenu(event.target, root.value)) || event.key === "Tab") open.value = false;
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="relative"
			data-context-menu
			data-state={isOpen.value ? "open" : "closed"}
			onContextmenu={(event) => onContextmenu(event)}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
