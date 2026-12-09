<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface ContextMenuPosition {
  x: number;
  y: number;
}

export const ContextMenuOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.context-menu.open",
);
export const ContextMenuPositionKey: InjectionKey<ComputedRef<ContextMenuPosition>> = Symbol(
  "astroaccess.context-menu.position",
);
</script>

<script setup lang="ts">
import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import {
  computed,
  onMounted,
  onUnmounted,
  provide,
  ref,
  shallowRef,
  useTemplateRef,
  watch,
} from "vue";

const scope = "[data-context-menu]";

defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLDivElement>("root");
const open = ref(false);
const position = shallowRef<ContextMenuPosition>({ x: 0, y: 0 });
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
  if (
    open.value &&
    target instanceof Node &&
    !ownPart(root.value, "[data-menu-content]", scope)?.contains(target)
  ) {
    open.value = false;
  }
}

onMounted(() => document.addEventListener("click", onDocumentClick));

onUnmounted(() => document.removeEventListener("click", onDocumentClick));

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
  if ((event.key === "Escape" && !inSubmenu(event.target, root.value)) || event.key === "Tab")
    open.value = false;
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="relative"
    data-context-menu="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @contextmenu="(event) => onContextmenu(event)"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
