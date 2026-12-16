<script setup lang="ts">
import { Button, Toaster } from "@butterui/vue";
import { toast } from "@butterui/vue/toast";
</script>

<template>
  <Button @click="toast.success('Event created')">Show toast</Button>
  <Toaster position="bottom-right" :max="5" />
</template>
