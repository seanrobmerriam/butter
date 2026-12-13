<script setup lang="ts">
import { moveMenuFocus } from "../lib/menu";
import { MenubarActiveKey } from "./Menubar.vue";
import { MenubarMenuIdKey } from "./MenubarMenu.vue";
import { computed, inject } from "vue";

export type MenubarContentAlign = "start" | "center" | "end";

export interface MenubarContentProps {
  align?: MenubarContentAlign;
  /** Pixels between the trigger and the menu. */
  sideOffset?: number;
  /** `mega` is a wide panel of MenubarMegaItems. */
  variant?: "default" | "mega";
}

const alignClasses: Record<MenubarContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

const { align = "start", sideOffset = 4, variant = "default" } = defineProps<MenubarContentProps>();
defineSlots<{ default?(): unknown }>();

const none = computed((): string | null => null);
const active = inject(MenubarActiveKey, none);
const menu = inject(MenubarMenuIdKey, "");
const open = computed(() => active.value !== null && active.value === menu);

function onKeydown(event: KeyboardEvent) {
  if (
    event.key === "ArrowDown" ||
    event.key === "ArrowUp" ||
    event.key === "Home" ||
    event.key === "End"
  )
    event.preventDefault();
  moveMenuFocus(event.currentTarget, event.key, event.target);
}
</script>

<template>
  <div
    :id="`${menu}-content`"
    role="menu"
    tabindex="-1"
    class="absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
    :class="[variant === 'mega' ? 'min-w-[18rem]' : 'min-w-48', alignClasses[align], open ? null : 'hidden']"
    :style="{ 'margin-top': `${sideOffset}px` }"
    data-menu-content="true"
    :data-menu-id="menu"
    :data-menubar-variant="variant"
    :data-state="open ? 'open' : 'closed'"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>
