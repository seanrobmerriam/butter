<script setup lang="ts">
import { Table } from "@butterui/vue";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
];
const rows = [
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
];
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <Table :columns="columns" :rows="rows" size="xs" />
    <Table :columns="columns" :rows="rows" size="default" />
    <Table :columns="columns" :rows="rows" size="xl" />
  </div>
</template>
