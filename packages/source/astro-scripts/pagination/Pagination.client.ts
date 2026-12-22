// Browser behaviour for the Astro Pagination, which renders on the server only. With `href`, its
// pages are links and need no script. Without it, they're buttons: this moves the current page,
// rebuilds the pages around it (as the other frameworks do), updates previous and next, and
// dispatches a `pagechange` event on the nav with `{ page }`. The build inlines this after every
// Pagination. It sets up each one once, and again after Astro's client-side navigations.
import { MoreHorizontalIcon } from "../../src/icon/icons";
import { iconNodes } from "../../src/icon/icon-nodes";
import { ellipsisSizes, pageItems } from "../../src/pagination/pages";
import { stillParsing } from "../shared/parsing";

const svgNs = "http://www.w3.org/2000/svg";

function ellipsisItem(size: string): HTMLLIElement {
	const li = document.createElement("li");
	const span = document.createElement("span");
	span.className = `flex items-center justify-center ${ellipsisSizes[size as keyof typeof ellipsisSizes] ?? ellipsisSizes.default}`;
	span.dataset.slot = "pagination-ellipsis";
	const svg = document.createElementNS(svgNs, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("fill", "none");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("class", "icon");
	for (const node of iconNodes(MoreHorizontalIcon)) {
		const g = document.createElementNS(svgNs, "g");
		if (node.stroke) g.setAttribute("stroke", node.stroke);
		if (node.strokeWidth) g.setAttribute("stroke-width", node.strokeWidth);
		if (node.strokeLinecap) g.setAttribute("stroke-linecap", node.strokeLinecap);
		if (node.strokeLinejoin) g.setAttribute("stroke-linejoin", node.strokeLinejoin);
		if (node.fill) g.setAttribute("fill", node.fill);
		const shape = document.createElementNS(svgNs, node.tag);
		for (const name of ["d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "transform"] as const) {
			const value = node[name];
			if (value !== undefined) shape.setAttribute(name, value);
		}
		g.append(shape);
		svg.append(g);
	}
	const label = document.createElement("span");
	label.className = "sr-only";
	label.textContent = "More pages";
	span.append(svg, label);
	li.append(span);
	return li;
}

function setUp() {
	for (const nav of document.querySelectorAll<HTMLElement>("nav[data-slot=pagination]:not([data-pagination-ready])")) {
		if (stillParsing(nav)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (nav.closest("astro-island")) continue;
		nav.dataset.paginationReady = "";
		const list = nav.querySelector("ul");
		const pageButton = nav.querySelector<HTMLButtonElement>("button[data-slot=pagination-link]");
		if (!list || !pageButton) continue;
		const previous = nav.querySelector<HTMLButtonElement>("button[data-slot=pagination-previous]");
		const next = nav.querySelector<HTMLButtonElement>("button[data-slot=pagination-next]");
		const template = pageButton.closest("li")!.cloneNode(true) as HTMLLIElement;
		const total = Number(nav.dataset.total);
		const siblings = Number(nav.dataset.siblings ?? 1);
		const size = nav.dataset.size ?? "default";
		let page = Number(nav.dataset.page ?? 1);

		function render(focusPage: boolean) {
			nav.dataset.page = String(page);
			const items = pageItems(page, total, siblings).map((item) => {
				if (item.page === null) return ellipsisItem(size);
				const li = template.cloneNode(true) as HTMLLIElement;
				const button = li.querySelector("button")!;
				button.textContent = String(item.page);
				button.dataset.page = String(item.page);
				if (item.page === page) button.setAttribute("aria-current", "page");
				else button.removeAttribute("aria-current");
				return li;
			});
			const lis = [...list!.children];
			for (const li of lis.slice(1, -1)) li.remove();
			lis[lis.length - 1].before(...items);
			if (previous) previous.disabled = page <= 1;
			if (next) next.disabled = page >= total;
			if (focusPage) nav.querySelector<HTMLButtonElement>("button[aria-current=page]")?.focus();
		}

		nav.addEventListener("click", (event) => {
			const button = (event.target as Element).closest("button");
			if (!button || button.disabled || !nav.contains(button)) return;
			const slot = button.dataset.slot;
			const target =
				slot === "pagination-previous" ? page - 1 : slot === "pagination-next" ? page + 1 : Number(button.dataset.page);
			if (!Number.isFinite(target) || target < 1 || target > total || target === page) return;
			page = target;
			render(slot === "pagination-link");
			nav.dispatchEvent(new CustomEvent("pagechange", { bubbles: true, detail: { page } }));
		});
	}
}

setUp();
const flag = "__butteruiPagination";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
