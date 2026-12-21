<script setup lang="ts">
import { NumberInput } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <NumberInput size="xs" aria-label="Extra small" />
    <NumberInput aria-label="Default" />
    <NumberInput size="xl" aria-label="Extra large" />
  </div>
</template>
