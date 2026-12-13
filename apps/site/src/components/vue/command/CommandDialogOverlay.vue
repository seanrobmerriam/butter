<script setup lang="ts">
import { CommandDialogOpenKey } from "./CommandDialog.vue";
import { computed, inject } from "vue";

const closed = computed(() => false);
const open = inject(CommandDialogOpenKey, closed);
</script>

<template>
  <div
    class="fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm"
    :class="open ? null : 'hidden'"
    data-command-dialog-overlay="true"
    :data-state="open ? 'open' : 'closed'"
    aria-hidden="true"
  ></div>
</template>
