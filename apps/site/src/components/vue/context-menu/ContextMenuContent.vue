<script setup lang="ts">
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import {
  ContextMenuOpenKey,
  type ContextMenuPosition,
  ContextMenuPositionKey,
} from "./ContextMenu.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(ContextMenuOpenKey, closed);
const origin = computed((): ContextMenuPosition => ({ x: 0, y: 0 }));
const position = inject(ContextMenuPositionKey, origin);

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
    role="menu"
    tabindex="-1"
    class="fixed"
    :class="[contentBase, open ? null : 'hidden']"
    :style="{ left: `${position.x}px`, top: `${position.y}px` }"
    data-menu-content="true"
    :data-state="open ? 'open' : 'closed'"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>
