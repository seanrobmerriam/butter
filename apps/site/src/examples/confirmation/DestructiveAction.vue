<script setup lang="ts">
import { Confirmation } from "@butterui/vue";
</script>

<template>
  <Confirmation
    title="Delete 14 files from the staging bucket?"
    approveLabel="Delete files"
    approvedMessage="Files deleted"
    rejectedMessage="Files kept"
    destructive
    class="max-w-md"
  />
</template>
