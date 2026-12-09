<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface HoverCardProps {
  /** Milliseconds the pointer or focus rests on the trigger before the card opens. */
  openDelay?: number;
  /** Milliseconds after the pointer or focus leaves before the card closes. */
  closeDelay?: number;
}

export const HoverCardOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.hover-card.open",
);
export const HoverCardContentIdKey: InjectionKey<string> = Symbol(
  "astroaccess.hover-card.content-id",
);
</script>

<script setup lang="ts">
import { computed, onUnmounted, provide, ref, shallowRef, useId } from "vue";

const { openDelay = 200, closeDelay = 300 } = defineProps<HoverCardProps>();
defineSlots<{ default?(): unknown }>();

const open = ref(false);
const timer = shallowRef<ReturnType<typeof setTimeout> | null>(null);
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);

provide(HoverCardOpenKey, isOpen);

provide(HoverCardContentIdKey, `${id}-content`);

function clearTimer() {
  if (timer.value !== null) clearTimeout(timer.value);
  timer.value = null;
}

function show() {
  clearTimer();
  timer.value = setTimeout(() => {
    open.value = true;
  }, openDelay);
}

function hide() {
  clearTimer();
  timer.value = setTimeout(() => {
    open.value = false;
  }, closeDelay);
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
    data-hover-card="true"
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
