import { iconNodes, type HugeIconData } from "../../src/icon/icon-nodes";

const svgNs = "http://www.w3.org/2000/svg";

/** The SVG that HugeIcon renders for an icon, for scripts that build elements. */
export function icon(data: HugeIconData, extra = ""): SVGSVGElement {
	const svg = document.createElementNS(svgNs, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("fill", "none");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("class", `icon ${extra}`.trim());
	for (const node of iconNodes(data)) {
		const g = document.createElementNS(svgNs, "g");
		if (node.stroke) g.setAttribute("stroke", node.stroke);
		if (node.strokeWidth) g.setAttribute("stroke-width", node.strokeWidth);
		if (node.strokeLinecap) g.setAttribute("stroke-linecap", node.strokeLinecap);
		if (node.strokeLinejoin) g.setAttribute("stroke-linejoin", node.strokeLinejoin);
		if (node.fill) g.setAttribute("fill", node.fill);
		const shape = document.createElementNS(svgNs, node.tag);
		if (node.d) shape.setAttribute("d", node.d);
		g.append(shape);
		svg.append(g);
	}
	return svg;
}
