<script setup lang="ts">
import { Button, Plan, PlanStep } from "@butterui/vue";
</script>

<template>
  <Plan
    title="Move sessions to Redis"
    description="Sessions live in memory now, so a restart signs everyone out."
    class="max-w-md"
  >
    <PlanStep>Add a Redis client and its settings</PlanStep>
    <PlanStep>Write sessions to both stores for a day</PlanStep>
    <PlanStep>Read from Redis, then remove the old store</PlanStep>
    <template #actions>
      <Button variant="ghost" size="sm">Edit</Button>
      <Button size="sm">Start</Button>
    </template>
  </Plan>
</template>
