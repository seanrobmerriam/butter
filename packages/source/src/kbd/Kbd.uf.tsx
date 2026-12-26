import { defineSlots, type Element } from "@uxfront/unframework";

export type KbdSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface KbdProps {
	size?: KbdSize;
}

const sizeStyles: Record<KbdSize, string> = {
	xs: "h-4 min-w-4 px-1 text-[9px]",
	sm: "h-4.5 min-w-4.5 px-1 text-[10px]",
	default: "h-5 min-w-5 px-1.5 text-[10px]",
	lg: "h-6 min-w-6 px-2 text-xs",
	xl: "h-7 min-w-7 px-2 text-sm",
};

export default function Kbd({ size = "default" }: KbdProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<kbd
			class={[
				"inline-flex items-center justify-center rounded border border-border bg-muted font-mono font-medium text-muted-foreground select-none",
				sizeStyles[size],
			]}
			data-slot="kbd"
			data-size={size}
		>
			{slots.default?.()}
		</kbd>
	);
}
