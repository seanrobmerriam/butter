<script setup lang="ts">
import { DialogIdsKey } from "./Dialog.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(DialogIdsKey, undefined);
</script>

<template>
  <div :id="ids?.description" class="text-sm text-muted-foreground" data-dialog-description="true">
    <slot />
  </div>
</template>
