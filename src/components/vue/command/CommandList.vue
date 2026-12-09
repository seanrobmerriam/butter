<script setup lang="ts">
import { CommandIdKey } from "./Command.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const base = inject(CommandIdKey, "");
</script>

<template>
  <div
    :id="`${base}-list`"
    class="max-h-[300px] overflow-y-auto overflow-x-hidden"
    data-command-list="true"
    role="listbox"
    aria-label="Suggestions"
  >
    <slot />
  </div>
</template>
