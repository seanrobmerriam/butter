<script setup lang="ts">
import { computed, shallowRef } from "vue";
import { Button, Calendar, Card, HugeIcon, Rating } from "@/components/vue";
import FavouriteIcon from "@hugeicons/core-free-icons/FavouriteIcon";
import Calendar03Icon from "@hugeicons/core-free-icons/Calendar03Icon";
import PackingList from "./PackingList.vue";

const saved = shallowRef(false);
const from = shallowRef("2027-06-15");
const to = shallowRef("2027-06-19");
const dates = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
const trip = computed(() => to.value
  ? dates.formatRange(new Date(from.value), new Date(to.value))
  : dates.format(new Date(from.value)) + " – Pick an end date");
</script>

<template>
  <section aria-label="Interactive trip planner demo"
    class="showcase mx-auto flex max-w-5xl flex-col items-center justify-center gap-6 px-4 min-[940px]:flex-row">
    <Calendar mode="range" v-model:from="from" v-model:to="to" class="panel calendar" />
    <Card class="panel order-first w-full max-w-[338px] overflow-hidden min-[940px]:order-none">
      <figure class="relative">
        <img src="/alpine.svg" width="680" height="396" alt="Sunlit peaks above a turquoise alpine lake" class="w-full" />
        <Button :iconOnly="true" pill variant="outline" class="absolute top-4 right-4"
          aria-label="Save Lake Braies" :aria-pressed="saved" @click="saved = !saved">
          <HugeIcon :icon="FavouriteIcon" :class="{ 'fill-rose-500 text-rose-500': saved }" />
        </Button>
        <figcaption class="p-5">
          <span class="flex items-center justify-between gap-2">
            <strong class="text-xl font-semibold tracking-tight">Lake Braies</strong>
            <span class="flex items-center gap-1 text-sm font-medium">
              <Rating :value="1" :max="1" label="Rated 4.9 out of 5" />4.9
            </span>
          </span>
          <span class="mt-0.5 block text-sm text-muted-foreground">Dolomites, Italy</span>
          <span aria-live="polite" class="mt-4 flex items-center gap-2 text-sm font-medium">
            <HugeIcon :icon="Calendar03Icon" size="sm" />{{ trip }}
          </span>
        </figcaption>
      </figure>
    </Card>
    <PackingList />
  </section>
</template>

<style scoped>
.showcase {
  --lotus-text-strong: #201f19;
  --lotus-background: white;
  --lotus-text-muted: #696964;
  --lotus-surface: #f2f1ec;
  color: var(--lotus-text-strong);
}
:global(html[data-theme="dark"]) .showcase {
  --lotus-text-strong: white;
  --lotus-background: #242422;
  --lotus-text-muted: #c4c3bb;
  --lotus-surface: #41413d;
}
.panel, .showcase :deep([data-slot="card"]) {
  border: 1px solid var(--lotus-border-muted);
  border-radius: 20px;
  box-shadow: 0 14px 32px -12px #412d091c, 0 3px 6px #412d0909;
}
.calendar { padding: 20px; }
.calendar :deep([role="row"]) > * { width: 35px; }
.calendar :deep(button) { border-color: var(--lotus-border-muted); }
.calendar :deep([aria-selected]), .showcase :deep(.bg-primary) {
  background: #fcd748;
  color: #201f19;
}
.calendar :deep([aria-selected].rounded-none) { background: #fff2b7; }
.showcase :deep([data-rating] .text-primary) { color: #f4ad2a; }
</style>
