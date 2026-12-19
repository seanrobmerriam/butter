<script setup lang="ts">
import { Input } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <Input size="xs" placeholder="Extra small" />
    <Input size="sm" placeholder="Small" />
    <Input placeholder="Default" />
    <Input size="lg" placeholder="Large" />
    <Input size="xl" placeholder="Extra large" />
  </div>
</template>
