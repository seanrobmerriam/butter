import { defineSlots, type Element } from "@uxfront/unframework";

export type AvatarSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface AvatarProps {
	size?: AvatarSize;
}

// 24, 32, 40, 48 and 64 pixels. The fallback's initials take the text size.
const sizeStyles: Record<AvatarSize, string> = {
	xs: "size-6 text-[10px]",
	sm: "size-8 text-xs",
	default: "size-10 text-sm",
	lg: "size-12 text-base",
	xl: "size-16 text-lg",
};

export default function Avatar({ size = "default" }: AvatarProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<span class={["relative flex shrink-0 overflow-hidden rounded-full", sizeStyles[size]]} data-slot="avatar" data-size={size}>
			{slots.default?.()}
		</span>
	);
}
