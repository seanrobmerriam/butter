import { defineOptions } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Loading03Icon } from "../icon/icons";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerProps {
	size?: SpinnerSize;
	/** Accessible loading announcement for screen readers */
	label?: string;
	color?: string;
}

const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };

export default function Spinner({ size = "default", label = "Loading", color, ...rest }: SpinnerProps) {
	// Attributes (class, style) style the icon, not the status wrapper.
	defineOptions({ inheritAttrs: false });
	return (
		<span role="status" class="contents">
			<HugeIcon
				icon={Loading03Icon}
				color={color}
				class={["animate-spin text-muted-foreground", sizeStyles[size]]}
				{...rest}
			/>
			<span class="sr-only">{label}</span>
		</span>
	);
}
