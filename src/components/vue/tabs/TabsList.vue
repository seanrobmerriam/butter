<script setup lang="ts">
import { TabsContextKey } from "./Tabs.vue";
import { moveTabFocus } from "./keys";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const tabs = inject(TabsContextKey, undefined);
const vertical = tabs?.orientation === "vertical";

function onKeydown(event: KeyboardEvent) {
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key))
    event.preventDefault();
  moveTabFocus(event.currentTarget, event.key);
}
</script>

<template>
  <div
    role="tablist"
    tabindex="-1"
    :aria-orientation="vertical ? 'vertical' : 'horizontal'"
    class="relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1"
    :class="vertical ? 'flex-col h-auto w-full' : 'w-fit h-10 items-center justify-center'"
    data-tabs-list="true"
    :data-orientation="tabs?.orientation"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>
