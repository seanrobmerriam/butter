<script setup lang="ts">
import { Combobox } from "@/components/vue";

const groups = [
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
];
</script>

<template>
  <Combobox
    :groups="groups"
    name="framework"
    placeholder="Pick a framework"
    clearable
  />
</template>
