<script setup lang="ts">
import { Tool } from "@butterui/vue";

const input = JSON.stringify({ city: "Lisbon", days: 2 });
const output = JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
]);
</script>

<template>
  <Tool
    name="get_forecast"
    status="complete"
    :input="input"
    :output="output"
    defaultOpen
    class="max-w-lg"
  />
</template>
