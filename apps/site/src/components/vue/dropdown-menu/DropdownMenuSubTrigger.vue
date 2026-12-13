<script setup lang="ts">
import { itemBase, subTriggerOpen } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub.vue";
import { computed, inject } from "vue";

export interface DropdownMenuSubTriggerProps {
  disabled?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

const { disabled = false, inset = false } = defineProps<DropdownMenuSubTriggerProps>();
defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(DropdownMenuSubOpenKey, closed);
const contentId = inject(DropdownMenuSubContentIdKey, undefined);
</script>

<template>
  <button
    type="button"
    role="menuitem"
    :disabled="disabled"
    tabindex="-1"
    aria-haspopup="menu"
    :aria-expanded="open ? 'true' : 'false'"
    :aria-controls="contentId"
    data-menu-item="true"
    data-menu-sub-trigger="true"
    :data-state="open ? 'open' : 'closed'"
    :data-disabled="disabled ? '' : undefined"
    :class="[itemBase, subTriggerOpen, inset ? 'pl-8' : null]"
  >
    <slot />
    <svg
      class="ml-auto size-4"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  </button>
</template>
