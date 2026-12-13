import { iconNodes, type HugeIconData } from "./icon-nodes";

export type HugeIconSize = "xs" | "sm" | "base" | "md" | "lg" | "xl";

export interface HugeIconProps {
	icon: HugeIconData;
	/** Named Tailwind size tokens, or a number (pixels) for width/height */
	size?: HugeIconSize | number;
	/** Forwarded to the root SVG (e.g. currentColor context) */
	color?: string;
}

const sizeClasses: Record<HugeIconSize, string> = {
	xs: "size-3",
	sm: "size-4",
	base: "size-5",
	md: "size-6",
	lg: "size-7",
	xl: "size-8",
};

/** Renders a Hugeicons stroke icon from `@hugeicons/core-free-icons` data. */
export default function HugeIcon({ icon, size, color }: HugeIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden="true"
			color={color}
			style={typeof size === "number" ? { width: `${size}px`, height: `${size}px` } : undefined}
			class={["icon", typeof size === "string" ? sizeClasses[size] : null]}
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
