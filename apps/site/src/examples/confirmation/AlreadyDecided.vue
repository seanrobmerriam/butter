<script setup lang="ts">
import { Confirmation } from "@butterui/vue";
</script>

<template>
  <Confirmation
    title="Send the invoice to Acme?"
    decision="approved"
    approvedMessage="Invoice sent"
    class="max-w-md"
  />
</template>
