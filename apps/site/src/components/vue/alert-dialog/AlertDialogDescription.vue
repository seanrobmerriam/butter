<script setup lang="ts">
import { AlertDialogIdsKey } from "./AlertDialog.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(AlertDialogIdsKey, undefined);
</script>

<template>
  <div
    :id="ids?.description"
    class="text-sm text-muted-foreground"
    data-alert-dialog-description="true"
  >
    <slot />
  </div>
</template>
