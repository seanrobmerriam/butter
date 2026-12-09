<script setup lang="ts">
import { type CommandState, CommandStateKey } from "./Command.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const empty = computed((): CommandState => ({ query: "", active: "", matches: 1 }));
const state = inject(CommandStateKey, empty);
</script>

<template>
  <div
    class="py-6 text-center text-sm text-muted-foreground"
    :class="state.matches > 0 ? 'hidden' : null"
    data-command-empty="true"
  >
    <slot>No results found.</slot>
  </div>
</template>
