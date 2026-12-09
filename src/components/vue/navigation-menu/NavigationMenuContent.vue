<script setup lang="ts">
import { NavigationMenuActiveKey } from "./NavigationMenu.vue";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem.vue";
import { computed, inject } from "vue";

export type NavigationMenuContentAlign = "start" | "center" | "end";

export interface NavigationMenuContentProps {
  align?: NavigationMenuContentAlign;
}

const alignClasses: Record<NavigationMenuContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

const { align = "start" } = defineProps<NavigationMenuContentProps>();
defineSlots<{ default?(): unknown }>();

const none = computed((): string | null => null);
const active = inject(NavigationMenuActiveKey, none);
const item = inject(NavigationMenuItemIdKey, "");
const open = computed(() => active.value !== null && active.value === item);
</script>

<template>
  <div
    :id="`${item}-content`"
    class="absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md"
    :class="[alignClasses[align], open ? null : 'hidden']"
    data-navigation-menu-content="true"
    :data-state="open ? 'open' : 'closed'"
  >
    <slot />
  </div>
</template>
