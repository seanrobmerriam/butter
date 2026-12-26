<script setup lang="ts">
import { Badge, ChainOfThought, ChainOfThoughtStep } from "@butterui/vue";
import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <ChainOfThought defaultOpen class="max-w-md">
    <ChainOfThoughtStep
      :icon="Search01Icon"
      label="Searched for tide tables"
      description="Found 3 pages"
    >
      <div class="flex flex-wrap gap-1.5">
        <Badge variant="secondary">noaa.gov</Badge>
        <Badge variant="secondary">tide-forecast.com</Badge>
      </div>
    </ChainOfThoughtStep>
    <ChainOfThoughtStep label="Compared Saturday and Sunday" />
    <ChainOfThoughtStep status="running" label="Checking the wind" />
    <ChainOfThoughtStep status="pending" label="Pick a launch time" />
  </ChainOfThought>
</template>
