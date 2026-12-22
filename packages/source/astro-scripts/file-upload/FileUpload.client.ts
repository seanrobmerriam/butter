// Browser behaviour for the Astro FileUpload, which renders on the server only. The trigger and
// the dropzone open the picker (the dropzone also on Enter or Space), files dropped on the
// dropzone are taken, and the preview lists the files with remove buttons, as in the other
// frameworks. Files that don't match `accept` or exceed `maxSize` are listed as errors. Each change
// dispatches a `fileschange` event with `{ files }`; rejected files dispatch `reject` with
// `{ messages }`. The build inlines this after every FileUpload. It sets up each one once, and again
// after Astro's client-side navigations.
import { Cancel01Icon, File01Icon } from "../../src/icon/icons";
import { iconNodes, type HugeIconData } from "../../src/icon/icon-nodes";
import {
	formatFileSize,
	mergeFiles,
	previewItemClasses,
	previewRemoveClasses,
	setInputFiles,
	validateFiles,
} from "../../src/file-upload/files";
import { stillParsing } from "../shared/parsing";

const svgNs = "http://www.w3.org/2000/svg";

function icon(data: HugeIconData, extra = ""): SVGSVGElement {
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

/** The parts of `root` that belong to it, not to a FileUpload nested inside. */
function parts<T extends Element>(root: HTMLElement, slot: string): T[] {
	return [...root.querySelectorAll<T>(`[data-slot="${slot}"]`)].filter((part) => part.closest('[data-slot="file-upload"]') === root);
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="file-upload"]:not([data-file-upload-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.fileUploadReady = "";
		const disabled = root.dataset.disabled === "true";
		const multiple = root.dataset.multiple === "true";
		const accept = root.dataset.accept ?? "";
		const maxSize = Number(root.dataset.maxSize ?? "0");
		const input = parts<HTMLInputElement>(root, "file-upload-input")[0] ?? null;
		let files: File[] = [];
		let errors: string[] = [];

		if (input) {
			input.multiple = multiple;
			if (accept) input.accept = accept;
			input.disabled = disabled;
		}
		for (const trigger of parts<HTMLButtonElement>(root, "file-upload-trigger")) trigger.disabled = disabled;
		for (const zone of parts<HTMLElement>(root, "file-upload-dropzone")) {
			if (disabled) {
				zone.tabIndex = -1;
				zone.setAttribute("aria-disabled", "true");
			}
			const hint = zone.querySelector('[data-slot="file-upload-hint"]');
			if (hint && maxSize > 0) hint.textContent = `Up to ${formatFileSize(maxSize)} each`;
			zone.addEventListener("dragover", (event) => {
				event.preventDefault();
				if (!disabled) zone.dataset.dragOver = "true";
			});
			zone.addEventListener("dragleave", (event) => {
				if (event.relatedTarget instanceof Node && zone.contains(event.relatedTarget)) return;
				delete zone.dataset.dragOver;
			});
			zone.addEventListener("drop", (event) => {
				event.preventDefault();
				delete zone.dataset.dragOver;
				add(event.dataTransfer?.files ?? null);
			});
			// As a native button: Enter clicks at once, Space on release (and doesn't scroll the page).
			zone.addEventListener("keydown", (event) => {
				if (event.key === " ") event.preventDefault();
				if (event.key === "Enter" && !event.repeat) zone.click();
			});
			zone.addEventListener("keyup", (event) => {
				if (event.key === " ") zone.click();
			});
		}

		function render() {
			for (const list of parts<HTMLElement>(root, "file-upload-preview")) {
				list.replaceChildren(
					...files.map((file, index) => {
						const item = document.createElement("li");
						item.className = previewItemClasses;
						item.dataset.slot = "file-upload-item";
						const name = document.createElement("span");
						name.className = "flex-1 truncate";
						name.textContent = file.name;
						const size = document.createElement("span");
						size.className = "text-muted-foreground text-xs";
						size.textContent = formatFileSize(file.size);
						const remove = document.createElement("button");
						remove.type = "button";
						remove.className = previewRemoveClasses;
						remove.setAttribute("aria-label", `Remove ${file.name}`);
						remove.dataset.slot = "file-upload-remove";
						remove.dataset.index = String(index);
						remove.append(icon(Cancel01Icon));
						item.append(icon(File01Icon, "text-muted-foreground"), name, size, remove);
						return item;
					}),
				);
			}
			let box = parts<HTMLElement>(root, "file-upload-error")[0];
			if (errors.length === 0) {
				box?.remove();
			} else {
				if (!box) {
					box = document.createElement("div");
					box.dataset.slot = "file-upload-error";
					box.setAttribute("role", "alert");
					box.className = "space-y-1 text-sm text-destructive-foreground";
					root.append(box);
				}
				box.replaceChildren(
					...errors.map((message) => {
						const line = document.createElement("p");
						line.textContent = message;
						return line;
					}),
				);
			}
			setInputFiles(input, files);
		}

		function set(next: File[], nextErrors: string[]) {
			files = next;
			errors = nextErrors;
			render();
			root.dispatchEvent(new CustomEvent("fileschange", { bubbles: true, detail: { files: [...files] } }));
		}

		function add(incoming: FileList | File[] | null) {
			if (disabled || !incoming) return;
			const { valid, rejected } = validateFiles(incoming, accept, maxSize);
			const messages = rejected.map((rejection) => rejection.message);
			set(mergeFiles(files, valid, multiple), messages);
			if (messages.length > 0) root.dispatchEvent(new CustomEvent("reject", { bubbles: true, detail: { messages } }));
		}

		root.addEventListener("click", (event) => {
			if (!(event.target instanceof Element) || event.target === input) return;
			const remove = event.target.closest<HTMLElement>('[data-slot="file-upload-remove"]');
			if (remove && root.contains(remove)) {
				set(files.filter((_, i) => i !== Number(remove.dataset.index)), []);
				return;
			}
			const opener = event.target.closest('[data-slot="file-upload-trigger"], [data-slot="file-upload-dropzone"]');
			if (!disabled && opener && opener.closest('[data-slot="file-upload"]') === root) input?.click();
		});
		input?.addEventListener("change", () => add(input.files ? [...input.files] : null));
	}
}

setUp();
const flag = "__butteruiFileUpload";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
