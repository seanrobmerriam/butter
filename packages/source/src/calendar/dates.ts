/** Dates are ISO strings (YYYY-MM-DD) throughout, and parsed as local days. */

export function parseISO(value: string | null | undefined): Date | null {
	if (!value) return null;
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	if (!match) return null;
	const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
	return Number.isNaN(date.getTime()) ? null : date;
}

export function toISO(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Today, as the browser sees it. */
export function todayISO(): string {
	return toISO(new Date());
}

/** The first day of the month `iso` falls in, moved by `months`. */
export function monthOf(iso: string, months = 0): string {
	const date = parseISO(iso) ?? new Date();
	return toISO(new Date(date.getFullYear(), date.getMonth() + months, 1));
}

/** `iso` moved by days, or by months (clamped to the target month's length). */
export function shiftDate(iso: string, days: number, months = 0): string {
	const date = parseISO(iso) ?? new Date();
	if (months !== 0) {
		const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
		const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
		return toISO(new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), last)));
	}
	return toISO(new Date(date.getFullYear(), date.getMonth(), date.getDate() + days));
}

/** How many days `iso` sits after the week's first day. */
export function weekdayIndex(iso: string, weekStartsOn: number): number {
	const date = parseISO(iso) ?? new Date();
	return (date.getDay() - weekStartsOn + 7) % 7;
}

/** ISO strings compare as dates. */
export function outsideBounds(iso: string, min?: string, max?: string): boolean {
	return (min !== undefined && min !== "" && iso < min) || (max !== undefined && max !== "" && iso > max);
}

export interface CalendarDay {
	iso: string;
	day: number;
	/** In the previous or next month. */
	outside: boolean;
	label: string;
}

export interface CalendarMonth {
	/** The month's first day. */
	key: string;
	label: string;
	weeks: { key: string; days: CalendarDay[] }[];
}

export interface CalendarWeekday {
	key: number;
	short: string;
	long: string;
}

/** The weekday headers, from the week's first day. 2024-01-01 is a Monday. */
export function weekdays(weekStartsOn: number, locale: string): CalendarWeekday[] {
	return Array.from({ length: 7 }, (_, i) => {
		const day = new Date(2024, 0, 1 + ((i + weekStartsOn + 6) % 7));
		return {
			key: i,
			short: day.toLocaleDateString(locale, { weekday: "narrow" }),
			long: day.toLocaleDateString(locale, { weekday: "long" }),
		};
	});
}

/** Six weeks of days that show `monthISO`, from the week's first day. */
export function monthGrid(monthISO: string, weekStartsOn: number, locale: string): CalendarMonth {
	const month = parseISO(monthISO) ?? new Date();
	const start = new Date(month);
	start.setDate(start.getDate() - ((start.getDay() - weekStartsOn + 7) % 7));
	const weeks = Array.from({ length: 6 }, (_, week) => {
		const days = Array.from({ length: 7 }, (_, i) => {
			const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + week * 7 + i);
			return {
				iso: toISO(date),
				day: date.getDate(),
				outside: date.getMonth() !== month.getMonth(),
				label: date.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
			};
		});
		return { key: days[0]?.iso ?? String(week), days };
	});
	return { key: toISO(month), label: month.toLocaleDateString(locale, { month: "long", year: "numeric" }), weeks };
}

export interface DayState {
	selected: boolean;
	start: boolean;
	end: boolean;
	inRange: boolean;
	today: boolean;
	disabled: boolean;
	/** A range's start with its end elsewhere: the right corners join the range. */
	joinRight: boolean;
	/** A range's end with its start elsewhere: the left corners join the range. */
	joinLeft: boolean;
}

const DAY_BASE =
	"inline-flex size-8 items-center justify-center rounded-md text-sm font-normal tabular-nums outline-none transition-[color,background-color,box-shadow] duration-200 motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground focus-visible:relative focus-visible:z-10 focus-visible:ring-[3px] focus-visible:ring-ring/50";

/** A day button's classes. Range corners use logical sides, so ranges read right to left too. */
export function dayClasses(state: DayState, outside: boolean, hiddenOutside: boolean): string {
	if (outside && hiddenOutside) return `${DAY_BASE} invisible`;
	const parts = [DAY_BASE];
	if (state.start || state.end) parts.push("bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground");
	else if (state.inRange) parts.push("rounded-none bg-accent text-accent-foreground");
	else if (state.today) parts.push("bg-accent text-accent-foreground font-medium");
	else if (outside) parts.push("text-muted-foreground opacity-50");
	if (state.joinRight) parts.push("rounded-e-none");
	if (state.joinLeft) parts.push("rounded-s-none");
	if (state.disabled) parts.push("pointer-events-none opacity-30");
	return parts.join(" ");
}

/** Classes shared by the Calendar and its Astro script, which redraws the months in the browser. */
export const monthsClasses = "flex flex-col gap-6 sm:flex-row";
export const monthLabelClasses = "flex h-7 items-center justify-center text-sm font-medium";
export const weekdayClasses = "flex size-8 items-center justify-center text-xs font-normal text-muted-foreground";

/** The day a key moves focus to, as days and months to shift by, or null for other keys. */
export function keyShift(key: string, offset: number, rtl: boolean): [days: number, months: number] | null {
	const back = rtl ? "ArrowRight" : "ArrowLeft";
	const forward = rtl ? "ArrowLeft" : "ArrowRight";
	if (key === back) return [-1, 0];
	if (key === forward) return [1, 0];
	if (key === "ArrowUp") return [-7, 0];
	if (key === "ArrowDown") return [7, 0];
	if (key === "PageUp") return [0, -1];
	if (key === "PageDown") return [0, 1];
	if (key === "Home") return [-offset, 0];
	if (key === "End") return [6 - offset, 0];
	return null;
}

/** Whether an element sits in right-to-left text. */
export function isRtl(element: Element | null): boolean {
	return element ? getComputedStyle(element).direction === "rtl" : false;
}

/** The state of a day, for the given mode and selection. */
export function stateOf(
	iso: string,
	mode: "single" | "range",
	value: string,
	from: string,
	to: string,
	today: string,
	min?: string,
	max?: string,
): DayState {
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

/** The selection after picking `iso`. Single mode toggles; range mode starts, then ends a range. */
export function pick(
	iso: string,
	mode: "single" | "range",
	value: string,
	from: string,
	to: string,
): { value: string; from: string; to: string } {
	if (mode === "single") return { value: value === iso ? "" : iso, from, to };
	if (!from || to || iso < from) return { value, from: iso, to: "" };
	return { value, from, to: iso };
}

/** The day button that holds focus. */
export function focusDay(root: Element | null, iso: string): void {
	root?.querySelector<HTMLElement>(`[data-calendar-day="${iso}"]`)?.focus();
}

/** The ISO date a day button carries. */
export function dayOf(target: EventTarget | null): string | null {
	if (!(target instanceof Element)) return null;
	const button = target.closest<HTMLButtonElement>("[data-calendar-day]");
	return button && !button.disabled ? (button.dataset["calendarDay"] ?? null) : null;
}
