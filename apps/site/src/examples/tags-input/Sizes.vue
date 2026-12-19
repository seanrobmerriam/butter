<script setup lang="ts">
import { TagsInput } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <TagsInput size="xs" :defaultValue="['small']" aria-label="Extra small" />
    <TagsInput :defaultValue="['default']" aria-label="Default" />
    <TagsInput size="xl" :defaultValue="['large']" aria-label="Extra large" />
  </div>
</template>
