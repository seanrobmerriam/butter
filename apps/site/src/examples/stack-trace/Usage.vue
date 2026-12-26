<script setup lang="ts">
import { StackTrace } from "@butterui/vue";

const trace = [
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\n");
</script>

<template>
  <StackTrace :trace="trace" defaultOpen class="max-w-xl" />
</template>
