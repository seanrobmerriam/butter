export interface SeparatorProps {
	orientation?: "horizontal" | "vertical";
	/** A purely visual separator, hidden from assistive technology. */
	decorative?: boolean;
}

export default function Separator({ orientation = "horizontal", decorative = true }: SeparatorProps) {
	return (
		<div
			class={["not-prose shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]"]}
			role={decorative ? "none" : "separator"}
			aria-orientation={decorative ? undefined : orientation}
		/>
	);
}
