<script setup lang="ts">
export interface TimelineItemData {
  title: string;
  /** The time as shown. */
  time?: string;
  /** The time as an ISO string, for the <time> element. */
  datetime?: string;
  description?: string;
  /** Marks the current step — fills the dot with the primary color */
  active?: boolean;
}

export interface TimelineProps {
  items: TimelineItemData[];
}

const { items } = defineProps<TimelineProps>();
defineSlots<{ item?(props: { item: TimelineItemData; index: number }): unknown }>();
</script>

<template>
  <ol class="flex flex-col" data-timeline="true">
    <li
      v-for="(item, index) in items"
      :key="index"
      class="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
      data-timeline-item="true"
      :data-active="item.active ? '' : undefined"
    >
      <span
        class="relative mt-1.5 size-[11px] shrink-0 rounded-full border-2"
        :class="item.active ? 'border-primary bg-primary' : 'border-border bg-background'"
        aria-hidden="true"
      ></span>
      <div class="flex min-w-0 flex-col gap-1">
        <slot name="item" :item="item" :index="index">
          <time
            v-if="item.time"
            class="text-xs text-muted-foreground"
            :datetime="item.datetime"
            data-timeline-time="true"
          >{{ item.time }}</time>
          <h3
            class="text-sm font-medium leading-snug"
            data-timeline-title="true"
          >{{ item.title }}</h3>
          <p
            v-if="item.description"
            class="text-sm text-muted-foreground"
            data-timeline-description="true"
          >{{ item.description }}</p>
        </slot>
      </div>
    </li>
  </ol>
</template>
