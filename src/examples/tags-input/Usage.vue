<script setup lang="ts">
import { TagsInput } from "@/components/vue";
</script>

<template>
  <TagsInput name="tags" :defaultValue="['design', 'ui']" :max="5" />
</template>
