<script setup lang="ts">
import { Banner, Button } from "@butterui/vue";
</script>

<template>
  <div class="relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]">
    <Banner floating align="end" dismissible variant="dark">
      We use cookies to keep you signed in.
      <template #actions>
        <Button size="sm" variant="secondary">OK</Button>
      </template>
    </Banner>
  </div>
</template>
