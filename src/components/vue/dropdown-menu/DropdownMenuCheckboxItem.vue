<script setup lang="ts">
import { indicatorItemBase } from "../lib/menu-styles";

export interface DropdownMenuCheckboxItemProps {
  disabled?: boolean;
}

const { disabled = false } = defineProps<DropdownMenuCheckboxItemProps>();
defineSlots<{ default?(): unknown }>();
const checked = defineModel<boolean>("checked", { default: false });
</script>

<template>
  <button
    type="button"
    role="menuitemcheckbox"
    :aria-checked="checked ? 'true' : 'false'"
    :disabled="disabled"
    tabindex="-1"
    data-menu-item="true"
    data-menu-checkbox-item="true"
    :data-checked="checked ? 'true' : 'false'"
    :data-disabled="disabled ? '' : undefined"
    :class="indicatorItemBase"
    @click="checked = !checked"
  >
    <span class="absolute left-2 flex size-3.5 items-center justify-center">
      <svg
        v-if="checked"
        class="size-4"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
    <slot />
  </button>
</template>
