<script setup lang="ts">
import { Table } from "@/components/vue";

const columns = [
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
];
const rows = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];
</script>

<template>
  <Table
    :columns="columns"
    :rows="rows"
    rowKey="invoice"
    caption="Recent invoices"
  />
</template>
