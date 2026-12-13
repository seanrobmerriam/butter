<script setup lang="ts">
import {
  type DayState,
  dayClasses,
  dayOf,
  focusDay,
  monthGrid,
  monthOf,
  outsideBounds,
  shiftDate,
  todayISO,
  weekdayIndex,
  weekdays,
} from "./dates";
import { computed, ref, shallowRef, useTemplateRef, watch } from "vue";

export interface CalendarProps {
  /** "single" selects one date (`v-model:value`), "range" a pair (`v-model:from`, `v-model:to`). */
  mode?: "single" | "range";
  /** Number of months shown side by side (stacked on small screens) */
  months?: number;
  /** Earliest/latest selectable date, ISO format YYYY-MM-DD */
  min?: string;
  max?: string;
  /** First day of the week: 0 = Sunday, 1 = Monday */
  weekStartsOn?: 0 | 1;
  /** Locale for month and day names. */
  locale?: string;
  /**
   * Form field name. Single mode renders one hidden input; range mode
   * renders `<name>-from` and `<name>-to`.
   */
  name?: string;
}

const navButton =
  "absolute top-3 z-10 inline-flex size-7 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

const {
  mode = "single",
  months = 1,
  min = undefined,
  max = undefined,
  weekStartsOn = 1,
  locale = "en-US",
  name = undefined,
} = defineProps<CalendarProps>();
const value = defineModel<string>("value", { default: "" });
const from = defineModel<string>("from", { default: "" });
const to = defineModel<string>("to", { default: "" });

const root = useTemplateRef<HTMLDivElement>("root");
const today = shallowRef(todayISO());
const anchor = computed(() => (mode === "range" ? from.value : value.value) || today.value);
const viewMonth = ref("");
const focused = ref("");
const moved = ref(false);
const firstMonth = computed(() => viewMonth.value || monthOf(anchor.value));
const count = computed(() => Math.max(1, months));
const grid = computed(() =>
  Array.from({ length: count.value }, (_, offset) =>
    monthGrid(monthOf(firstMonth.value, offset), weekStartsOn, locale),
  ),
);
const headers = computed(() => weekdays(weekStartsOn, locale));
const focusTarget = computed(() => focused.value || anchor.value);
const canPrev = computed(() => !(min && shiftDate(firstMonth.value, -1) < min));
const canNext = computed(() => !(max && monthOf(firstMonth.value, count.value) > max));
const liveLabel = computed(() => grid.value.map((month) => month.label).join(" – "));

function dayState(iso: string): DayState {
  const start = mode === "range" ? from.value === iso : value.value === iso;
  const end = mode === "range" && to.value !== "" && to.value === iso;
  const inRange =
    mode === "range" && from.value !== "" && to.value !== "" && iso > from.value && iso < to.value;
  return {
    selected: start || end || inRange,
    start,
    end,
    inRange,
    today: iso === today.value,
    disabled: outsideBounds(iso, min, max),
    joinRight: mode === "range" && start && to.value !== "" && to.value !== iso,
    joinLeft: mode === "range" && end && from.value !== iso,
  };
}

watch(
  focused,
  (iso) => {
    if (moved.value) focusDay(root.value, iso);
    moved.value = false;
  },
  { flush: "post" },
);

function select(iso: string) {
  if (outsideBounds(iso, min, max)) return;
  if (mode === "single") value.value = value.value === iso ? "" : iso;
  else if (!from.value || to.value || iso < from.value) {
    from.value = iso;
    to.value = "";
  } else {
    to.value = iso;
  }
  focused.value = iso;
}

function onClick(event: MouseEvent) {
  const iso = dayOf(event.target);
  if (iso === null) return;
  // Picking a day of the next or previous month moves the view to it.
  if (count.value === 1 && monthOf(iso) !== firstMonth.value) viewMonth.value = monthOf(iso);
  select(iso);
}

function moveFocus(days: number, monthsBy = 0) {
  const next = shiftDate(focusTarget.value, days, monthsBy);
  if (outsideBounds(next, min, max)) return;
  // Shift the view only when focus leaves the visible months
  if (next < firstMonth.value) viewMonth.value = monthOf(next);
  else if (next >= monthOf(firstMonth.value, count.value))
    viewMonth.value = monthOf(next, -(count.value - 1));
  moved.value = true;
  focused.value = next;
}

function onKeydown(key: string) {
  const offset = weekdayIndex(focusTarget.value, weekStartsOn);
  if (key === "ArrowLeft") moveFocus(-1);
  else if (key === "ArrowRight") moveFocus(1);
  else if (key === "ArrowUp") moveFocus(-7);
  else if (key === "ArrowDown") moveFocus(7);
  else if (key === "PageUp") moveFocus(0, -1);
  else if (key === "PageDown") moveFocus(0, 1);
  else if (key === "Home") moveFocus(-offset);
  else if (key === "End") moveFocus(6 - offset);
  else if (key === "Enter" || key === " ") select(focusTarget.value);
}

function onKeydown_1(event: KeyboardEvent) {
  if (
    [
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      "Enter",
      " ",
    ].includes(event.key)
  )
    event.preventDefault();
  onKeydown(event.key);
}
</script>

<template>
  <div
    ref="root"
    class="relative w-fit rounded-lg border bg-background p-3"
    data-calendar="true"
    :data-mode="mode"
  >
    <button
      type="button"
      aria-label="Previous month"
      class="left-3"
      :class="navButton"
      :disabled="!canPrev"
      @click="viewMonth = monthOf(firstMonth, -1)"
    >
      <svg
        class="size-4"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
    <button
      type="button"
      aria-label="Next month"
      class="right-3"
      :class="navButton"
      :disabled="!canNext"
      @click="viewMonth = monthOf(firstMonth, 1)"
    >
      <svg
        class="size-4"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
    <span class="sr-only" aria-live="polite">{{ liveLabel }}</span>
    <div
      role="presentation"
      class="flex flex-col gap-6 sm:flex-row"
      data-calendar-months="true"
      @click="(event) => onClick(event)"
      @keydown="onKeydown_1"
    >
      <div v-for="month in grid" :key="month.key">
        <div
          class="flex h-7 items-center justify-center text-sm font-medium"
        >{{ month.label }}</div>
        <div role="grid" class="mt-3" :aria-label="month.label">
          <div role="row" class="flex">
            <div
              v-for="weekday in headers"
              :key="weekday.key"
              role="columnheader"
              :aria-label="weekday.long"
              class="flex size-8 items-center justify-center text-xs font-normal text-muted-foreground"
            >{{ weekday.short }}</div>
          </div>
          <div v-for="week in month.weeks" :key="week.key" role="row" class="flex">
            <button
              v-for="day in week.days"
              :key="day.iso"
              type="button"
              role="gridcell"
              :data-calendar-day="day.iso"
              :aria-label="day.label"
              :aria-selected="dayState(day.iso).selected ? 'true' : undefined"
              :disabled="dayState(day.iso).disabled || (day.outside && count > 1)"
              :tabindex="day.iso === focusTarget && !(day.outside && count > 1) ? 0 : -1"
              :class="dayClasses(dayState(day.iso), day.outside, count > 1)"
            >{{ day.day }}</button>
          </div>
        </div>
      </div>
    </div>
    <input
      v-if="name && mode === 'single'"
      type="hidden"
      :name="name"
      :value="value"
      data-calendar-input="true"
    />
    <input
      v-if="name && mode === 'range'"
      type="hidden"
      :name="`${name}-from`"
      :value="from"
      data-calendar-input-from="true"
    />
    <input
      v-if="name && mode === 'range'"
      type="hidden"
      :name="`${name}-to`"
      :value="to"
      data-calendar-input-to="true"
    />
  </div>
</template>
