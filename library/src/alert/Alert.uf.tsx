import { defineSlots, type Element } from "@uxfront/unframework";

export type AlertVariant = "default" | "destructive" | "success" | "warning" | "info";

export interface AlertProps {
	variant?: AlertVariant;
}

const baseStyles =
	"relative w-full rounded-lg p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4";

const variantStyles: Record<AlertVariant, string> = {
	default: "bg-muted/80 text-foreground [&>svg]:text-foreground",
	destructive: "bg-destructive/5 text-foreground [&>svg]:text-destructive",
	success: "bg-success/5 text-foreground [&>svg]:text-success",
	warning: "bg-warning/5 text-foreground [&>svg]:text-warning",
	info: "bg-info/5 text-foreground [&>svg]:text-info",
};

export default function Alert({ variant = "default" }: AlertProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div role="alert" class={[baseStyles, variantStyles[variant]]}>
			{slots.default?.()}
		</div>
	);
}
