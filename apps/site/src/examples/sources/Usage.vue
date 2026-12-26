<script setup lang="ts">
import { Sources } from "@butterui/vue";

const sources = [
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
];
</script>

<template>
  <Sources :sources="sources" defaultOpen class="max-w-md" />
</template>
