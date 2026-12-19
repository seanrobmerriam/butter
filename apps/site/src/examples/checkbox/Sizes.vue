<script setup lang="ts">
import { Checkbox } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Checkbox size="xs" checked aria-label="Extra small" />
    <Checkbox size="sm" checked aria-label="Small" />
    <Checkbox checked aria-label="Default" />
    <Checkbox size="lg" checked aria-label="Large" />
    <Checkbox size="xl" checked aria-label="Extra large" />
  </div>
</template>
