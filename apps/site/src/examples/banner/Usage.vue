<script setup lang="ts">
import { Banner, Button } from "@/components/vue";
</script>

<template>
  <Banner dismissible storageKey="launch-2026" variant="muted">
    Butter UI 1.0 is here.
    <template #actions>
      <Button size="sm" variant="link" href="/blog/launch">Read the announcement</Button>
    </template>
  </Banner>
</template>
