<script setup lang="ts">
import { Context } from "@butterui/vue";

const usage = [
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
];
</script>

<template>
  <Context :used="84000" :max="200000" :usage="usage" :cost="0.314" />
</template>
