<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface DialogIds {
  content: string;
  title: string;
  description: string;
}

export const DialogOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol("astroaccess.dialog.open");
export const DialogIdsKey: InjectionKey<DialogIds> = Symbol("astroaccess.dialog.ids");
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

const scope = "[data-dialog]";

defineSlots<{ default?(): unknown }>();
const open = defineModel<boolean>("open", { default: false });

const root = useTemplateRef<HTMLDivElement>("root");
const returnFocus = shallowRef<HTMLElement | null>(null);
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);

provide(DialogOpenKey, isOpen);

provide(DialogIdsKey, {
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
      focusFirst(ownPart(root.value, "[data-dialog-content]", scope));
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
  if (ownTarget(target, self, "[data-dialog-trigger]", scope)) open.value = true;
  else if (
    ownTarget(target, self, "[data-dialog-close]", scope) ||
    ownTarget(target, self, "[data-dialog-overlay]", scope)
  )
    open.value = false;
}

function onKeydown(event: KeyboardEvent) {
  if (
    event.key === "Escape" &&
    open.value &&
    inOwnModal(event.target, ownPart(root.value, "[data-dialog-content]", scope))
  ) {
    open.value = false;
  }
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    data-dialog="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
