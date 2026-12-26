<script setup lang="ts">
import { Confirmation, Tool } from "@butterui/vue";

const input = JSON.stringify({ to: "team@example.com", subject: "Release notes" });
</script>

<template>
  <Tool
    name="send_email"
    status="waiting"
    :input="input"
    defaultOpen
    class="max-w-lg"
  >
    <Confirmation title="Send this email?" approveLabel="Send" />
  </Tool>
</template>
