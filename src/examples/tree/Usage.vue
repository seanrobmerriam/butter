<script setup lang="ts">
import { Tree } from "@/components/vue";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
];
</script>

<template>
  <Tree :nodes="nodes" label="Files" :defaultExpanded="['src']" />
</template>
