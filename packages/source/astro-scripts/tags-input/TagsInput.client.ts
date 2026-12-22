// Browser behaviour for the Astro TagsInput, which renders on the server only. Turns the field's
// text into tags on Enter, a comma or leaving it, removes the last tag on Backspace in the empty
// field, and removes a tag with its button, as the other frameworks do. Each change rebuilds the
// tags (with their hidden inputs) and dispatches a `valuechange` event with `{ value }`. The build
// inlines this after every TagsInput. It sets up each one once, and again after Astro's client-side
// navigations.
import { Cancel01Icon } from "../../src/icon/icons";
import { iconNodes } from "../../src/icon/icon-nodes";
import { addTags, removeClasses, tagClasses } from "../../src/tags-input/tags";
import { stillParsing } from "../shared/parsing";

const svgNs = "http://www.w3.org/2000/svg";

function icon(): SVGSVGElement {
	const svg = document.createElementNS(svgNs, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("fill", "none");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("class", "icon");
	for (const node of iconNodes(Cancel01Icon)) {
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

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="tags-input"]:not([data-tags-input-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.tagsInputReady = "";
		const field = root.querySelector<HTMLInputElement>('[data-slot="tags-input-field"]');
		if (!field || field.disabled) continue;
		const max = root.dataset.max ? Number(root.dataset.max) : undefined;
		const name = root.dataset.name;
		const placeholder = field.placeholder;
		let tags = [...root.querySelectorAll('[data-slot="tags-input-tag"]')].map((tag) => tag.firstElementChild?.textContent ?? "");

		function render() {
			for (const tag of root.querySelectorAll('[data-slot="tags-input-tag"]')) tag.remove();
			for (const [index, text] of tags.entries()) {
				const tag = document.createElement("span");
				tag.className = tagClasses;
				tag.dataset.slot = "tags-input-tag";
				const label = document.createElement("span");
				label.textContent = text;
				const remove = document.createElement("button");
				remove.type = "button";
				remove.className = removeClasses;
				remove.setAttribute("aria-label", `Remove ${text}`);
				remove.append(icon());
				remove.addEventListener("click", (event) => {
					event.stopPropagation();
					set(tags.filter((_, i) => i !== index));
					field!.focus();
				});
				tag.append(label, remove);
				if (name) {
					const hidden = document.createElement("input");
					hidden.type = "hidden";
					hidden.name = name;
					hidden.value = text;
					tag.append(hidden);
				}
				field!.before(tag);
			}
			field!.placeholder = max !== undefined && tags.length >= max ? "" : placeholder;
		}

		function set(next: string[]) {
			if (next === tags) return;
			tags = next;
			render();
			root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value: [...tags] } }));
		}

		function commit() {
			set(addTags(tags, field!.value, max));
			field!.value = "";
		}

		// The server-rendered remove buttons get the same handler by rebuilding the tags once.
		render();
		root.addEventListener("click", () => field.focus());
		field.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === ",") {
				event.preventDefault();
				commit();
			} else if (event.key === "Backspace" && field.value === "" && tags.length > 0) {
				set(tags.slice(0, -1));
			}
		});
		field.addEventListener("blur", commit);
	}
}

setUp();
const flag = "__butteruiTagsInput";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
