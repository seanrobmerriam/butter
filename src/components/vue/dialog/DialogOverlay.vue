<script setup lang="ts">
import { DialogOpenKey } from "./Dialog.vue";
import { computed, inject } from "vue";

const closed = computed(() => false);
const open = inject(DialogOpenKey, closed);
</script>

<template>
  <div
    class="fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-opacity"
    :class="open ? null : 'hidden'"
    data-dialog-overlay="true"
    :data-state="open ? 'open' : 'closed'"
    aria-hidden="true"
  ></div>
</template>
