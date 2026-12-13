import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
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
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createReaction,
  createSignal,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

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
  onValueChange?: (value: string) => void;
  from?: string;
  onFromChange?: (value: string) => void;
  to?: string;
  onToChange?: (value: string) => void;
}

const navButton =
  "absolute top-3 z-10 inline-flex size-7 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

export default function Calendar(
  rawProps: CalendarProps &
    CalendarModels &
    Omit<
      ComponentProps<"div">,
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
      | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      mode: "single",
      months: 1,
      weekStartsOn: 1,
      locale: "en-US",
    } satisfies Partial<CalendarProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "mode",
    "months",
    "min",
    "max",
    "weekStartsOn",
    "locale",
    "name",
    "value",
    "onValueChange",
    "from",
    "onFromChange",
    "to",
    "onToChange",
    "class",
  ]);

  const [localValue, setLocalValue] = createSignal<string>("");
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const [localFrom, setLocalFrom] = createSignal<string>("");
  const from = () => (props.from === undefined ? localFrom() : props.from);

  function setFrom(next: string) {
    setLocalFrom(next);
    props.onFromChange?.(next);
  }

  const [localTo, setLocalTo] = createSignal<string>("");
  const to = () => (props.to === undefined ? localTo() : props.to);

  function setTo(next: string) {
    setLocalTo(next);
    props.onToChange?.(next);
  }

  let root: HTMLDivElement | null = null;
  const [today] = createSignal(todayISO());
  const anchor = createMemo(() => (props.mode === "range" ? from() : value()) || today());
  const [viewMonth, setViewMonth] = createSignal("");
  const [focused, setFocused] = createSignal("");
  const [moved, setMoved] = createSignal(false);
  const firstMonth = createMemo(() => viewMonth() || monthOf(anchor()));
  const count = createMemo(() => Math.max(1, props.months));
  const grid = createMemo(() =>
    Array.from({ length: count() }, (_, offset) =>
      monthGrid(monthOf(firstMonth(), offset), props.weekStartsOn, props.locale),
    ),
  );
  const headers = createMemo(() => weekdays(props.weekStartsOn, props.locale));
  const focusTarget = createMemo(() => focused() || anchor());
  const canPrev = createMemo(() => !(props.min && shiftDate(firstMonth(), -1) < props.min));
  const canNext = createMemo(() => !(props.max && monthOf(firstMonth(), count()) > props.max));
  const liveLabel = createMemo(() =>
    grid()
      .map((month) => month.label)
      .join(" – "),
  );

  function dayState(iso: string): DayState {
    const start = props.mode === "range" ? from() === iso : value() === iso;
    const end = props.mode === "range" && to() !== "" && to() === iso;
    const inRange =
      props.mode === "range" && from() !== "" && to() !== "" && iso > from() && iso < to();
    return {
      selected: start || end || inRange,
      start,
      end,
      inRange,
      today: iso === today(),
      disabled: outsideBounds(iso, props.min, props.max),
      joinRight: props.mode === "range" && start && to() !== "" && to() !== iso,
      joinLeft: props.mode === "range" && end && from() !== iso,
    };
  }

  createWatcher(focused, (iso) => {
    if (moved()) focusDay(root, iso);
    setMoved(false);
  });

  function select(iso: string) {
    if (outsideBounds(iso, props.min, props.max)) return;
    if (props.mode === "single") setValue(value() === iso ? "" : iso);
    else if (!from() || to() || iso < from()) {
      setFrom(iso);
      setTo("");
    } else {
      setTo(iso);
    }
    setFocused(iso);
  }

  function onClick(event: MouseEvent) {
    const iso = dayOf(event.target);
    if (iso === null) return;
    // Picking a day of the next or previous month moves the view to it.
    if (count() === 1 && monthOf(iso) !== firstMonth()) setViewMonth(monthOf(iso));
    select(iso);
  }

  function moveFocus(days: number, monthsBy = 0) {
    const next = shiftDate(focusTarget(), days, monthsBy);
    if (outsideBounds(next, props.min, props.max)) return;
    // Shift the view only when focus leaves the visible months
    if (next < firstMonth()) setViewMonth(monthOf(next));
    else if (next >= monthOf(firstMonth(), count())) setViewMonth(monthOf(next, -(count() - 1)));
    setMoved(true);
    setFocused(next);
  }

  function onKeydown(key: string) {
    const offset = weekdayIndex(focusTarget(), props.weekStartsOn);
    if (key === "ArrowLeft") moveFocus(-1);
    else if (key === "ArrowRight") moveFocus(1);
    else if (key === "ArrowUp") moveFocus(-7);
    else if (key === "ArrowDown") moveFocus(7);
    else if (key === "PageUp") moveFocus(0, -1);
    else if (key === "PageDown") moveFocus(0, 1);
    else if (key === "Home") moveFocus(-offset);
    else if (key === "End") moveFocus(6 - offset);
    else if (key === "Enter" || key === " ") select(focusTarget());
  }

  return (
    <div
      ref={(element) => {
        root = element;
        onCleanup(() => {
          root = null;
        });
      }}
      class={
        props.class
          ? `relative w-fit rounded-lg border bg-background p-3 ${props.class}`
          : "relative w-fit rounded-lg border bg-background p-3"
      }
      data-calendar="true"
      data-mode={props.mode}
      {...others}
    >
      <button
        type="button"
        aria-label="Previous month"
        class={cx(navButton, "left-3")}
        disabled={!canPrev()}
        onClick={() => setViewMonth(monthOf(firstMonth(), -1))}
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
        class={cx(navButton, "right-3")}
        disabled={!canNext()}
        onClick={() => setViewMonth(monthOf(firstMonth(), 1))}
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
        {liveLabel()}
      </span>
      <div
        role="presentation"
        class="flex flex-col gap-6 sm:flex-row"
        data-calendar-months="true"
        onClick={(event) => onClick(event)}
        onKeyDown={(event) => {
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
        }}
      >
        <KeyedFor each={grid()} by={(month) => month.key}>
          {(month) => (
            <div>
              <div class="flex h-7 items-center justify-center text-sm font-medium">
                {month.value.label}
              </div>
              <div role="grid" class="mt-3" aria-label={month.value.label}>
                <div role="row" class="flex">
                  <KeyedFor each={headers()} by={(weekday) => weekday.key}>
                    {(weekday) => (
                      <div
                        role="columnheader"
                        aria-label={weekday.value.long}
                        class="flex size-8 items-center justify-center text-xs font-normal text-muted-foreground"
                      >
                        {weekday.value.short}
                      </div>
                    )}
                  </KeyedFor>
                </div>
                <KeyedFor each={month.value.weeks} by={(week) => week.key}>
                  {(week) => (
                    <div role="row" class="flex">
                      <KeyedFor each={week.value.days} by={(day) => day.iso}>
                        {(day) => (
                          <button
                            type="button"
                            role="gridcell"
                            data-calendar-day={day.value.iso}
                            aria-label={day.value.label}
                            aria-selected={dayState(day.value.iso).selected ? "true" : undefined}
                            disabled={
                              dayState(day.value.iso).disabled || (day.value.outside && count() > 1)
                            }
                            tabindex={
                              day.value.iso === focusTarget() && !(day.value.outside && count() > 1)
                                ? 0
                                : -1
                            }
                            class={cx(
                              dayClasses(dayState(day.value.iso), day.value.outside, count() > 1),
                            )}
                          >
                            {day.value.day}
                          </button>
                        )}
                      </KeyedFor>
                    </div>
                  )}
                </KeyedFor>
              </div>
            </div>
          )}
        </KeyedFor>
      </div>
      <Show when={props.name && props.mode === "single" ? { name: props.name } : undefined}>
        {(narrowed) => (
          <input type="hidden" name={narrowed().name} value={value()} data-calendar-input="true" />
        )}
      </Show>
      <Show when={props.name && props.mode === "range" ? { name: props.name } : undefined}>
        {(narrowed) => (
          <input
            type="hidden"
            name={`${narrowed().name}-from`}
            value={from()}
            data-calendar-input-from="true"
          />
        )}
      </Show>
      <Show when={props.name && props.mode === "range" ? { name: props.name } : undefined}>
        {(narrowed) => (
          <input
            type="hidden"
            name={`${narrowed().name}-to`}
            value={to()}
            data-calendar-input-to="true"
          />
        )}
      </Show>
    </div>
  );
}

/** The watchers whose sources have changed since the last flush, in the order they changed. */
const queuedWatchers = new Set<() => void>();
let flushQueued = false;

/**
 * Vue's scheduler: queues a watcher whose sources have changed and, once the synchronous code that
 * changed them has finished, runs each queued watcher once, until none is queued: a Set's iteration
 * visits what a watcher's writes queue while it runs.
 */
function queueWatcher(run: () => void): void {
  queuedWatchers.add(run);
  if (flushQueued) return;
  flushQueued = true;
  queueMicrotask(() => {
    try {
      for (const watcher of queuedWatchers) {
        queuedWatchers.delete(watcher);
        watcher();
      }
    } finally {
      flushQueued = false;
    }
  });
}

/**
 * Vue's `watch`: once the value `source` reads has changed (by `Object.is`), calls `callback` back
 * when the code that changed it has finished, after the DOM updates, with the value at its last
 * callback and a cleanup registrar, whose cleanups run before the next callback and when the
 * component is removed.
 */
function createWatcher<T>(
  source: () => T,
  callback: (value: T, previous: T, onCleanup: (cleanup: () => void) => void) => unknown,
): void {
  const cleanups: (() => void)[] = [];
  const track = createReaction(() => queueWatcher(run));
  let last = read();
  onMount(() =>
    onCleanup(() => {
      queuedWatchers.delete(run);
      for (const cleanup of cleanups.splice(0)) cleanup();
    }),
  );

  function read(): T {
    let value!: T;
    track(() => {
      value = source();
    });
    return value;
  }

  function run(): void {
    const value = read();
    if (Object.is(value, last)) return;
    const previous = last;
    last = value;
    for (const cleanup of cleanups.splice(0)) cleanup();
    callback(value, previous, (cleanup) => cleanups.push(cleanup));
  }
}
//# sourceMappingURL=Calendar.tsx.map
