<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export const PopoverOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.popover.open",
);
export const PopoverContentIdKey: InjectionKey<string> = Symbol("astroaccess.popover.content-id");
</script>

<script setup lang="ts">
import { focusFirst, ownPart, ownTarget } from "../lib/dom";
import { computed, onMounted, onUnmounted, provide, useId, useTemplateRef, watch } from "vue";

const scope = "[data-popover]";

defineSlots<{ default?(): unknown }>();
const open = defineModel<boolean>("open", { default: false });

const root = useTemplateRef<HTMLDivElement>("root");
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);

provide(PopoverOpenKey, isOpen);

provide(PopoverContentIdKey, `${id}-content`);

watch(
  () => open.value,
  (value) => {
    if (value) focusFirst(ownPart(root.value, "[data-popover-content]", scope));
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
  if (ownTarget(event.target, event.currentTarget, "[data-popover-trigger]", scope))
    open.value = !open.value;
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    open.value = false;
    ownPart(root.value, "[data-popover-trigger]", scope)?.focus();
  }
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="relative inline-block"
    data-popover="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
