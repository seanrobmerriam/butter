import { defineSlots, type Element } from "@uxfront/unframework";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
	orientation?: ButtonGroupOrientation;
}

// Joins the grouped buttons: inner corners square, and shared borders overlap by a pixel.
const orientationStyles: Record<ButtonGroupOrientation, string> = {
	horizontal: [
		"flex-row",
		"[&>*:not(:first-child):not(:last-child)]:rounded-none",
		"[&>*:first-child:not(:last-child)]:rounded-r-none",
		"[&>*:last-child:not(:first-child)]:rounded-l-none",
		"[&>*:not(:first-child)]:-ml-px",
	].join(" "),
	vertical: [
		"flex-col",
		"[&>*:not(:first-child):not(:last-child)]:rounded-none",
		"[&>*:first-child:not(:last-child)]:rounded-b-none",
		"[&>*:last-child:not(:first-child)]:rounded-t-none",
		"[&>*:not(:first-child)]:-mt-px",
	].join(" "),
};

export default function ButtonGroup({ orientation = "horizontal" }: ButtonGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="group" class={["inline-flex", orientationStyles[orientation]]} data-orientation={orientation}>
			{slots.default?.()}
		</div>
	);
}
