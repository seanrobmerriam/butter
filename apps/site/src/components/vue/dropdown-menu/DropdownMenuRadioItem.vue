<script setup lang="ts">
import { indicatorItemBase } from "../lib/menu-styles";
import { DropdownMenuRadioValueKey } from "./DropdownMenuRadioGroup.vue";
import { computed, inject } from "vue";

export interface DropdownMenuRadioItemProps {
  value: string;
  disabled?: boolean;
}

const { value, disabled = false } = defineProps<DropdownMenuRadioItemProps>();
defineSlots<{ default?(): unknown }>();

const none = computed(() => "");
const selected = inject(DropdownMenuRadioValueKey, none);
const checked = computed(() => selected.value === value);
</script>

<template>
  <button
    type="button"
    role="menuitemradio"
    :aria-checked="checked ? 'true' : 'false'"
    :disabled="disabled"
    tabindex="-1"
    data-menu-item="true"
    data-menu-radio-item="true"
    :data-value="value"
    :data-checked="checked ? 'true' : 'false'"
    :data-disabled="disabled ? '' : undefined"
    :class="indicatorItemBase"
  >
    <span class="absolute left-2 flex size-3.5 items-center justify-center">
      <svg v-if="checked" class="size-2 fill-current" aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
      </svg>
    </span>
    <slot />
  </button>
</template>
