<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface SheetIds {
  content: string;
  title: string;
  description: string;
}

export interface SheetProps {
  /** Milliseconds the panel takes to slide in and out. */
  duration?: number;
}

export const SheetOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.sheet.open");
export const SheetIdsKey: InjectionKey<SheetIds> = Symbol("astroaccess.sheet.ids");
export const SheetDurationKey: InjectionKey<ComputedRef<number>> = Symbol(
  "astroaccess.sheet.duration",
);
</script>

<script setup lang="ts">
import {
  activeElement,
  focusFirst,
  inOwnModal,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
import { computed, onUnmounted, provide, shallowRef, useId, useTemplateRef, watch } from "vue";

const scope = "[data-sheet]";

const { duration = 500 } = defineProps<SheetProps>();
defineSlots<{ default?(): unknown }>();
const open = defineModel<boolean>("open", { default: false });

const root = useTemplateRef<HTMLDivElement>("root");
const returnFocus = shallowRef<HTMLElement | null>(null);
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);
const slideDuration = computed(() => duration);

provide(SheetOpenKey, isOpen);

provide(SheetDurationKey, slideDuration);

provide(SheetIdsKey, {
  content: `${id}-content`,
  title: `${id}-title`,
  description: `${id}-description`,
});

watch(
  () => open.value,
  (value) => {
    if (value) {
      returnFocus.value = activeElement();
      lockScroll();
      focusFirst(ownPart(root.value, "[data-sheet-content]", scope));
    } else {
      unlockScroll();
      returnFocus.value?.focus();
      returnFocus.value = null;
    }
  },
  { flush: "post" },
);

onUnmounted(() => {
  if (open.value) unlockScroll();
});

function onClick(event: MouseEvent) {
  const target = event.target;
  const self = event.currentTarget;
  if (ownTarget(target, self, "[data-sheet-trigger]", scope)) open.value = true;
  else if (
    ownTarget(target, self, "[data-sheet-close]", scope) ||
    ownTarget(target, self, "[data-sheet-overlay]", scope)
  )
    open.value = false;
}

function onKeydown(event: KeyboardEvent) {
  if (
    event.key === "Escape" &&
    open.value &&
    inOwnModal(event.target, ownPart(root.value, "[data-sheet-content]", scope))
  ) {
    open.value = false;
  }
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    data-sheet="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
