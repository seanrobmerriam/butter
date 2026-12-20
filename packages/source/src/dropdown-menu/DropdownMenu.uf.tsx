import {
	computed,
	defineModel,
	defineSlots,
	onMounted,
	onUnmounted,
	provide,
	useId,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";

export const DropdownMenuOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.dropdown-menu.open");
export const DropdownMenuContentIdKey: InjectionKey<string> = Symbol("butterui.dropdown-menu.content-id");

export interface DropdownMenuProps {
	/** When true, selecting an item does not close the menu (e.g. color pickers). */
	keepOpen?: boolean;
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
}

const scope = "[data-dropdown]";

/**
 * A menu that opens from its DropdownMenuTrigger (`v-model:open`). Its first item takes focus;
 * arrows, Home and End move between items, and typing a letter jumps to the next item that
 * starts with it; choosing an item, Escape, Tab or a click outside closes it.
 */
export default function DropdownMenu({ keepOpen = false, defaultOpen = false }: DropdownMenuProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const root = useTemplateRef<HTMLDivElement>();
	const id = useId();
	const isOpen = computed(() => open.value ?? defaultOpen);

	provide(DropdownMenuOpenKey, isOpen);
	provide(DropdownMenuContentIdKey, `${id}-content`);

	watch(
		() => isOpen.value,
		(value) => {
			if (value) focusFirstItem(ownPart(root.value, "[data-menu-content]", scope));
		},
		{ flush: "post" },
	);

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (isOpen.value && target instanceof Node && !root.value?.contains(target)) open.value = false;
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => document.removeEventListener("click", onDocumentClick));

	function onClick(event: MouseEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope)) open.value = !isOpen.value;
		else if (!keepOpen && closesMenu(event.target, root.value)) open.value = false;
	}

	function onKeydown(event: KeyboardEvent) {
		if (!isOpen.value) return;
		if (event.key === "Escape" && !inSubmenu(event.target, root.value)) {
			open.value = false;
			ownPart(root.value, "[data-menu-trigger]", scope)?.focus();
		} else if (event.key === "Tab") {
			open.value = false;
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="relative inline-block text-start"
			data-dropdown
			data-slot="dropdown-menu"
			data-keep-open={keepOpen ? "" : undefined}
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
