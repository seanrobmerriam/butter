// Browser behaviour for the Astro Calendar, which renders on the server only. Redraws the months
// as the other frameworks do: the previous and next buttons move the view, a click or Enter or
// Space picks a day, and the arrow keys, PageUp, PageDown, Home and End move focus. Each pick
// updates the hidden form inputs and dispatches `valuechange` with `{ value }` (single mode) or
// `rangechange` with `{ from, to }` (range mode). The build inlines this after every Calendar. It
// sets up each one once, and again after Astro's client-side navigations.
import {
	dayClasses,
	dayOf,
	focusDay,
	isRtl,
	keyShift,
	monthGrid,
	monthLabelClasses,
	monthOf,
	outsideBounds,
	pick,
	shiftDate,
	stateOf,
	todayISO,
	weekdayClasses,
	weekdayIndex,
	weekdays,
} from "../../src/calendar/dates";
import { stillParsing } from "../shared/parsing";

function element<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string>, text?: string): HTMLElementTagNameMap[K] {
	const node = document.createElement(tag);
	for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, val);
	if (text !== undefined) node.textContent = text;
	return node;
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="calendar"]:not([data-calendar-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.calendarReady = "";
		const data = root.dataset;
		const mode = data.mode === "range" ? "range" : "single";
		const count = Math.max(1, Number(data.months ?? "1"));
		const min = data.min || undefined;
		const max = data.max || undefined;
		const weekStartsOn = Number(data.weekStartsOn ?? "1");
		const locale = data.locale ?? "en-US";
		const months = root.querySelector<HTMLElement>('[data-slot="calendar-months"]');
		const previous = root.querySelector<HTMLButtonElement>('[data-slot="calendar-previous"]');
		const next = root.querySelector<HTMLButtonElement>('[data-slot="calendar-next"]');
		const live = root.querySelector<HTMLElement>('[data-slot="calendar-live"]');
		if (!months) continue;
		const today = todayISO();
		let value = data.value ?? "";
		let from = data.from ?? "";
		let to = data.to ?? "";
		let view = "";
		let focused = "";

		const anchor = () => (mode === "range" ? from : value) || today;
		const first = () => view || monthOf(anchor());
		const target = () => focused || anchor();

		function render() {
			const headers = weekdays(weekStartsOn, locale);
			const grids = Array.from({ length: count }, (_, offset) => monthGrid(monthOf(first(), offset), weekStartsOn, locale));
			months!.replaceChildren(
				...grids.map((month) => {
					const wrapper = element("div", {});
					wrapper.append(element("div", { class: monthLabelClasses }, month.label));
					const grid = element("div", { role: "grid", class: "mt-3", "aria-label": month.label });
					const head = element("div", { role: "row", class: "flex" });
					for (const weekday of headers) {
						head.append(element("div", { role: "columnheader", "aria-label": weekday.long, class: weekdayClasses }, weekday.short));
					}
					grid.append(head);
					for (const week of month.weeks) {
						const row = element("div", { role: "row", class: "flex" });
						for (const day of week.days) {
							const state = stateOf(day.iso, mode, value, from, to, today, min, max);
							const hidden = day.outside && count > 1;
							const button = element("button", {
								type: "button",
								role: "gridcell",
								"data-slot": "calendar-day",
								"data-calendar-day": day.iso,
								"aria-label": day.label,
								tabindex: day.iso === target() && !hidden ? "0" : "-1",
								class: dayClasses(state, day.outside, count > 1),
							}, String(day.day));
							if (state.selected) button.setAttribute("aria-selected", "true");
							if (day.iso === today && !day.outside) button.setAttribute("aria-current", "date");
							if (state.disabled || hidden) button.disabled = true;
							row.append(button);
						}
						grid.append(row);
					}
					wrapper.append(grid);
					return wrapper;
				}),
			);
			if (previous) previous.disabled = Boolean(min && shiftDate(first(), -1) < min);
			if (next) next.disabled = Boolean(max && monthOf(first(), count) > max);
			const label = grids.map((month) => month.label).join(" – ");
			if (live && live.textContent !== label) live.textContent = label;
			const field = (slot: string, val: string) => {
				const input = root.querySelector<HTMLInputElement>(`[data-slot="${slot}"]`);
				if (input) input.value = val;
			};
			field("calendar-value", value);
			field("calendar-from", from);
			field("calendar-to", to);
		}

		function select(iso: string) {
			if (outsideBounds(iso, min, max)) return;
			({ value, from, to } = pick(iso, mode, value, from, to));
			focused = iso;
			render();
			focusDay(root, iso);
			if (mode === "single") root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value } }));
			else root.dispatchEvent(new CustomEvent("rangechange", { bubbles: true, detail: { from, to } }));
		}

		function move(days: number, monthsBy: number) {
			const iso = shiftDate(target(), days, monthsBy);
			if (outsideBounds(iso, min, max)) return;
			if (iso < first()) view = monthOf(iso);
			else if (iso >= monthOf(first(), count)) view = monthOf(iso, -(count - 1));
			focused = iso;
			render();
			focusDay(root, iso);
		}

		previous?.addEventListener("click", () => {
			view = monthOf(first(), -1);
			render();
		});
		next?.addEventListener("click", () => {
			view = monthOf(first(), 1);
			render();
		});
		months.addEventListener("click", (event) => {
			const iso = dayOf(event.target);
			if (iso === null) return;
			if (count === 1 && monthOf(iso) !== first()) view = monthOf(iso);
			select(iso);
		});
		months.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				select(target());
				return;
			}
			const shift = keyShift(event.key, weekdayIndex(target(), weekStartsOn), isRtl(root));
			if (!shift) return;
			event.preventDefault();
			move(shift[0], shift[1]);
		});
		render();
	}
}

setUp();
const flag = "__butteruiCalendar";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
