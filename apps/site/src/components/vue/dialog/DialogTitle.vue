<script setup lang="ts">
import { DialogIdsKey } from "./Dialog.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(DialogIdsKey, undefined);
</script>

<template>
  <h2
    :id="ids?.title"
    class="text-lg font-semibold leading-none tracking-tight"
    data-dialog-title="true"
  >
    <slot />
  </h2>
</template>
