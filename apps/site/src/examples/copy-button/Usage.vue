<script setup lang="ts">
import { CopyButton } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm">
    <span>pnpm add @butterui/react</span>
    <CopyButton text="pnpm add @butterui/react" label="Copy command" />
  </div>
</template>
