<script setup lang="ts">
import { InlineCitation } from "@butterui/vue";

const sources = [
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
];
</script>

<template>
  <p class="max-w-md text-sm leading-relaxed">
    <InlineCitation :sources="sources">
      One bee can visit a hundred flowers before it goes home.
    </InlineCitation>
    A colony makes thousands of those trips a day.
  </p>
</template>
