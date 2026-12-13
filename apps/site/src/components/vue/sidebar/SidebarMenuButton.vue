<script setup lang="ts">
import type { IntrinsicElementAttributes } from "vue";

export interface SidebarMenuButtonProps {
  /** Renders the button as a link. */
  href?: string;
  isActive?: boolean;
  type?: "button" | "submit" | "reset";
}

const {
  href = undefined,
  isActive = false,
  type = "button",
} = defineProps<
  SidebarMenuButtonProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["a"] & IntrinsicElementAttributes["button"],
      "href" | "isActive" | "type"
    >
>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="(href ? 'a' : 'button') === 'a' ? href : undefined"
    :type="href ? undefined : type"
    class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring [&amp;_svg]:size-4 [&amp;_svg]:shrink-0"
    :class="isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : null"
    data-sidebar-menu-button="true"
    :data-active="isActive ? 'true' : undefined"
    :aria-current="isActive && href ? 'page' : undefined"
  >
    <slot />
  </component>
</template>
