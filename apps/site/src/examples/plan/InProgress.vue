<script setup lang="ts">
import { Plan, PlanStep } from "@butterui/vue";
</script>

<template>
  <Plan title="Move sessions to Redis" class="max-w-md">
    <PlanStep status="complete">Add a Redis client and its settings</PlanStep>
    <PlanStep status="running">Write sessions to both stores for a day</PlanStep>
    <PlanStep>Read from Redis, then remove the old store</PlanStep>
  </Plan>
</template>
