<script setup lang="ts">
import { computed, ref } from "vue";
import { Card, Checkbox, Progress } from "@/components/vue";

const items = ref([
  { name: "Hiking boots", packed: true },
  { name: "Water bottle", packed: true },
  { name: "Rain jacket", packed: true },
  { name: "Camera", packed: false },
  { name: "Trail snacks", packed: false },
]);
const packed = computed(() => items.value.filter(item => item.packed).length);
</script>

<template>
  <Card class="w-full max-w-[286px] p-6">
    <h2 class="flex items-center justify-between text-lg font-semibold tracking-tight">
      Packing list
      <span aria-live="polite" class="text-sm font-normal text-muted-foreground">{{ packed }} of {{ items.length }}</span>
    </h2>
    <Progress aria-label="Items packed" :max="items.length" :value="packed" class="mt-3 mb-5 h-2!" />
    <ul class="space-y-4">
      <li v-for="item in items" :key="item.name">
        <label class="flex cursor-pointer items-center gap-3 text-sm">
          <Checkbox v-model:checked="item.packed" />
          <span :class="{ 'line-through text-muted-foreground': item.packed }">{{ item.name }}</span>
        </label>
      </li>
    </ul>
  </Card>
</template>
