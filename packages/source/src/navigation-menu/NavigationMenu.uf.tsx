import {
	computed,
	defineSlots,
	onMounted,
	onUnmounted,
	provide,
	ref,
	useTemplateRef,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownTarget } from "../lib/dom";
import { adjacentTop, contentLinks, itemTrigger, leftItem } from "./nav";

/** The open item's id, or `null`. */
export const NavigationMenuActiveKey: InjectionKey<ComputedRef<string | null>> = Symbol("butterui.navigation-menu.active");

export interface NavigationMenuProps {
	/** Names the navigation landmark, when the page has more than one. */
	label?: string;
}

const scope = "[data-navigation-menu]";
const CLOSE_DELAY = 150;

/**
 * Site navigation whose items open panels: on hover, on a trigger's click, or with Down from the
 * trigger, which also focuses the panel's first link. Left and Right move between the top-level
 * triggers and links (swapped right to left), Up and Down between a panel's links; Escape, a click
 * outside, or focus or the pointer leaving closes it.
 */
export default function NavigationMenu({ label }: NavigationMenuProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const root = useTemplateRef<HTMLElement>();
	const active = ref<string | null>(null);
	const timer = ref<ReturnType<typeof setTimeout> | null>(null);
	const current = computed(() => active.value);

	provide(NavigationMenuActiveKey, current);

	function cancelClose() {
		clearTimeout(timer.value ?? undefined);
		timer.value = null;
	}

	function scheduleClose() {
		cancelClose();
		timer.value = setTimeout(() => {
			active.value = null;
		}, CLOSE_DELAY);
	}

	function itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
		return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
	}

	function onDocumentClick(event: MouseEvent) {
		const target = event.target;
		if (active.value !== null && target instanceof Node && !root.value?.contains(target)) active.value = null;
	}
	onMounted(() => document.addEventListener("click", onDocumentClick));
	onUnmounted(() => {
		document.removeEventListener("click", onDocumentClick);
		cancelClose();
	});

	function onClick(event: MouseEvent) {
		const self = event.currentTarget;
		if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
		const item = itemOf(event.target, self);
		cancelClose();
		// Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
		active.value = event.detail === 0 && active.value === item ? null : item;
	}

	/** Pointing at an item with a panel opens it. */
	function onOver(target: EventTarget | null, self: EventTarget | null) {
		const item = itemOf(target, self);
		cancelClose();
		if (item !== null && itemTrigger(root.value, item)) active.value = item;
	}

	function onFocusout(next: EventTarget | null) {
		if (leftItem(root.value, active.value, next)) scheduleClose();
	}

	function onKeydown(event: KeyboardEvent) {
		const self = event.currentTarget;
		const item = itemOf(event.target, self);
		if (event.key === "Escape" && active.value !== null) {
			const open = active.value;
			active.value = null;
			itemTrigger(root.value, open)?.focus();
		} else if (event.key === "ArrowDown" && item !== null && ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) {
			active.value = item;
			setTimeout(() => contentLinks(root.value, item)[0]?.focus());
		} else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
			adjacentTop(root.value, event.target, event.key)?.focus();
		} else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
			const links = contentLinks(root.value, item);
			const index = links.findIndex((link) => link === event.target);
			if (index === -1) return;
			const step = event.key === "ArrowDown" ? 1 : -1;
			links[(index + step + links.length) % links.length]?.focus();
		}
	}

	return (
		<nav
			ref={root}
			class="relative z-10 flex max-w-max flex-1 items-center justify-center"
			aria-label={label}
			data-navigation-menu
			data-slot="navigation-menu"
		>
			<div
				role="presentation"
				class="contents"
				onClick={(event) => onClick(event)}
				onMouseover={(event) => onOver(event.target, event.currentTarget)}
				onFocusin={() => cancelClose()}
				onMouseleave={() => scheduleClose()}
				onFocusout={(event) => onFocusout(event.relatedTarget)}
				onKeydown={(event) => {
					if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(event.key)) event.preventDefault();
					onKeydown(event);
				}}
			>
				{slots.default?.()}
			</div>
		</nav>
	);
}
