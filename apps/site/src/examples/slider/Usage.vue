<script setup lang="ts">
import { Slider } from "@butterui/vue";
</script>

<template>
  <Slider :defaultValue="[50]" :max="100" :step="1" aria-label="Volume" />
  <Slider
    :defaultValue="[20, 80]"
    name="price"
    aria-label="Price range"
    :thumbLabels="['Minimum price', 'Maximum price']"
  />
</template>
