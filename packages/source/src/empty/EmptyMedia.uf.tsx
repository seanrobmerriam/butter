import { defineSlots, type Element } from "@uxfront/unframework";

export interface EmptyMediaProps {
	variant?: "default" | "icon";
}

export default function EmptyMedia({ variant = "default" }: EmptyMediaProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class={[
				"flex items-center justify-center",
				variant === "icon"
					? "rounded-full bg-muted/60 p-2.5 [&_svg]:size-5 [&_svg]:text-muted-foreground"
					: null,
			]}
		>
			{slots.default?.()}
		</div>
	);
}
