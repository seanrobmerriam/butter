export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
	orientation?: ButtonGroupSeparatorOrientation;
}

export default function ButtonGroupSeparator({ orientation = "vertical" }: ButtonGroupSeparatorProps) {
	return (
		<div
			role="separator"
			aria-orientation={orientation}
			class={["bg-border self-stretch", orientation === "horizontal" ? "h-px w-full" : "w-px"]}
		/>
	);
}
