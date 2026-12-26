<script setup lang="ts">
import { Tool } from "@butterui/vue";

const input = JSON.stringify({ city: "Lisbn" });
</script>

<template>
  <Tool
    name="get_forecast"
    status="error"
    :input="input"
    error="No city called Lisbn."
    defaultOpen
    class="max-w-lg"
  />
</template>
