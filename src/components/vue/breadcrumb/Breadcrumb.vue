<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { ArrowRight01Icon } from "../icon/icons";

export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItemData[];
}

const { items } = defineProps<BreadcrumbProps>();
defineSlots<{
  item?(props: { item: BreadcrumbItemData; index: number; current: boolean }): unknown;
  separator?(): unknown;
}>();
</script>

<template>
  <nav aria-label="breadcrumb">
    <ol
      class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5"
    >
      <li v-for="(item, index) in items" :key="index" class="inline-flex items-center gap-1.5">
        <span v-if="index > 0" role="presentation" aria-hidden="true" class="[&amp;>svg]:size-3.5">
          <slot name="separator">
            <HugeIcon :icon="ArrowRight01Icon" />
          </slot>
        </span>
        <slot name="item" :item="item" :index="index" :current="index === items.length - 1">
          <span
            v-if="index === items.length - 1"
            role="link"
            aria-disabled="true"
            aria-current="page"
            class="font-normal text-foreground"
          >{{ item.label }}</span>
          <a
            v-else-if="item.href"
            :href="item.href"
            class="transition-colors hover:text-foreground"
          >{{ item.label }}</a>
          <span v-else>{{ item.label }}</span>
        </slot>
      </li>
    </ol>
  </nav>
</template>
