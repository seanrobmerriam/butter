<script setup lang="ts">
import { FileTree } from "@butterui/vue";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
];
</script>

<template>
  <FileTree
    :files="files"
    :defaultExpanded="['src', 'src/routes']"
    defaultSelected="src/routes/search.ts"
    class="max-w-xs"
  />
</template>
