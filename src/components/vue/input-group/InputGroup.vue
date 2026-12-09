<script setup lang="ts">
export type InputGroupLayout = "inline" | "block";

export interface InputGroupProps {
  /** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
  layout?: InputGroupLayout;
}

const { layout = "inline" } = defineProps<InputGroupProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="relative flex min-w-0 rounded-md border border-input bg-background"
    :class="layout === 'inline' ? 'flex-row items-stretch' : 'flex-col'"
    data-input-group="true"
    :data-layout="layout"
    data-uf-7301953d=""
  >
    <slot />
  </div>
</template>

<style src="./InputGroup.uf.tsx.css"></style>
