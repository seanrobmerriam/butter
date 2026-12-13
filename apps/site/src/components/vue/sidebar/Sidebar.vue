<script setup lang="ts">
import { SIDEBAR_TOGGLE, isMobileViewport, readSidebarState, writeSidebarState } from "./toggle";
import {
  type IntrinsicElementAttributes,
  computed,
  onMounted,
  onUnmounted,
  ref,
  useTemplateRef,
  watch,
} from "vue";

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

const {
  side = "left",
  collapsible = true,
  defaultOpen = true,
  persist = undefined,
} = defineProps<
  SidebarProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["aside"],
      "side" | "collapsible" | "defaultOpen" | "persist" | "open" | "onUpdate:open"
    >
>();
defineSlots<{ default?(): unknown }>();
defineOptions({ inheritAttrs: false });
const open = defineModel<boolean | undefined>("open", { default: undefined });

const panel = useTemplateRef<HTMLElement>("panel");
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

watch(isOpen, (value) => {
  if (persist && !mobile.value) writeSidebarState(persist, value);
});

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => !name.startsWith("data-uf-")));
}
</script>

<template>
  <div
    v-if="mobile && isOpen"
    class="fixed inset-0 z-40 bg-black/50"
    aria-hidden="true"
    data-sidebar-backdrop="true"
    data-uf-4b96b208=""
    @click="open = false"
  ></div>
  <aside
    ref="panel"
    class="sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border"
    :class="side === 'left' ? 'border-r' : 'border-l'"
    data-sidebar="true"
    :data-side="side"
    :data-state="isOpen ? 'open' : 'closed'"
    :data-collapsible="collapsible === 'icon' ? 'icon' : collapsible ? 'true' : 'false'"
    :data-mobile="mobile ? 'true' : 'false'"
    data-uf-4b96b208=""
    v-bind="restAttrs($attrs)"
  >
    <slot />
  </aside>
</template>

<style src="./Sidebar.uf.tsx.css"></style>
