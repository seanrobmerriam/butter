import { defineSlots, type Element } from "@uxfront/unframework";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarProps {
	size?: AvatarSize;
}

const sizeStyles: Record<AvatarSize, string> = { sm: "size-8", default: "size-10", lg: "size-12" };

export default function Avatar({ size = "default" }: AvatarProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return <span class={["relative flex shrink-0 overflow-hidden rounded-full", sizeStyles[size]]}>{slots.default?.()}</span>;
}
