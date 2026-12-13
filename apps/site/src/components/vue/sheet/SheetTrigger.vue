<script setup lang="ts">
import { clickTarget } from "../lib/dom";
import { SheetIdsKey, SheetOpenKey } from "./Sheet.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(SheetOpenKey, closed);
const ids = inject(SheetIdsKey, undefined);

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Enter" || event.key === " ") event.preventDefault();
  if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
}
</script>

<template>
  <span
    data-sheet-trigger="true"
    class="inline-block cursor-pointer"
    role="button"
    tabindex="0"
    aria-haspopup="dialog"
    :aria-expanded="open ? 'true' : 'false'"
    :aria-controls="ids?.content"
    @keydown="onKeydown"
  >
    <slot />
  </span>
</template>
