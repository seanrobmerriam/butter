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

export const DropdownMenuOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.dropdown-menu.open");
export const DropdownMenuContentIdKey: InjectionKey<string> = Symbol("astroaccess.dropdown-menu.content-id");

export interface DropdownMenuProps {
	/** When true, selecting an item does not close the menu (e.g. color pickers). */
	keepOpen?: boolean;
}

const scope = "[data-dropdown]";

/**
 * A menu that opens from its DropdownMenuTrigger (`v-model:open`). Its first item takes focus;
 * arrows, Home and End move between items; choosing an item, Escape, Tab or a click outside
 * closes it.
 */
export default function DropdownMenu({ keepOpen = false }: DropdownMenuProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open", { default: false });
	const root = useTemplateRef<HTMLDivElement>();
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(DropdownMenuOpenKey, isOpen);
	provide(DropdownMenuContentIdKey, `${id}-content`);

	watch(
		() => open.value,
		(value) => {
			if (value) focusFirstItem(ownPart(root.value, "[data-menu-content]", scope));
		},
		{ flush: "post" },
	);

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (open.value && target instanceof Node && !root.value?.contains(target)) open.value = false;
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => document.removeEventListener("click", onDocumentClick));

	function onClick(event: MouseEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope)) open.value = !open.value;
		else if (!keepOpen && closesMenu(event.target, root.value)) open.value = false;
	}

	function onKeydown(event: KeyboardEvent) {
		if (!open.value) return;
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
			class="relative inline-block text-left"
			data-dropdown
			data-state={isOpen.value ? "open" : "closed"}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
