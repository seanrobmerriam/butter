<script setup lang="ts">
import { ImageCompare } from "@butterui/vue";
</script>

<template>
  <ImageCompare
    before="/examples/kitchen-before.svg"
    after="/examples/kitchen-after.svg"
    beforeAlt="Kitchen before the remodel"
    afterAlt="Kitchen after the remodel"
    beforeLabel="Before"
    afterLabel="After"
    :defaultPosition="40"
  />
</template>
