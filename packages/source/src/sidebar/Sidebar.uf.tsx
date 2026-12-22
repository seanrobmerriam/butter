import { computed, defineModel, defineOptions, defineSlots, onMounted, onUnmounted, ref, useTemplateRef, watch, type Element } from "@uxfront/unframework";
import { activeElement } from "../lib/dom";
import "./Sidebar.css";
import { isMobileViewport, readSidebarState, SIDEBAR_TOGGLE, syncTriggers, writeSidebarState } from "./toggle";

export interface SidebarProps {
	side?: "left" | "right";
	/**
	 * true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon
	 * rail on desktop (labels hidden). false: cannot collapse.
	 */
	collapsible?: boolean | "icon";
	/** Open at first, when `v-model:open` isn't bound. */
	defaultOpen?: boolean;
	/**
	 * localStorage key. When set, the open/collapsed state survives page
	 * loads (desktop only; mobile always starts closed).
	 */
	persist?: string;
	/** Names the sidebar's landmark, when the page has more than one. */
	label?: string;
}

/**
 * A side panel (`v-model:open`). A SidebarTrigger anywhere toggles it, and the triggers that
 * name it by id show whether it's open. Below 768px it overlays the page with a backdrop, starts
 * closed, takes focus when it opens, and Escape or the backdrop closes it. While it's collapsed
 * off-canvas, its contents are out of the tab order.
 */
export default function Sidebar({ side = "left", collapsible = true, defaultOpen = true, persist, label, ...rest }: SidebarProps) {
	// Attributes (id, class) belong on the panel, not the backdrop.
	defineOptions({ inheritAttrs: false });
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const panel = useTemplateRef<HTMLElement>();
	const mobile = ref(false);
	const returnFocus = ref<HTMLElement | null>(null);
	const isOpen = computed(() => open.value ?? defaultOpen);
	// Hidden from the tab order while nothing of it shows: off-canvas on mobile, or collapsed to width 0.
	const hidden = computed(() => !isOpen.value && (mobile.value || collapsible === true));

	function toggle() {
		open.value = !isOpen.value;
	}

	function onResize() {
		const next = isMobileViewport();
		// On mobile, the sidebar starts closed
		if (next && !mobile.value && isOpen.value) open.value = false;
		mobile.value = next;
	}

	// Escape closes the overlay on mobile while focus is in it.
	function onKeydown(event: KeyboardEvent) {
		const target = event.target;
		if (event.key === "Escape" && mobile.value && isOpen.value && target instanceof Node && panel.value?.contains(target)) open.value = false;
	}

	onMounted(() => {
		onResize();
		// Restore persisted state (desktop only; mobile always starts closed)
		const stored = persist && !mobile.value ? readSidebarState(persist) : null;
		if (stored !== null) open.value = stored;
		window.addEventListener("resize", onResize);
		document.addEventListener("keydown", onKeydown);
		panel.value?.addEventListener(SIDEBAR_TOGGLE, toggle);
		syncTriggers(panel.value, isOpen.value);
	});
	onUnmounted(() => {
		window.removeEventListener("resize", onResize);
		document.removeEventListener("keydown", onKeydown);
	});

	watch(
		isOpen,
		(value) => {
			// Save state on toggle (only desktop states are worth restoring)
			if (persist && !mobile.value) writeSidebarState(persist, value);
			syncTriggers(panel.value, value);
			if (!mobile.value) return;
			if (value) {
				returnFocus.value = activeElement();
				panel.value?.focus({ preventScroll: true });
			} else {
				returnFocus.value?.focus();
				returnFocus.value = null;
			}
		},
		{ flush: "post" },
	);

	return (
		<>
			{mobile.value && isOpen.value ? (
				<div
					class="fixed inset-0 z-40 bg-black/50"
					aria-hidden="true"
					data-sidebar-backdrop
					data-slot="sidebar-backdrop"
					onClick={() => (open.value = false)}
				/>
			) : null}
			<aside
				ref={panel}
				class={[
					"sidebar flex h-full w-64 flex-col border-sidebar-border bg-sidebar text-sidebar-foreground outline-none",
					side === "left" ? "border-r" : "border-l",
				]}
				tabindex="-1"
				aria-label={label}
				inert={hidden.value}
				data-sidebar
				data-slot="sidebar"
				data-side={side}
				data-state={isOpen.value ? "open" : "closed"}
				data-collapsible={collapsible === "icon" ? "icon" : collapsible ? "true" : "false"}
				data-mobile={mobile.value ? "true" : "false"}
				data-default-open={defaultOpen ? "true" : "false"}
				data-persist={persist}
				{...rest}
			>
				{slots.default?.()}
			</aside>
		</>
	);
}
