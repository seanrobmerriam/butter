<script setup lang="ts">
import { ImageCompare } from "@/components/vue";
</script>

<template>
  <ImageCompare
    before="/examples/kitchen-before.svg"
    after="/examples/kitchen-after.svg"
    beforeAlt="Kitchen before the remodel"
    afterAlt="Kitchen after the remodel"
    :defaultPosition="40"
  />
</template>
