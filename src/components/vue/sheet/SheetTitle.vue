<script setup lang="ts">
import { SheetIdsKey } from "./Sheet.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(SheetIdsKey, undefined);
</script>

<template>
  <h2 :id="ids?.title" class="text-lg font-semibold text-foreground" data-sheet-title="true">
    <slot />
  </h2>
</template>
