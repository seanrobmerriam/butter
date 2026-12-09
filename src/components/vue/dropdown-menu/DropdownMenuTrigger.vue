<script setup lang="ts">
import { clickTarget } from "../lib/dom";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(DropdownMenuOpenKey, closed);
const contentId = inject(DropdownMenuContentIdKey, undefined);

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")
    event.preventDefault();
  if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")
    clickTarget(event.currentTarget);
}
</script>

<template>
  <span
    role="button"
    tabindex="0"
    class="inline-flex cursor-pointer"
    data-menu-trigger="true"
    :data-state="open ? 'open' : 'closed'"
    aria-haspopup="menu"
    :aria-expanded="open ? 'true' : 'false'"
    :aria-controls="contentId"
    @keydown="onKeydown"
  >
    <slot />
  </span>
</template>
