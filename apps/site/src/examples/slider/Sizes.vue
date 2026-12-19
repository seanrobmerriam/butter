<script setup lang="ts">
import { Slider } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <Slider :defaultValue="[30]" size="xs" aria-label="Extra small" />
    <Slider :defaultValue="[50]" aria-label="Default" />
    <Slider :defaultValue="[70]" size="xl" aria-label="Extra large" />
  </div>
</template>
