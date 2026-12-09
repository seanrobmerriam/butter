<script setup lang="ts">
import { clickTarget } from "../lib/dom";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(CollapsibleOpenKey, closed);
const contentId = inject(CollapsibleContentIdKey, undefined);

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Enter" || event.key === " ") event.preventDefault();
  if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
}
</script>

<template>
  <span
    class="cursor-pointer"
    data-collapsible-trigger="true"
    :data-state="open ? 'open' : 'closed'"
    role="button"
    tabindex="0"
    :aria-expanded="open ? 'true' : 'false'"
    :aria-controls="contentId"
    @keydown="onKeydown"
  >
    <slot />
  </span>
</template>
