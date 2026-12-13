<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export const MenubarActiveKey: InjectionKey<ComputedRef<string | null>> = Symbol(
  "astroaccess.menubar.active",
);
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import { adjacentMenu, menuContent, menuTrigger, stepMegaItem, within } from "./menubar-nav";
import { computed, onMounted, onUnmounted, provide, ref, useTemplateRef, watch } from "vue";

const scope = "[data-menubar]";

defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLDivElement>("root");
const active = ref<string | null>(null);
const current = computed(() => active.value);

provide(MenubarActiveKey, current);

watch(
  () => active.value,
  (menu) => {
    if (menu !== null) focusFirstItem(menuContent(root.value, menu));
  },
  { flush: "post" },
);

function onDocumentClick(event: MouseEvent) {
  const target = event.target;
  if (active.value !== null && target instanceof Node && !root.value?.contains(target))
    active.value = null;
}

onMounted(() => document.addEventListener("click", onDocumentClick));

onUnmounted(() => document.removeEventListener("click", onDocumentClick));

function onClick(event: MouseEvent) {
  const trigger = ownTarget(event.target, event.currentTarget, "[data-menubar-trigger]", scope);
  const menu = trigger?.dataset["menuId"];
  if (menu !== undefined) active.value = active.value === menu ? null : menu;
  else if (closesMenu(event.target, root.value)) active.value = null;
}

function follow(target: EventTarget | null, self: EventTarget | null) {
  const menu = ownTarget(target, self, "[data-menubar-trigger]", scope)?.dataset["menuId"];
  if (active.value !== null && menu !== undefined && menu !== active.value) active.value = menu;
}

function onKeydown(event: KeyboardEvent) {
  const target = event.target;
  if (event.key === "Escape" && active.value !== null && !inSubmenu(target, root.value)) {
    const menu = active.value;
    active.value = null;
    menuTrigger(root.value, menu)?.focus();
    return;
  }
  if (event.key === "Tab") {
    active.value = null;
    return;
  }
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowDown") return;
  // Submenus handle their own arrows.
  if (inSubmenu(target, root.value) || within(target, "[data-menu-sub-trigger]")) return;
  const trigger = ownTarget(target, event.currentTarget, "[data-menubar-trigger]", scope);
  if (event.key === "ArrowDown") {
    const menu = trigger?.dataset["menuId"];
    if (menu !== undefined) active.value = menu;
    return;
  }
  if (within(target, "[data-menu-mega-item]")) {
    stepMegaItem(target, event.key === "ArrowRight" ? 1 : -1);
    return;
  }
  const from = trigger?.dataset["menuId"] ?? active.value;
  if (from === null || from === undefined) return;
  const next = adjacentMenu(root.value, from, event.key === "ArrowRight" ? 1 : -1);
  if (next === null) return;
  if (trigger && active.value === null) menuTrigger(root.value, next)?.focus();
  else active.value = next;
}

function onKeydown_1(event: KeyboardEvent) {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowDown")
    event.preventDefault();
  onKeydown(event);
}
</script>

<template>
  <div
    ref="root"
    role="menubar"
    tabindex="-1"
    class="flex h-9 items-center gap-1 rounded-md border bg-background p-1"
    data-menubar="true"
    @click="(event) => onClick(event)"
    @mouseover="(event) => follow(event.target, event.currentTarget)"
    @focusin="(event) => follow(event.target, event.currentTarget)"
    @keydown="onKeydown_1"
  >
    <slot />
  </div>
</template>
