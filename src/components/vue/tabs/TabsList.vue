<script setup lang="ts">
import { type TabsContext, TabsContextKey } from "./Tabs.vue";
import { moveTabFocus } from "./keys";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const alone = computed((): TabsContext | undefined => undefined);
const tabs = inject(TabsContextKey, alone);
const vertical = computed(() => tabs.value?.orientation === "vertical");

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
