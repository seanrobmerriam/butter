<script setup lang="ts">
import { Banner } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full flex-col gap-2">
    <Banner variant="default">New: dark mode for every component.</Banner>
    <Banner variant="muted">Docs moved to a new address.</Banner>
    <Banner variant="dark">Black Friday: 40% off Pro.</Banner>
    <Banner variant="outline">Scheduled maintenance on Sunday.</Banner>
    <Banner variant="warning">Your trial ends in 3 days.</Banner>
    <Banner variant="info-solid">Version 2.0 is out.</Banner>
  </div>
</template>
