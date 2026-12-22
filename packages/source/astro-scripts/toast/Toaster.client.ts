// Browser behaviour for the Astro Toaster, which renders on the server only. It listens for the
// events `toast()` sends and builds each toast with the same markup and classes as the other
// frameworks' Toasters: it dismisses itself after its duration (paused while the pointer or focus
// is on it), can carry an action, and is replaced in place by `toast.promise`. The build inlines
// this after every Toaster. It sets up each one once, and again after Astro's client-side
// navigations.
import { iconNodes, type HugeIconData } from "../../src/icon/icon-nodes";
import { Cancel01Icon } from "../../src/icon/icons";
import {
	toastActionClasses,
	toastClasses,
	toastDescriptionClasses,
	toastDismissClasses,
	toastIcon,
	toastRole,
	toastTitleClasses,
} from "../../src/toast/styles";
import { installToastGlobal, TOAST_EVENT, toastDetail, type ToastOptions } from "../../src/toast/toast";
import { stillParsing } from "../shared/parsing";

const SVG = "http://www.w3.org/2000/svg";
const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

function svgIcon(icon: HugeIconData, classes: string): SVGSVGElement {
	const svg = document.createElementNS(SVG, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("fill", "none");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("class", `icon ${classes}`);
	for (const node of iconNodes(icon)) {
		const group = document.createElementNS(SVG, "g");
		const shape = document.createElementNS(SVG, node.tag);
		for (const [name, value] of Object.entries(node)) {
			if (name === "key" || name === "tag" || value === undefined) continue;
			const target = ["opacity", "fill", "stroke", "strokeWidth", "strokeLinecap", "strokeLinejoin", "fillRule", "clipRule"].includes(name)
				? group
				: shape;
			target.setAttribute(kebab(name), String(value));
		}
		group.append(shape);
		svg.append(group);
	}
	return svg;
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, classes: string, text?: string): HTMLElementTagNameMap[K] {
	const el = document.createElement(tag);
	el.className = classes;
	if (text !== undefined) el.textContent = text;
	return el;
}

interface Live {
	el: HTMLElement;
	options: ToastOptions;
	timer?: ReturnType<typeof setTimeout>;
	startedAt: number;
	remaining: number;
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="toaster"]:not([data-toaster-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.toasterReady = "";
		installToastGlobal();
		const max = Number(root.dataset.max ?? 5);
		const dismissLabel = root.dataset.dismissLabel ?? "Dismiss notification";
		const live = new Map<string, Live>();

		function dismiss(id: string) {
			const item = live.get(id);
			if (!item) return;
			clearTimeout(item.timer);
			item.el.remove();
			live.delete(id);
		}
		function start(id: string, duration: number) {
			const item = live.get(id);
			if (!item) return;
			clearTimeout(item.timer);
			item.timer = undefined;
			if (duration <= 0) return;
			item.startedAt = Date.now();
			item.remaining = duration;
			item.timer = setTimeout(() => dismiss(id), duration);
		}
		function pause(id: string) {
			const item = live.get(id);
			if (!item?.timer) return;
			clearTimeout(item.timer);
			item.timer = undefined;
			item.remaining -= Date.now() - item.startedAt;
		}
		function resume(id: string) {
			const item = live.get(id);
			if (item && !item.timer && item.remaining > 0) start(id, item.remaining);
		}

		function render(id: string, options: ToastOptions): HTMLElement {
			const el = element("div", toastClasses);
			el.setAttribute("role", toastRole(options.type));
			el.dataset.toast = "";
			el.dataset.slot = "toast";
			el.dataset.type = options.type ?? "default";
			const icon = toastIcon(options.type);
			if (icon) el.append(svgIcon(icon.icon, icon.class));
			const body = element("div", "flex-1 space-y-1");
			if (options.title) body.append(element("p", toastTitleClasses, options.title));
			if (options.description) body.append(element("p", toastDescriptionClasses, options.description));
			if (options.action) {
				const action = element("button", toastActionClasses, options.action.label);
				action.type = "button";
				action.addEventListener("click", () => {
					live.get(id)?.options.action?.onClick();
					dismiss(id);
				});
				body.append(action);
			}
			el.append(body);
			const close = element("button", toastDismissClasses);
			close.type = "button";
			close.setAttribute("aria-label", dismissLabel);
			close.append(svgIcon(Cancel01Icon, "size-4"));
			close.addEventListener("click", () => dismiss(id));
			el.append(close);
			el.addEventListener("mouseenter", () => pause(id));
			el.addEventListener("mouseleave", () => resume(id));
			el.addEventListener("focusin", () => pause(id));
			el.addEventListener("focusout", () => resume(id));
			return el;
		}

		function show(id: string, options: ToastOptions) {
			const duration = options.duration ?? 4000;
			const existing = live.get(id);
			const el = render(id, options);
			if (existing) {
				existing.el.replaceWith(el);
				existing.el = el;
				existing.options = options;
			} else {
				while (live.size >= max) dismiss(live.keys().next().value as string);
				live.set(id, { el, options, startedAt: Date.now(), remaining: duration });
				root.append(el);
			}
			start(id, duration);
		}

		window.addEventListener(TOAST_EVENT, (event) => {
			if (!root.isConnected) return;
			const detail = toastDetail(event);
			if (detail?.kind === "show") show(detail.id, detail.options);
			else if (detail?.kind === "dismiss") dismiss(detail.id);
		});
	}
}

setUp();
const flag = "__butteruiToaster";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
