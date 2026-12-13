<script setup lang="ts">
import { Pagination } from "@/components/vue";
</script>

<template>
  <Pagination :total="12" :siblings="1" href="/blog?page={page}" />
</template>
