<script setup lang="ts">
import { Pagination } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-col gap-4">
    <Pagination :total="5" size="xs" href="#{page}" />
    <Pagination :total="5" size="lg" href="#{page}" />
  </div>
</template>
