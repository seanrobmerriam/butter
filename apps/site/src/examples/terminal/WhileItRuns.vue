<script setup lang="ts">
import { Terminal } from "@butterui/vue";
</script>

<template>
  <Terminal
    title="pnpm test"
    output="Running 48 tests..."
    streaming
    class="max-w-lg"
  />
</template>
