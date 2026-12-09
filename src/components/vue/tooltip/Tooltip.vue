<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export const TooltipOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.tooltip.open",
);
export const TooltipContentIdKey: InjectionKey<string> = Symbol("astroaccess.tooltip.content-id");
</script>

<script setup lang="ts">
import { computed, onUnmounted, provide, ref, shallowRef, useId } from "vue";

defineSlots<{ default?(): unknown }>();

const open = ref(false);
const timer = shallowRef<ReturnType<typeof setTimeout> | null>(null);
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);

provide(TooltipOpenKey, isOpen);

provide(TooltipContentIdKey, `${id}-content`);

function clearTimer() {
  if (timer.value !== null) clearTimeout(timer.value);
  timer.value = null;
}

function show() {
  clearTimer();
  timer.value = setTimeout(() => {
    open.value = true;
  }, 0);
}

function hide() {
  clearTimer();
  timer.value = setTimeout(() => {
    open.value = false;
  }, 0);
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    clearTimer();
    open.value = false;
  }
}

onUnmounted(() => clearTimer());
</script>

<template>
  <div
    role="presentation"
    class="relative inline-block"
    data-tooltip="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @mouseenter="show()"
    @mouseleave="hide()"
    @focusin="show()"
    @focusout="hide()"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
