<script setup lang="ts">
import { SheetIdsKey } from "./Sheet.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(SheetIdsKey, undefined);
</script>

<template>
  <p :id="ids?.description" class="text-sm text-muted-foreground" data-sheet-description="true">
    <slot />
  </p>
</template>
