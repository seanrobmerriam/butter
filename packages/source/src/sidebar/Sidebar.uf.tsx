import { computed, defineModel, defineOptions, defineSlots, onMounted, onUnmounted, ref, useTemplateRef, watch, type Element } from "@uxfront/unframework";
import "./Sidebar.css";
import { isMobileViewport, readSidebarState, SIDEBAR_TOGGLE, writeSidebarState } from "./toggle";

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
}

/**
 * A side panel (`v-model:open`). A SidebarTrigger anywhere toggles it. Below 768px it overlays
 * the page with a backdrop that closes it, and starts closed.
 */
export default function Sidebar({ side = "left", collapsible = true, defaultOpen = true, persist, ...rest }: SidebarProps) {
	// Attributes (id, class) belong on the panel, not the backdrop.
	defineOptions({ inheritAttrs: false });
	const slots = defineSlots<{ default?(): Element }>();
	const open = defineModel<boolean>("open");
	const panel = useTemplateRef<HTMLElement>();
	const mobile = ref(false);
	const isOpen = computed(() => open.value ?? defaultOpen);

	function toggle() {
		open.value = !isOpen.value;
	}

	function onResize() {
		const next = isMobileViewport();
		// On mobile, the sidebar starts closed
		if (next && !mobile.value && isOpen.value) open.value = false;
		mobile.value = next;
	}

	onMounted(() => {
		onResize();
		// Restore persisted state (desktop only; mobile always starts closed)
		const stored = persist && !mobile.value ? readSidebarState(persist) : null;
		if (stored !== null) open.value = stored;
		window.addEventListener("resize", onResize);
		panel.value?.addEventListener(SIDEBAR_TOGGLE, toggle);
	});
	onUnmounted(() => window.removeEventListener("resize", onResize));

	// Save state on toggle (only desktop states are worth restoring)
	watch(isOpen, (value) => {
		if (persist && !mobile.value) writeSidebarState(persist, value);
	});

	return (
		<>
			{mobile.value && isOpen.value ? (
				<div class="fixed inset-0 z-40 bg-black/50" aria-hidden="true" data-sidebar-backdrop onClick={() => (open.value = false)} />
			) : null}
			<aside
				ref={panel}
				class={[
					"sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border",
					side === "left" ? "border-r" : "border-l",
				]}
				data-sidebar
				data-side={side}
				data-state={isOpen.value ? "open" : "closed"}
				data-collapsible={collapsible === "icon" ? "icon" : collapsible ? "true" : "false"}
				data-mobile={mobile.value ? "true" : "false"}
				{...rest}
			>
				{slots.default?.()}
			</aside>
		</>
	);
}
