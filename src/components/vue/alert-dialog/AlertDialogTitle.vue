<script setup lang="ts">
import { AlertDialogIdsKey } from "./AlertDialog.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(AlertDialogIdsKey, undefined);
</script>

<template>
  <h2 :id="ids?.title" class="text-lg font-semibold" data-alert-dialog-title="true">
    <slot />
  </h2>
</template>
