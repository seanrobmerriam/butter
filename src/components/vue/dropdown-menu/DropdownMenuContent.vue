<script setup lang="ts">
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu.vue";
import { computed, inject } from "vue";

export interface DropdownMenuContentProps {
  align?: FloatingAlign;
  side?: "bottom" | "left" | "right";
}

const { align = "end", side = "bottom" } = defineProps<DropdownMenuContentProps>();
defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(DropdownMenuOpenKey, closed);
const id = inject(DropdownMenuContentIdKey, undefined);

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
    :id="id"
    role="menu"
    tabindex="-1"
    class="m-1"
    :class="[contentBase, floatingClasses(side, align), open ? null : 'hidden']"
    data-menu-content="true"
    :data-side="side"
    :data-align="align"
    :data-state="open ? 'open' : 'closed'"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>
