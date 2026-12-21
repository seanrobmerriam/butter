<script setup lang="ts">
import { Textarea } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <Textarea size="sm" :rows="2" placeholder="Small" />
    <Textarea size="lg" :rows="2" placeholder="Large" />
    <Textarea invalid :rows="2" placeholder="Invalid" />
  </div>
</template>
