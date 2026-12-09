<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface DropdownMenuProps {
  /** When true, selecting an item does not close the menu (e.g. color pickers). */
  keepOpen?: boolean;
}

export const DropdownMenuOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.dropdown-menu.open",
);
export const DropdownMenuContentIdKey: InjectionKey<string> = Symbol(
  "astroaccess.dropdown-menu.content-id",
);
</script>

<script setup lang="ts">
import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import { computed, onMounted, onUnmounted, provide, useId, useTemplateRef, watch } from "vue";

const scope = "[data-dropdown]";

const { keepOpen = false } = defineProps<DropdownMenuProps>();
defineSlots<{ default?(): unknown }>();
const open = defineModel<boolean>("open", { default: false });

const root = useTemplateRef<HTMLDivElement>("root");
const id = `uf-id-${useId()}`;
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
  if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope))
    open.value = !open.value;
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
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="relative inline-block text-left"
    data-dropdown="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
