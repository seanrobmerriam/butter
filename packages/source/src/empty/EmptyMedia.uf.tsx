import { defineSlots, type Element } from "@uxfront/unframework";

export interface EmptyMediaProps {
	/** `icon` sets an icon in a muted circle, sized by the Empty's size. `default` shows the content as it is, such as an image. */
	variant?: "default" | "icon";
}

export default function EmptyMedia({ variant = "default" }: EmptyMediaProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			data-slot={variant === "icon" ? "empty-icon" : "empty-media"}
			data-variant={variant}
			class={[
				"flex items-center justify-center",
				variant === "icon"
					? "rounded-full bg-muted/60 [&_svg]:text-muted-foreground"
					: null,
			]}
		>
			{slots.default?.()}
		</div>
	);
}
