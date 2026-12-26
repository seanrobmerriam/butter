import "./HugeIcon.css";
import { iconNodes, type HugeIconData } from "./icon-nodes";

export type HugeIconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export interface HugeIconProps {
	icon: HugeIconData;
	/** A named size, or a number of pixels. Without one, the icon is 1em, the size of the text around it. */
	size?: HugeIconSize | number;
	/** A CSS colour for the icon's strokes. Without one, it uses the text colour (`currentColor`). */
	color?: string;
	/** Names the icon for screen readers. Without one, the icon is decorative and hidden from them. */
	label?: string;
}

// 12, 16, 20, 24, 28 and 32 pixels.
const sizeClasses: Record<HugeIconSize, string> = {
	xs: "size-3",
	sm: "size-4",
	md: "size-5",
	lg: "size-6",
	xl: "size-7",
	"2xl": "size-8",
};

// Renders a Hugeicons stroke icon from `@hugeicons/core-free-icons` data.
export default function HugeIcon({ icon, size, color, label }: HugeIconProps) {
	// The 1em default lives in HugeIcon.css, in a low-priority layer, so a size class the caller
	// passes (or a parent's `[&_svg]:size-4`) wins over it. A colour set as a style wins over
	// colour classes, which an SVG `color` attribute doesn't.
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			role={label ? "img" : undefined}
			aria-label={label}
			aria-hidden={label ? undefined : "true"}
			style={{
				width: typeof size === "number" ? `${size}px` : undefined,
				height: typeof size === "number" ? `${size}px` : undefined,
				color,
			}}
			class={["icon", typeof size === "string" ? sizeClasses[size] : null]}
			data-slot="icon"
			data-size={typeof size === "string" ? size : undefined}
		>
			{iconNodes(icon).map((node) => (
				<g
					key={node.key}
					opacity={node.opacity}
					fill={node.fill}
					stroke={node.stroke}
					stroke-width={node.strokeWidth}
					stroke-linecap={node.strokeLinecap}
					stroke-linejoin={node.strokeLinejoin}
					fill-rule={node.fillRule}
					clip-rule={node.clipRule}
				>
					{node.tag === "path" ? <path d={node.d} /> : null}
					{node.tag === "circle" ? (
						<circle cx={node.cx} cy={node.cy} r={node.r} transform={node.transform} />
					) : null}
					{node.tag === "ellipse" ? (
						<ellipse cx={node.cx} cy={node.cy} rx={node.rx} ry={node.ry} transform={node.transform} />
					) : null}
					{node.tag === "rect" ? (
						<rect
							x={node.x}
							y={node.y}
							width={node.width}
							height={node.height}
							rx={node.rx}
							transform={node.transform}
						/>
					) : null}
				</g>
			))}
		</svg>
	);
}
