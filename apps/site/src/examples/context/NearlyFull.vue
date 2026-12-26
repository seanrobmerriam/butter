<script setup lang="ts">
import { Context } from "@butterui/vue";
</script>

<template>
  <div class="flex gap-4">
    <Context :used="168000" :max="200000" />
    <Context :used="194000" :max="200000" />
  </div>
</template>
