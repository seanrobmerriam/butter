<script setup lang="ts">
import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(DropdownMenuSubOpenKey, closed);
const id = inject(DropdownMenuSubContentIdKey, undefined);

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
    data-menu-sub-content="true"
    :data-state="open ? 'open' : 'closed'"
    :class="[subContentBase, open ? null : 'hidden']"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>
