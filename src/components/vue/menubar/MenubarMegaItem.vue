<script setup lang="ts">
import { clickTarget } from "../lib/dom";
import type { IntrinsicElementAttributes } from "vue";

export interface MenubarMegaItemProps {
  title: string;
  description?: string;
  /** Links the item, unless it's disabled. */
  href?: string;
  disabled?: boolean;
  variant?: "default" | "simple";
}

const {
  title,
  description = undefined,
  href = undefined,
  disabled = false,
  variant = "default",
} = defineProps<
  MenubarMegaItemProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["a"] & IntrinsicElementAttributes["div"],
      "title" | "description" | "href" | "disabled" | "variant"
    >
>();
const slots = defineSlots<{ default?(): unknown; leftIcon?(): unknown }>();
</script>

<template>
  <component
    :is="href && !disabled ? 'a' : 'div'"
    :href="(href && !disabled ? 'a' : 'div') === 'a' ? href && !disabled ? href : undefined : undefined"
    role="menuitem"
    tabindex="-1"
    data-menu-item="true"
    data-menu-mega-item="true"
    :data-disabled="disabled ? '' : undefined"
    class="focus:bg-accent focus:text-accent-foreground hover:bg-accent/50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0"
    :class="variant === 'simple'
      ? 'flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors'
      : 'flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors'"
    @keydown="(event) => {
    	if (event.key === 'Enter' || event.key === ' ') event.preventDefault();
    	if (event.key === 'Enter' || event.key === ' ') clickTarget(event.currentTarget);
    }"
  >
    <span
      v-if="slots.leftIcon"
      class="inline-flex items-center justify-center text-foreground size-4 [&amp;_svg]:size-4"
      :class="variant === 'simple' ? null : 'mb-1'"
    >
      <slot name="leftIcon" />
    </span>
    <span class="min-w-0" :class="variant === 'simple' ? 'flex-1' : null">
      <span class="block font-medium leading-none text-sm">{{ title }}</span>
      <span
        v-if="description"
        class="mt-1 block text-sm leading-[1.45] text-muted-foreground"
      >{{ description }}</span>
    </span>
    <slot />
  </component>
</template>
