import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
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
  type ComponentPropsWithRef,
  type MouseEvent,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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

export type CalendarAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "mode"
  | "months"
  | "min"
  | "max"
  | "weekStartsOn"
  | "locale"
  | "name"
  | "value"
  | "onValueChange"
  | "from"
  | "onFromChange"
  | "to"
  | "onToChange"
  | "children"
>;

const navButton =
  "absolute top-3 z-10 inline-flex size-7 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

export default function Calendar({
  mode = "single",
  months = 1,
  min,
  max,
  weekStartsOn = 1,
  locale = "en-US",
  name,
  value: valueProp,
  onValueChange,
  from: fromProp,
  onFromChange,
  to: toProp,
  onToChange,
  className,
  style,
  ref,
  ...attributes
}: CalendarProps & CalendarModels & CalendarAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string }>({ value: "" });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const [localFrom, setLocalFrom] = useState<{ value: string }>({ value: "" });
  const from = fromProp === undefined ? localFrom.value : fromProp;
  const fromRef = useRef(from);

  useLayoutEffect(() => {
    fromRef.current = from;
  });

  const [localTo, setLocalTo] = useState<{ value: string }>({ value: "" });
  const to = toProp === undefined ? localTo.value : toProp;
  const toRef = useRef(to);

  useLayoutEffect(() => {
    toRef.current = to;
  });

  const root = useRef<HTMLDivElement>(null);
  const [today] = useState(() => todayISO());
  const anchor = useMemo(
    () => (mode === "range" ? from : value) || today,
    [mode, from, value, today],
  );

  function currentAnchor() {
    return (mode === "range" ? fromRef.current : valueRef.current) || today;
  }

  const [viewMonth, setViewMonth] = useState("");
  const viewMonthRef = useRef(viewMonth);
  const [focused, setFocused] = useState("");
  const focusedRef = useRef(focused);
  const [moved, setMoved] = useState(false);
  const movedRef = useRef(moved);
  const firstMonth = useMemo(() => viewMonth || monthOf(anchor), [viewMonth, anchor]);

  function currentFirstMonth() {
    return viewMonthRef.current || monthOf(currentAnchor());
  }

  const count = useMemo(() => Math.max(1, months), [months]);

  function currentCount() {
    return Math.max(1, months);
  }

  const grid = useMemo(
    () =>
      Array.from({ length: count }, (_, offset) =>
        monthGrid(monthOf(firstMonth, offset), weekStartsOn, locale),
      ),
    [count, firstMonth, weekStartsOn, locale],
  );
  const headers = useMemo(() => weekdays(weekStartsOn, locale), [weekStartsOn, locale]);
  const focusTarget = useMemo(() => focused || anchor, [focused, anchor]);

  function currentFocusTarget() {
    return focusedRef.current || currentAnchor();
  }

  const canPrev = useMemo(() => !(min && shiftDate(firstMonth, -1) < min), [min, firstMonth]);
  const canNext = useMemo(
    () => !(max && monthOf(firstMonth, count) > max),
    [max, firstMonth, count],
  );
  const liveLabel = useMemo(() => grid.map((month) => month.label).join(" – "), [grid]);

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

  const previousFocused = useRef(focused);
  const onFocusedChange = useEffectEvent((iso: typeof focused) => {
    if (movedRef.current) focusDay(root.current, iso);
    movedRef.current = false;
    setMoved(movedRef.current);
  });
  useEffect(() => {
    const previous = previousFocused.current;
    if (Object.is(previous, focused)) return;
    previousFocused.current = focused;
    onFocusedChange(focused);
  }, [focused]);

  function select(iso: string) {
    if (outsideBounds(iso, min, max)) return;
    if (mode === "single") {
      valueRef.current = valueRef.current === iso ? "" : iso;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    } else if (!fromRef.current || toRef.current || iso < fromRef.current) {
      fromRef.current = iso;
      setLocalFrom({ value: fromRef.current });
      onFromChange?.(fromRef.current);
      toRef.current = "";
      setLocalTo({ value: toRef.current });
      onToChange?.(toRef.current);
    } else {
      toRef.current = iso;
      setLocalTo({ value: toRef.current });
      onToChange?.(toRef.current);
    }
    focusedRef.current = iso;
    setFocused(focusedRef.current);
  }

  function onClick(event: MouseEvent) {
    const iso = dayOf(event.target);
    if (iso === null) return;
    // Picking a day of the next or previous month moves the view to it.
    if (currentCount() === 1 && monthOf(iso) !== currentFirstMonth()) {
      viewMonthRef.current = monthOf(iso);
      setViewMonth(viewMonthRef.current);
    }
    select(iso);
  }

  function moveFocus(days: number, monthsBy = 0) {
    const next = shiftDate(currentFocusTarget(), days, monthsBy);
    if (outsideBounds(next, min, max)) return;
    // Shift the view only when focus leaves the visible months
    if (next < currentFirstMonth()) {
      viewMonthRef.current = monthOf(next);
      setViewMonth(viewMonthRef.current);
    } else if (next >= monthOf(currentFirstMonth(), currentCount())) {
      viewMonthRef.current = monthOf(next, -(currentCount() - 1));
      setViewMonth(viewMonthRef.current);
    }
    movedRef.current = true;
    setMoved(movedRef.current);
    focusedRef.current = next;
    setFocused(focusedRef.current);
  }

  function onKeydown(key: string) {
    const offset = weekdayIndex(currentFocusTarget(), weekStartsOn);
    if (key === "ArrowLeft") moveFocus(-1);
    else if (key === "ArrowRight") moveFocus(1);
    else if (key === "ArrowUp") moveFocus(-7);
    else if (key === "ArrowDown") moveFocus(7);
    else if (key === "PageUp") moveFocus(0, -1);
    else if (key === "PageDown") moveFocus(0, 1);
    else if (key === "Home") moveFocus(-offset);
    else if (key === "End") moveFocus(6 - offset);
    else if (key === "Enter" || key === " ") select(currentFocusTarget());
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <div
      ref={rootRef}
      className={cx("relative w-fit rounded-lg border bg-background p-3", className)}
      data-calendar="true"
      data-mode={mode}
      style={style}
      {...attributes}
    >
      <button
        type="button"
        aria-label="Previous month"
        className={cx(navButton, "left-3")}
        disabled={!canPrev}
        onClick={() => {
          viewMonthRef.current = monthOf(currentFirstMonth(), -1);
          setViewMonth(viewMonthRef.current);
        }}
      >
        <svg
          className="size-4"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next month"
        className={cx(navButton, "right-3")}
        disabled={!canNext}
        onClick={() => {
          viewMonthRef.current = monthOf(currentFirstMonth(), 1);
          setViewMonth(viewMonthRef.current);
        }}
      >
        <svg
          className="size-4"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <span className="sr-only" aria-live="polite">
        {liveLabel}
      </span>
      <div
        role="presentation"
        className="flex flex-col gap-6 sm:flex-row"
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
        {grid.map((month) => (
          <div key={month.key}>
            <div className="flex h-7 items-center justify-center text-sm font-medium">
              {month.label}
            </div>
            <div role="grid" className="mt-3" aria-label={month.label}>
              <div role="row" className="flex">
                {headers.map((weekday) => (
                  <div
                    key={weekday.key}
                    role="columnheader"
                    aria-label={weekday.long}
                    className="flex size-8 items-center justify-center text-xs font-normal text-muted-foreground"
                  >
                    {weekday.short}
                  </div>
                ))}
              </div>
              {month.weeks.map((week) => (
                <div key={week.key} role="row" className="flex">
                  {week.days.map((day) => (
                    <button
                      key={day.iso}
                      type="button"
                      role="gridcell"
                      data-calendar-day={day.iso}
                      aria-label={day.label}
                      aria-selected={dayState(day.iso).selected ? "true" : undefined}
                      disabled={dayState(day.iso).disabled || (day.outside && count > 1)}
                      tabIndex={day.iso === focusTarget && !(day.outside && count > 1) ? 0 : -1}
                      className={cx(dayClasses(dayState(day.iso), day.outside, count > 1))}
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
      {name && mode === "single" ? (
        <input type="hidden" name={name} value={value} data-calendar-input="true" />
      ) : null}
      {name && mode === "range" ? (
        <input type="hidden" name={`${name}-from`} value={from} data-calendar-input-from="true" />
      ) : null}
      {name && mode === "range" ? (
        <input type="hidden" name={`${name}-to`} value={to} data-calendar-input-to="true" />
      ) : null}
    </div>
  );
}
//# sourceMappingURL=Calendar.tsx.map
