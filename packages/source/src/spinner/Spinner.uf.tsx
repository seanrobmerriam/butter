import { defineOptions } from "@uxfront/unframework";
import HugeIcon, { type HugeIconSize } from "../icon/HugeIcon.uf.tsx";
import { Loading03Icon } from "../icon/icons";

export interface SpinnerProps {
	/** A named size, as on Icon, or a number of pixels. */
	size?: HugeIconSize | number;
	/** Read out to screen readers, not shown. */
	label?: string;
	/** A CSS colour for the spinner. Without one, it uses the text colour. */
	color?: string;
}

export default function Spinner({ size = "lg", label = "Loading", color, ...rest }: SpinnerProps) {
	// Attributes (class, style) style the icon, not the status wrapper. The wrapper is a real
	// inline box: `display: contents` would drop its status role in some browsers.
	defineOptions({ inheritAttrs: false });
	return (
		<span role="status" class="inline-flex" data-slot="spinner" data-size={typeof size === "string" ? size : undefined}>
			<HugeIcon icon={Loading03Icon} size={size} color={color} class="animate-spin" {...rest} />
			<span class="sr-only">{label}</span>
		</span>
	);
}
