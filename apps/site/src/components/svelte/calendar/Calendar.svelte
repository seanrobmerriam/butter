<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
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
</script>

<script lang="ts">
  import { untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "mode"
    | "months"
    | "min"
    | "max"
    | "weekStartsOn"
    | "locale"
    | "name"
    | "value"
    | "from"
    | "to"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    CalendarProps & {
      value?: string;
      from?: string;
      to?: string;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    mode = "single",
    months = 1,
    min,
    max,
    weekStartsOn = 1,
    locale = "en-US",
    name,
    value = $bindable(""),
    from = $bindable(""),
    to = $bindable(""),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let today = $state.raw(todayISO());
  const anchor = $derived((mode === "range" ? from : value) || today);
  let viewMonth = $state("");
  let focused = $state("");
  let moved = $state(false);
  const firstMonth = $derived(viewMonth || monthOf(anchor));
  const count = $derived(Math.max(1, months));
  const grid = $derived(
    Array.from({ length: count }, (_, offset) =>
      monthGrid(monthOf(firstMonth, offset), weekStartsOn, locale),
    ),
  );
  const headers = $derived(weekdays(weekStartsOn, locale));
  const focusTarget = $derived(focused || anchor);
  const canPrev = $derived(!(min && shiftDate(firstMonth, -1) < min));
  const canNext = $derived(!(max && monthOf(firstMonth, count) > max));
  const liveLabel = $derived(grid.map((month) => month.label).join(" – "));

  function dayState(iso: string): DayState {
    const start = mode === "range" ? from === iso : value === iso;
    const end = mode === "range" && to !== "" && to === iso;
    const inRange = mode === "range" && from !== "" && to !== "" && iso > from && iso < to;
    return {
      selected: start || end || inRange,
      start,
      end,
      inRange,
      today: iso === today,
      disabled: outsideBounds(iso, min, max),
      joinRight: mode === "range" && start && to !== "" && to !== iso,
      joinLeft: mode === "range" && end && from !== iso,
    };
  }

  let previousFocused = untrack(() => focused);
  $effect(() => {
    const iso = focused;
    if (Object.is(iso, previousFocused)) return;
    previousFocused = iso;
    untrack(() => {
      if (moved) focusDay(root, iso);
      moved = false;
    });
  });

  function select(iso: string) {
    if (outsideBounds(iso, min, max)) return;
    if (mode === "single") value = value === iso ? "" : iso;
    else if (!from || to || iso < from) {
      from = iso;
      to = "";
    } else {
      to = iso;
    }
    focused = iso;
  }

  function onClick(event: MouseEvent) {
    const iso = dayOf(event.target);
    if (iso === null) return;
    // Picking a day of the next or previous month moves the view to it.
    if (count === 1 && monthOf(iso) !== firstMonth) viewMonth = monthOf(iso);
    select(iso);
  }

  function moveFocus(days: number, monthsBy = 0) {
    const next = shiftDate(focusTarget, days, monthsBy);
    if (outsideBounds(next, min, max)) return;
    // Shift the view only when focus leaves the visible months
    if (next < firstMonth) viewMonth = monthOf(next);
    else if (next >= monthOf(firstMonth, count)) viewMonth = monthOf(next, -(count - 1));
    moved = true;
    focused = next;
  }

  function onKeydown(key: string) {
    const offset = weekdayIndex(focusTarget, weekStartsOn);
    if (key === "ArrowLeft") moveFocus(-1);
    else if (key === "ArrowRight") moveFocus(1);
    else if (key === "ArrowUp") moveFocus(-7);
    else if (key === "ArrowDown") moveFocus(7);
    else if (key === "PageUp") moveFocus(0, -1);
    else if (key === "PageDown") moveFocus(0, 1);
    else if (key === "Home") moveFocus(-offset);
    else if (key === "End") moveFocus(6 - offset);
    else if (key === "Enter" || key === " ") select(focusTarget);
  }
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  class={["relative w-fit rounded-lg border bg-background p-3", className]}
  data-calendar="true"
  data-mode={mode}
  {style}
  {...attributes}
>
  <button
    type="button"
    aria-label="Previous month"
    class={[navButton, "left-3"]}
    disabled={!canPrev}
    onclick={() => (viewMonth = monthOf(firstMonth, -1))}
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
  </button
  ><button
    type="button"
    aria-label="Next month"
    class={[navButton, "right-3"]}
    disabled={!canNext}
    onclick={() => (viewMonth = monthOf(firstMonth, 1))}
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
  </button
  ><span class="sr-only" aria-live="polite">{liveLabel}</span
  ><div
    role="presentation"
    class="flex flex-col gap-6 sm:flex-row"
    data-calendar-months="true"
    onclick={(event) => onClick(event)}
    onkeydown={(event) => {
    	if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", "Enter", " "].includes(event.key)) event.preventDefault();
    	onKeydown(event.key);
    }}
  >
    {#each grid as month (month.key)}
      <div>
        <div class="flex h-7 items-center justify-center text-sm font-medium">{month.label}</div
        ><div role="grid" class="mt-3" aria-label={month.label}>
          <div role="row" class="flex">
            {#each headers as weekday (weekday.key)}
              <div
                role="columnheader"
                aria-label={weekday.long}
                class="flex size-8 items-center justify-center text-xs font-normal text-muted-foreground"
              >{weekday.short}</div>
            {/each}
          </div
          >{#each month.weeks as week (week.key)}
            <div role="row" class="flex">
              {#each week.days as day (day.iso)}
                <button
                  type="button"
                  role="gridcell"
                  data-calendar-day={day.iso}
                  aria-label={day.label}
                  aria-selected={dayState(day.iso).selected ? "true" : undefined}
                  disabled={dayState(day.iso).disabled || (day.outside && count > 1)}
                  tabindex={day.iso === focusTarget && !(day.outside && count > 1) ? 0 : -1}
                  class={dayClasses(dayState(day.iso), day.outside, count > 1)}
                >{day.day}</button>
              {/each}
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div
  >{#if name && mode === "single"}
    <input type="hidden" {name} {...{ value: value }} data-calendar-input="true" />
  {/if}{#if name && mode === "range"}
    <input
      type="hidden"
      name={`${name}-from`}
      {...{ value: from }}
      data-calendar-input-from="true"
    />
  {/if}{#if name && mode === "range"}
    <input type="hidden" name={`${name}-to`} {...{ value: to }} data-calendar-input-to="true" />
  {/if}
</div>
