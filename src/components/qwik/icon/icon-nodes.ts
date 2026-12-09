/** One element's attributes in Hugeicons data, as `@hugeicons/core-free-icons` writes them. */
export interface HugeIconAttributes {
	readonly key?: string | number;
	readonly d?: string | number;
	readonly cx?: string | number;
	readonly cy?: string | number;
	readonly r?: string | number;
	readonly rx?: string | number;
	readonly ry?: string | number;
	readonly x?: string | number;
	readonly y?: string | number;
	readonly width?: string | number;
	readonly height?: string | number;
	readonly transform?: string | number;
	readonly opacity?: string | number;
	readonly fill?: string | number;
	readonly stroke?: string | number;
	readonly strokeWidth?: string | number;
	readonly strokeLinecap?: string | number;
	readonly strokeLinejoin?: string | number;
	readonly fillRule?: string | number;
	readonly clipRule?: string | number;
}

/**
 * Hugeicons data: a list of `[tag, attributes]` pairs, as `@hugeicons/core-free-icons` exports it.
 * Written as arrays rather than tuples, since a component prop can't take a tuple type.
 */
export type HugeIconData = readonly (readonly (string | HugeIconAttributes)[])[];

export type IconNodeTag = "path" | "circle" | "ellipse" | "rect";

export interface IconNode {
	key: string;
	tag: IconNodeTag;
	d?: string;
	cx?: string;
	cy?: string;
	r?: string;
	rx?: string;
	ry?: string;
	x?: string;
	y?: string;
	width?: string;
	height?: string;
	transform?: string;
	opacity?: string;
	fill?: string;
	stroke?: string;
	strokeWidth?: string;
	strokeLinecap?: LineCap;
	strokeLinejoin?: LineJoin;
	fillRule?: FillRule;
	clipRule?: FillRule;
}

export type FillRule = "evenodd" | "nonzero" | "inherit";
export type LineCap = "butt" | "round" | "square" | "inherit";
export type LineJoin = "miter" | "round" | "bevel" | "inherit";

const FILL_RULES: readonly string[] = ["evenodd", "nonzero", "inherit"];
const LINE_CAPS: readonly string[] = ["butt", "round", "square", "inherit"];
const LINE_JOINS: readonly string[] = ["miter", "round", "bevel", "inherit"];

const TAGS: readonly string[] = ["path", "circle", "ellipse", "rect"];
const ATTRS = [
	"d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "transform", "opacity",
	"fill", "stroke", "strokeWidth", "strokeLinecap", "strokeLinejoin", "fillRule", "clipRule",
] as const;

/** Normalizes icon data into typed nodes, dropping tags the icon component doesn't draw. */
export function iconNodes(icon: HugeIconData): IconNode[] {
	const nodes: IconNode[] = [];
	icon.forEach((entry, index) => {
		const [tag, raw] = entry;
		if (typeof tag !== "string" || !TAGS.includes(tag) || typeof raw !== "object") return;
		const node: IconNode = { key: String(raw.key ?? index), tag: tag as IconNodeTag };
		for (const name of ATTRS) {
			const value = raw[name];
			if (value === undefined) continue;
			const text = String(value);
			if (name === "fillRule" || name === "clipRule") {
				if (FILL_RULES.includes(text)) node[name] = text as FillRule;
			} else if (name === "strokeLinecap") {
				if (LINE_CAPS.includes(text)) node[name] = text as LineCap;
			} else if (name === "strokeLinejoin") {
				if (LINE_JOINS.includes(text)) node[name] = text as LineJoin;
			} else {
				node[name] = text;
			}
		}
		nodes.push(node);
	});
	return nodes;
}
