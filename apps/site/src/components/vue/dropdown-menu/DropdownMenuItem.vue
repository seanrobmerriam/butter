<script setup lang="ts">
import { destructiveItem, itemBase } from "../lib/menu-styles";
import type { IntrinsicElementAttributes } from "vue";

export interface DropdownMenuItemProps {
  /** Renders the item as a link. */
  href?: string;
  disabled?: boolean;
  destructive?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

const {
  href = undefined,
  disabled = false,
  destructive = false,
  inset = false,
} = defineProps<
  DropdownMenuItemProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["a"] & IntrinsicElementAttributes["button"],
      "href" | "disabled" | "destructive" | "inset"
    >
>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="(href ? 'a' : 'button') === 'a' ? href : undefined"
    :type="href ? undefined : 'button'"
    :disabled="(href ? 'a' : 'button') === 'button' ? href ? undefined : disabled : undefined"
    :aria-disabled="href && disabled ? 'true' : undefined"
    role="menuitem"
    tabindex="-1"
    data-menu-item="true"
    :data-disabled="disabled ? '' : undefined"
    :class="[itemBase, destructive ? destructiveItem : null, inset ? 'pl-8' : null]"
  >
    <slot />
  </component>
</template>
