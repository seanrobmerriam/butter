export interface SeparatorProps {
	orientation?: "horizontal" | "vertical";
	/** Hides the separator from assistive technology. Set it to `false` when the division carries meaning. */
	decorative?: boolean;
	/** Text shown in the middle of the line, such as "or". */
	label?: string;
}

export default function Separator({ orientation = "horizontal", decorative = true, label }: SeparatorProps) {
	// A vertical separator stretches to the height of the flex row it sits in. With a label, the
	// root lays out a line, the label and a line.
	return (
		<div
			class={[
				"shrink-0",
				label
					? [
							"flex items-center text-xs text-muted-foreground",
							orientation === "horizontal" ? "w-full gap-3" : "flex-col self-stretch gap-2",
						]
					: ["bg-border", orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch"],
			]}
			role={decorative ? "none" : "separator"}
			data-slot="separator"
			data-orientation={orientation}
			aria-orientation={decorative ? undefined : orientation}
			aria-label={decorative ? undefined : label}
		>
			{label ? (
				<>
					<span class={["flex-1 bg-border", orientation === "horizontal" ? "h-px" : "w-px"]} />
					<span aria-hidden={decorative ? undefined : "true"}>{label}</span>
					<span class={["flex-1 bg-border", orientation === "horizontal" ? "h-px" : "w-px"]} />
				</>
			) : null}
		</div>
	);
}
