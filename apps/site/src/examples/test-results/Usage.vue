<script setup lang="ts">
import { TestResults } from "@butterui/vue";

const suites = [
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
];
</script>

<template>
  <TestResults :suites="suites" class="max-w-lg" />
</template>
