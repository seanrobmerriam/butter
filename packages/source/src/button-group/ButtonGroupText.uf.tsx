import { defineSlots, type Element } from "@uxfront/unframework";

export type ButtonGroupTextSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface ButtonGroupTextProps {
	size?: ButtonGroupTextSize;
}

const sizeStyles: Record<ButtonGroupTextSize, string> = {
	xs: "h-7 px-2.5 text-xs",
	sm: "h-8 px-3 text-xs",
	default: "h-9 px-3 text-sm",
	lg: "h-10 px-4 text-base",
	xl: "h-11 px-5 text-lg",
};

export default function ButtonGroupText({ size = "default" }: ButtonGroupTextProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span
			data-slot="button-group-text"
			data-size={size}
			class={[
				"inline-flex items-center justify-center font-medium text-muted-foreground bg-background border border-input rounded-md",
				sizeStyles[size],
			]}
		>
			{slots.default?.()}
		</span>
	);
}
