<script setup lang="ts">
import { Terminal } from "@butterui/vue";

const output = [
  "\u001b[1mvite\u001b[22m building for production...",
  "\u001b[32m✓\u001b[39m 214 modules transformed.",
  "dist/index.html   \u001b[2m0.46 kB\u001b[22m",
  "dist/app.js      \u001b[36m142.10 kB\u001b[39m",
  "\u001b[33mwarning:\u001b[39m 1 chunk is larger than 100 kB",
  "\u001b[32mbuilt in 1.84s\u001b[39m",
].join("\n");
</script>

<template>
  <Terminal title="pnpm build" :output="output" class="max-w-lg" />
</template>
