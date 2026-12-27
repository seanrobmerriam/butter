export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
	/** Without one, the line runs across the group: vertical in a horizontal group, and horizontal in a vertical one. */
	orientation?: ButtonGroupSeparatorOrientation;
}

export default function ButtonGroupSeparator({ orientation }: ButtonGroupSeparatorProps) {
	return (
		<div
			role="separator"
			aria-orientation={orientation}
			data-slot="button-group-separator"
			data-orientation={orientation}
			class={[
				"relative z-10 shrink-0 self-stretch bg-border",
				orientation === "horizontal"
					? "h-px w-full"
					: orientation === "vertical"
						? "w-px"
						: "w-px in-[[data-slot=button-group][data-orientation=vertical]]:h-px in-[[data-slot=button-group][data-orientation=vertical]]:w-auto",
			]}
		/>
	);
}
