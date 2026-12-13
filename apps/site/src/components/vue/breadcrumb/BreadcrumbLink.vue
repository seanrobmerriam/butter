<script setup lang="ts">
export interface BreadcrumbLinkProps {
  href: string;
}

const { href } = defineProps<BreadcrumbLinkProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <a :href="href" class="transition-colors hover:text-foreground">
    <slot />
  </a>
</template>
