import { defineSlots, type Element } from "@uxfront/unframework";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
	orientation?: ButtonGroupOrientation;
	/** Names the group for screen readers, such as "Text formatting". */
	label?: string;
}

// Joins the grouped items: inner corners square, and shared borders overlap by a pixel. A focused
// item comes to the front so its ring isn't covered by its neighbour. Each rule is written twice:
// once for the group's children, and once for the element inside a child that is an Angular
// component host (`display: contents`, so the host itself draws nothing).
const orientationStyles: Record<ButtonGroupOrientation, string> = {
	horizontal: [
		"flex-row",
		"[&>*:not(:first-child):not(:last-child)]:rounded-none",
		"[&>[style*='display:_contents']:not(:first-child):not(:last-child)>*]:rounded-none",
		"[&>*:first-child:not(:last-child)]:rounded-r-none",
		"[&>[style*='display:_contents']:first-child:not(:last-child)>*]:rounded-r-none",
		"[&>*:last-child:not(:first-child)]:rounded-l-none",
		"[&>[style*='display:_contents']:last-child:not(:first-child)>*]:rounded-l-none",
		"[&>*:not(:first-child)]:-ml-px",
		"[&>[style*='display:_contents']:not(:first-child)>*]:-ml-px",
	].join(" "),
	vertical: [
		"flex-col",
		"[&>*:not(:first-child):not(:last-child)]:rounded-none",
		"[&>[style*='display:_contents']:not(:first-child):not(:last-child)>*]:rounded-none",
		"[&>*:first-child:not(:last-child)]:rounded-b-none",
		"[&>[style*='display:_contents']:first-child:not(:last-child)>*]:rounded-b-none",
		"[&>*:last-child:not(:first-child)]:rounded-t-none",
		"[&>[style*='display:_contents']:last-child:not(:first-child)>*]:rounded-t-none",
		"[&>*:not(:first-child)]:-mt-px",
		"[&>[style*='display:_contents']:not(:first-child)>*]:-mt-px",
	].join(" "),
};

/** Joins related buttons, inputs and text segments into one attached control. */
export default function ButtonGroup({ orientation = "horizontal", label }: ButtonGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			role="group"
			aria-label={label}
			class={[
				"inline-flex [&_:focus-visible]:z-10",
				orientationStyles[orientation],
			]}
			data-slot="button-group"
			data-orientation={orientation}
		>
			{slots.default?.()}
		</div>
	);
}
