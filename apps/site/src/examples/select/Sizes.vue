<script setup lang="ts">
import { Select } from "@butterui/vue";

const options = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-3">
    <Select
      :options="options"
      size="xs"
      placeholder="Extra small"
      aria-label="Extra small"
    />
    <Select :options="options" placeholder="Default" aria-label="Default" />
    <Select
      :options="options"
      size="xl"
      placeholder="Extra large"
      aria-label="Extra large"
    />
  </div>
</template>
