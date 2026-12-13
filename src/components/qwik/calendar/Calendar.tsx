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
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type Signal,
  component$,
  sync$,
  useComputed$,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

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

export interface CalendarModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
  from?: string;
  onFromChange$?: QRL<(from: string) => void>;
  to?: string;
  onToChange$?: QRL<(to: string) => void>;
}

const navButton =
  "absolute top-3 z-10 inline-flex size-7 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

export default component$<
  CalendarProps &
    CalendarModels &
    Omit<
      PropsOf<"div">,
      | "mode"
      | "months"
      | "min"
      | "max"
      | "weekStartsOn"
      | "locale"
      | "name"
      | "value"
      | "onValueChange$"
      | "from"
      | "onFromChange$"
      | "to"
      | "onToChange$"
      | "class"
      | "style"
      | "ref"
    > & { class?: ClassList; style?: CSSProperties; ref?: Signal<Element | undefined> }
>(
  ({
    mode = "single",
    months = 1,
    min,
    max,
    weekStartsOn = 1,
    locale = "en-US",
    name,
    value: valueProp,
    onValueChange$,
    from: fromProp,
    onFromChange$,
    to: toProp,
    onToChange$,
    class: className,
    style,
    ref,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>("");
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const fromLocal = useSignal<string>("");
    const from = useComputed$(() => (fromProp === undefined ? fromLocal.value : fromProp));

    const setFrom = $(async (next: string) => {
      if (fromProp === undefined) fromLocal.value = next;
      await onFromChange$?.(next);
    });

    const toLocal = useSignal<string>("");
    const to = useComputed$(() => (toProp === undefined ? toLocal.value : toProp));

    const setTo = $(async (next: string) => {
      if (toProp === undefined) toLocal.value = next;
      await onToChange$?.(next);
    });

    const root = useSignal<HTMLDivElement>();
    const today = useSignal(todayISO());
    const anchor = useComputed$(() => (mode === "range" ? from.value : value.value) || today.value);
    const viewMonth = useSignal("");
    const focused = useSignal("");
    const moved = useSignal(false);
    const firstMonth = useComputed$(() => viewMonth.value || monthOf(anchor.value));
    const count = useComputed$(() => Math.max(1, months));
    const grid = useComputed$(() =>
      Array.from({ length: count.value }, (_, offset) =>
        monthGrid(monthOf(firstMonth.value, offset), weekStartsOn, locale),
      ),
    );
    const headers = useComputed$(() => weekdays(weekStartsOn, locale));
    const focusTarget = useComputed$(() => focused.value || anchor.value);
    const canPrev = useComputed$(() => !(min && shiftDate(firstMonth.value, -1) < min));
    const canNext = useComputed$(() => !(max && monthOf(firstMonth.value, count.value) > max));
    const liveLabel = useComputed$(() => grid.value.map((month) => month.label).join(" – "));

    function dayState(iso: string): DayState {
      const start = mode === "range" ? from.value === iso : value.value === iso;
      const end = mode === "range" && to.value !== "" && to.value === iso;
      const inRange =
        mode === "range" &&
        from.value !== "" &&
        to.value !== "" &&
        iso > from.value &&
        iso < to.value;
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

    const previousFocused = useSignal(() => focused.value);
    useVisibleTask$(
      ({ track }) => {
        const iso = track(focused);
        if (Object.is(iso, previousFocused.value)) return;
        previousFocused.value = iso;
        if (moved.value) focusDay(root.value ?? null, iso);
        moved.value = false;
      },
      { strategy: "document-ready" },
    );

    const select = $(async (iso: string) => {
      if (outsideBounds(iso, min, max)) return;
      if (mode === "single") await setValue(value.value === iso ? "" : iso);
      else if (!from.value || to.value || iso < from.value) {
        await setFrom(iso);
        await setTo("");
      } else {
        await setTo(iso);
      }
      focused.value = iso;
    });

    const onClick = $(async (event: MouseEvent) => {
      const iso = dayOf(event.target);
      if (iso === null) return;
      // Picking a day of the next or previous month moves the view to it.
      if (count.value === 1 && monthOf(iso) !== firstMonth.value) viewMonth.value = monthOf(iso);
      await select(iso);
    });

    const moveFocus = $((days: number, monthsBy = 0) => {
      const next = shiftDate(focusTarget.value, days, monthsBy);
      if (outsideBounds(next, min, max)) return;
      // Shift the view only when focus leaves the visible months
      if (next < firstMonth.value) viewMonth.value = monthOf(next);
      else if (next >= monthOf(firstMonth.value, count.value))
        viewMonth.value = monthOf(next, -(count.value - 1));
      moved.value = true;
      focused.value = next;
    });

    const onKeydown = $(async (key: string) => {
      const offset = weekdayIndex(focusTarget.value, weekStartsOn);
      if (key === "ArrowLeft") await moveFocus(-1);
      else if (key === "ArrowRight") await moveFocus(1);
      else if (key === "ArrowUp") await moveFocus(-7);
      else if (key === "ArrowDown") await moveFocus(7);
      else if (key === "PageUp") await moveFocus(0, -1);
      else if (key === "PageDown") await moveFocus(0, 1);
      else if (key === "Home") await moveFocus(-offset);
      else if (key === "End") await moveFocus(6 - offset);
      else if (key === "Enter" || key === " ") await select(focusTarget.value);
    });

    return (
      <div
        ref={(element) => {
          root.value = element;
          if (ref) ref.value = element;
        }}
        class={["relative w-fit rounded-lg border bg-background p-3", className]}
        data-calendar="true"
        data-mode={mode}
        style={style}
        {...attributes}
      >
        <button
          type="button"
          aria-label="Previous month"
          class={[navButton, "left-3"]}
          disabled={!canPrev.value}
          onClick$={() => (viewMonth.value = monthOf(firstMonth.value, -1))}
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
          class={[navButton, "right-3"]}
          disabled={!canNext.value}
          onClick$={() => (viewMonth.value = monthOf(firstMonth.value, 1))}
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
        <span class="sr-only" aria-live="polite">
          {liveLabel.value}
        </span>
        <div
          role="presentation"
          class="flex flex-col gap-6 sm:flex-row"
          data-calendar-months="true"
          onClick$={(event) => onClick(event)}
          onKeyDown$={[
            sync$((event: KeyboardEvent) => {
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
            }),
            $(async (event: KeyboardEvent) => {
              await onKeydown(event.key);
            }),
          ]}
        >
          {grid.value.map((month) => (
            <div key={month.key}>
              <div class="flex h-7 items-center justify-center text-sm font-medium">
                {month.label}
              </div>
              <div role="grid" class="mt-3" aria-label={month.label}>
                <div role="row" class="flex">
                  {headers.value.map((weekday) => (
                    <div
                      key={weekday.key}
                      role="columnheader"
                      aria-label={weekday.long}
                      class="flex size-8 items-center justify-center text-xs font-normal text-muted-foreground"
                    >
                      {weekday.short}
                    </div>
                  ))}
                </div>
                {month.weeks.map((week) => (
                  <div key={week.key} role="row" class="flex">
                    {week.days.map((day) => (
                      <button
                        key={day.iso}
                        type="button"
                        role="gridcell"
                        data-calendar-day={day.iso}
                        aria-label={day.label}
                        aria-selected={dayState(day.iso).selected ? "true" : undefined}
                        disabled={dayState(day.iso).disabled || (day.outside && count.value > 1)}
                        tabIndex={
                          day.iso === focusTarget.value && !(day.outside && count.value > 1)
                            ? 0
                            : -1
                        }
                        class={dayClasses(dayState(day.iso), day.outside, count.value > 1)}
                      >
                        {day.day}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <>
          {name && mode === "single" ? (
            <input type="hidden" name={name} value={value.value} data-calendar-input="true" />
          ) : null}
        </>
        <>
          {name && mode === "range" ? (
            <input
              type="hidden"
              name={`${name}-from`}
              value={from.value}
              data-calendar-input-from="true"
            />
          ) : null}
        </>
        {name && mode === "range" ? (
          <input type="hidden" name={`${name}-to`} value={to.value} data-calendar-input-to="true" />
        ) : null}
      </div>
    );
  },
);
//# sourceMappingURL=Calendar.tsx.map
