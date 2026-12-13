import Calendar from "../src/calendar/Calendar.uf.tsx";

/**
 * Single date and a two-month range.
 * @category Calendar
 */
export default function CalendarBasic() {
	return (
		<div class="flex flex-wrap gap-6">
			<Calendar />
			<Calendar mode="range" months={2} />
		</div>
	);
}
