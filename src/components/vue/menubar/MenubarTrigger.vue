<script setup lang="ts">
import { MenubarActiveKey } from "./Menubar.vue";
import { MenubarMenuIdKey } from "./MenubarMenu.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const none = computed((): string | null => null);
const active = inject(MenubarActiveKey, none);
const menu = inject(MenubarMenuIdKey, "");
const open = computed(() => active.value !== null && active.value === menu);
</script>

<template>
  <button
    type="button"
    class="flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground"
    data-menubar-trigger="true"
    :data-menu-id="menu"
    :data-state="open ? 'open' : 'closed'"
    aria-haspopup="menu"
    :aria-expanded="open ? 'true' : 'false'"
    :aria-controls="`${menu}-content`"
  >
    <slot />
  </button>
</template>
