<script setup lang="ts">
import { Select } from "@butterui/vue";

const groups = [
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
];
</script>

<template>
  <Select name="food" placeholder="Pick one" :groups="groups" class="max-w-xs" />
</template>
