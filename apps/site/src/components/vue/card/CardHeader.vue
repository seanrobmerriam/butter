<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 has-[data-slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 [&amp;>[data-slot=card-action]]:self-center [[data-size=sm]_&amp;]:p-4"
    data-slot="card-header"
  >
    <slot />
  </div>
</template>
