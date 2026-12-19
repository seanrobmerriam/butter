import { computed, defineModel, ref, useTemplateRef, watch } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowLeft01Icon, ArrowRight01Icon } from "../icon/icons";
import {
	dayClasses,
	dayOf,
	focusDay,
	isRtl,
	keyShift,
	monthGrid,
	monthLabelClasses,
	monthOf,
	monthsClasses,
	outsideBounds,
	pick,
	shiftDate,
	stateOf,
	todayISO,
	weekdayClasses,
	weekdayIndex,
	weekdays,
	type DayState,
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

// An outline icon Button, placed in the header's corners; the chevrons turn round right to left.
const navButton = `${buttonClasses("outline", "xs", true)} absolute top-3 z-10 text-muted-foreground [&_svg]:rtl:rotate-180`;

/**
 * A date picker grid. Dates are ISO strings. Arrows move by day and week, PageUp/PageDown by
 * month, Home/End to the week's ends, Enter or Space picks; picking the selected day again in
 * single mode clears it. In range mode the first pick starts a range and the second ends it.
 * Today is marked with `aria-current="date"`. Left and right arrows follow right-to-left text.
 */
export default function Calendar({
	mode = "single",
	months = 1,
	min,
	max,
	weekStartsOn = 1,
	locale = "en-US",
	name,
}: CalendarProps) {
	const value = defineModel<string>("value", { default: "" });
	const from = defineModel<string>("from", { default: "" });
	const to = defineModel<string>("to", { default: "" });
	const root = useTemplateRef<HTMLDivElement>();
	const today = ref(todayISO());
	const anchor = computed(() => (mode === "range" ? from.value : value.value) || today.value);
	/** The first visible month, once the user moves it. */
	const viewMonth = ref("");
	/** The day holding the roving tabindex. */
	const focused = ref("");
	/** Keyboard navigation moved `focused`, so the day takes focus once it renders. */
	const moved = ref(false);

	const firstMonth = computed(() => viewMonth.value || monthOf(anchor.value));
	const count = computed(() => Math.max(1, months));
	const grid = computed(() =>
		Array.from({ length: count.value }, (_, offset) => monthGrid(monthOf(firstMonth.value, offset), weekStartsOn, locale)),
	);
	const headers = computed(() => weekdays(weekStartsOn, locale));
	const focusTarget = computed(() => focused.value || anchor.value);
	const canPrev = computed(() => !(min && shiftDate(firstMonth.value, -1) < min));
	const canNext = computed(() => !(max && monthOf(firstMonth.value, count.value) > max));
	const liveLabel = computed(() => grid.value.map((month) => month.label).join(" – "));

	function dayState(iso: string): DayState {
		return stateOf(iso, mode, value.value, from.value, to.value, today.value, min, max);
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
		const next = pick(iso, mode, value.value, from.value, to.value);
		if (mode === "single") value.value = next.value;
		else {
			from.value = next.from;
			to.value = next.to;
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
		else if (next >= monthOf(firstMonth.value, count.value)) viewMonth.value = monthOf(next, -(count.value - 1));
		moved.value = true;
		focused.value = next;
	}

	function onKeydown(key: string) {
		if (key === "Enter" || key === " ") {
			select(focusTarget.value);
			return;
		}
		const shift = keyShift(key, weekdayIndex(focusTarget.value, weekStartsOn), isRtl(root.value));
		if (shift) moveFocus(shift[0], shift[1]);
	}

	return (
		<div
			ref={root}
			class="relative w-fit rounded-lg border bg-background p-3"
			data-slot="calendar"
			data-mode={mode}
			data-months={count.value}
			data-min={min}
			data-max={max}
			data-week-starts-on={weekStartsOn}
			data-locale={locale}
			data-name={name}
			data-value={mode === "single" ? value.value : undefined}
			data-from={mode === "range" ? from.value : undefined}
			data-to={mode === "range" ? to.value : undefined}
		>
			<button
				type="button"
				aria-label="Previous month"
				class={[navButton, "start-3"]}
				data-slot="calendar-previous"
				disabled={!canPrev.value}
				onClick={() => (viewMonth.value = monthOf(firstMonth.value, -1))}
			>
				<HugeIcon icon={ArrowLeft01Icon} />
			</button>
			<button
				type="button"
				aria-label="Next month"
				class={[navButton, "end-3"]}
				data-slot="calendar-next"
				disabled={!canNext.value}
				onClick={() => (viewMonth.value = monthOf(firstMonth.value, 1))}
			>
				<HugeIcon icon={ArrowRight01Icon} />
			</button>
			<span class="sr-only" aria-live="polite" data-slot="calendar-live">
				{liveLabel.value}
			</span>
			<div
				role="presentation"
				class={monthsClasses}
				data-slot="calendar-months"
				onClick={(event) => onClick(event)}
				onKeydown={(event) => {
					if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", "Enter", " "].includes(event.key)) event.preventDefault();
					onKeydown(event.key);
				}}
			>
				{grid.value.map((month) => (
					<div key={month.key}>
						<div class={monthLabelClasses}>{month.label}</div>
						<div role="grid" class="mt-3" aria-label={month.label}>
							<div role="row" class="flex">
								{headers.value.map((weekday) => (
									<div
										key={weekday.key}
										role="columnheader"
										aria-label={weekday.long}
										class={weekdayClasses}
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
											data-slot="calendar-day"
											data-calendar-day={day.iso}
											aria-current={day.iso === today.value && !day.outside ? "date" : undefined}
											aria-label={day.label}
											aria-selected={dayState(day.iso).selected ? "true" : undefined}
											disabled={dayState(day.iso).disabled || (day.outside && count.value > 1)}
											tabindex={day.iso === focusTarget.value && !(day.outside && count.value > 1) ? 0 : -1}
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
			{name && mode === "single" ? <input type="hidden" name={name} value={value.value} data-slot="calendar-value" /> : null}
			{name && mode === "range" ? <input type="hidden" name={`${name}-from`} value={from.value} data-slot="calendar-from" /> : null}
			{name && mode === "range" ? <input type="hidden" name={`${name}-to`} value={to.value} data-slot="calendar-to" /> : null}
		</div>
	);
}
