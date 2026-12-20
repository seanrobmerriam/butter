import {
	computed,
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
import { ownPart, ownTarget } from "../lib/dom";
import { focusFirstItem, subCloseKey, subOpenKey } from "../lib/menu";

export const DropdownMenuSubOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("butterui.dropdown-menu.sub-open");
export const DropdownMenuSubContentIdKey: InjectionKey<string> = Symbol("butterui.dropdown-menu.sub-content-id");

const scope = "[data-menu-sub]";

/**
 * A submenu: it opens while the pointer rests on it, or with its trigger's click, Enter or Right
 * (Left right to left); Left (Right) or Escape in it closes it and gives focus back to its trigger.
 */
export default function DropdownMenuSub() {
	const slots = defineSlots<{ default?(): Element }>();
	const root = useTemplateRef<HTMLDivElement>();
	const open = ref(false);
	/** Opened from the keyboard, so its first item takes focus. */
	const byKey = ref(false);
	const timer = ref<ReturnType<typeof setTimeout> | null>(null);
	const id = useId();
	const isOpen = computed(() => open.value);

	provide(DropdownMenuSubOpenKey, isOpen);
	provide(DropdownMenuSubContentIdKey, `${id}-content`);

	watch(
		() => open.value,
		(value) => {
			if (value && byKey.value) focusFirstItem(ownPart(root.value, "[data-menu-sub-content]", scope));
		},
		{ flush: "post" },
	);

	function clearTimer() {
		clearTimeout(timer.value ?? undefined);
		timer.value = null;
	}

	function show() {
		clearTimer();
		byKey.value = false;
		open.value = true;
	}

	function hide() {
		clearTimer();
		timer.value = setTimeout(() => {
			open.value = false;
		}, 100);
	}

	function onClick(event: MouseEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-menu-sub-trigger]", scope)) {
			byKey.value = event.detail === 0;
			open.value = true;
		}
	}

	function onKeydown(event: KeyboardEvent) {
		const self = event.currentTarget;
		if (event.key === subOpenKey(root.value) && ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)) {
			byKey.value = true;
			open.value = true;
		} else if (
			(event.key === subCloseKey(root.value) || event.key === "Escape") &&
			ownTarget(event.target, self, "[data-menu-sub-content]", scope)
		) {
			open.value = false;
			ownPart(root.value, "[data-menu-sub-trigger]", scope)?.focus();
		}
	}

	onUnmounted(() => clearTimer());

	return (
		<div
			ref={root}
			role="presentation"
			class="relative"
			data-menu-sub
			data-slot="dropdown-menu-sub"
			data-state={isOpen.value ? "open" : "closed"}
			onMouseenter={() => show()}
			onMouseleave={() => hide()}
			onClick={(event) => onClick(event)}
			onKeydown={(event) => onKeydown(event)}
		>
			{slots.default?.()}
		</div>
	);
}
