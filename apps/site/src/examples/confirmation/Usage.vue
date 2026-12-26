<script setup lang="ts">
import { Confirmation } from "@butterui/vue";
</script>

<template>
  <Confirmation
    title="Run this command?"
    description="It installs a package in your project."
    class="max-w-md"
  >
    <code class="block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
      pnpm add date-fns
    </code>
  </Confirmation>
</template>
