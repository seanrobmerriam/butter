import { defineSlots, type Element } from "@uxfront/unframework";

export type EmptySize = "xs" | "sm" | "default" | "lg" | "xl";

export interface EmptyProps {
	/** Scales the padding, the icon and the text together. */
	size?: EmptySize;
	/** Draws a dashed border around the area, as for an empty list or a drop zone. */
	outline?: boolean;
}

// Each size sets the padding and gap, and reaches into the parts for the icon and text sizes.
// Classes are written out in full so Tailwind can find them.
const sizeStyles: Record<EmptySize, string> = {
	xs: "gap-2 px-3 py-4 [&_[data-slot=empty-icon]]:p-2 [&_[data-slot=empty-icon]_svg]:size-4 [&_[data-slot=empty-title]]:text-xs [&_[data-slot=empty-description]]:text-xs",
	sm: "gap-2.5 px-4 py-6 [&_[data-slot=empty-icon]]:p-2 [&_[data-slot=empty-icon]_svg]:size-4 [&_[data-slot=empty-title]]:text-sm [&_[data-slot=empty-description]]:text-xs",
	default: "gap-3 px-4 py-8 [&_[data-slot=empty-icon]]:p-2.5 [&_[data-slot=empty-icon]_svg]:size-5 [&_[data-slot=empty-title]]:text-sm [&_[data-slot=empty-description]]:text-sm",
	lg: "gap-4 px-6 py-12 [&_[data-slot=empty-icon]]:p-3 [&_[data-slot=empty-icon]_svg]:size-6 [&_[data-slot=empty-title]]:text-base [&_[data-slot=empty-description]]:text-sm",
	xl: "gap-5 px-8 py-16 [&_[data-slot=empty-icon]]:p-3.5 [&_[data-slot=empty-icon]_svg]:size-7 [&_[data-slot=empty-title]]:text-lg [&_[data-slot=empty-description]]:text-base",
};

export default function Empty({ size = "default", outline = false }: EmptyProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class={[
				"flex flex-col items-center justify-center text-center",
				sizeStyles[size],
				outline ? "rounded-lg border border-dashed" : null,
			]}
			data-slot="empty"
			data-size={size}
		>
			{slots.default?.()}
		</div>
	);
}
