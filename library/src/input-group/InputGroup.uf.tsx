import { defineSlots, type Element } from "@uxfront/unframework";
import "./InputGroup.css";

export type InputGroupLayout = "inline" | "block";

export interface InputGroupProps {
	/** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
	layout?: InputGroupLayout;
}

export default function InputGroup({ layout = "inline" }: InputGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class={[
				"relative flex min-w-0 rounded-md border border-input bg-background",
				layout === "inline" ? "flex-row items-stretch" : "flex-col",
			]}
			data-input-group
			data-layout={layout}
		>
			{slots.default?.()}
		</div>
	);
}
