<script setup lang="ts">
import { Button, Toaster } from "@/components/vue";
import { toast } from "@/components/vue/toast/toast";
</script>

<template>
  <Button @click="toast.success('Event created')">Show toast</Button>
  <Toaster position="bottom-right" :max="5" />
</template>
