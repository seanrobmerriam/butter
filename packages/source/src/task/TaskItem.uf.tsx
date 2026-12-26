import { defineSlots, type Element } from "@uxfront/unframework";

/** One line of a Task's progress. Name the files it touched with TaskFile. */
export default function TaskItem() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="listitem" class="leading-6" data-slot="task-item">
			{slots.default?.()}
		</div>
	);
}
