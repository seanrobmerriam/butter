<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export const DropdownMenuSubOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.dropdown-menu.sub-open",
);
export const DropdownMenuSubContentIdKey: InjectionKey<string> = Symbol(
  "astroaccess.dropdown-menu.sub-content-id",
);
</script>

<script setup lang="ts">
import { ownPart, ownTarget } from "../lib/dom";
import { focusFirstItem } from "../lib/menu";
import { computed, onUnmounted, provide, ref, shallowRef, useId, useTemplateRef, watch } from "vue";

const scope = "[data-menu-sub]";

defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLDivElement>("root");
const open = ref(false);
const byKey = ref(false);
const timer = shallowRef<ReturnType<typeof setTimeout> | null>(null);
const id = `uf-id-${useId()}`;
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
  if (timer.value !== null) clearTimeout(timer.value);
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
  if (
    event.key === "ArrowRight" &&
    ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)
  ) {
    byKey.value = true;
    open.value = true;
  } else if (
    (event.key === "ArrowLeft" || event.key === "Escape") &&
    ownTarget(event.target, self, "[data-menu-sub-content]", scope)
  ) {
    open.value = false;
    ownPart(root.value, "[data-menu-sub-trigger]", scope)?.focus();
  }
}

onUnmounted(() => clearTimer());
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="relative"
    data-menu-sub="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @mouseenter="show()"
    @mouseleave="hide()"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
