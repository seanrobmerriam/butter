<script setup lang="ts">
import { TagsInput } from "@butterui/vue";
</script>

<template>
  <TagsInput
    name="tags"
    :defaultValue="['design', 'ui']"
    :max="5"
    aria-label="Tags"
  />
</template>
