<script setup lang="ts">
import { StackTrace } from "@butterui/vue";

const trace = [
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\n");
</script>

<template>
  <StackTrace
    :trace="trace"
    fileUrl="vscode://file/{file}:{line}:{column}"
    defaultOpen
    class="max-w-xl"
  />
</template>
