// Browser behaviour for the Astro NavigationMenu, which renders on the server only. Its parts can't
// share the open item or ids through context there, so this links each trigger to its panel and
// opens and closes them as the other frameworks do: pointing at an item or clicking its trigger
// opens its panel, Down on a trigger also focuses the panel's first link, Up and Down move between
// a panel's links, Left and Right between the top-level triggers and links (swapped right to left),
// and Escape, a click outside, or focus or the pointer leaving closes it. Each change dispatches an
// `openchange` event with `{ open, index }`, the open item's index among the menu's items or -1.
// The build inlines this after every NavigationMenu. It sets up each one once, and again after
// Astro's client-side navigations.
// This script is inlined once per component on the page, so the id counter lives on window.
import { stillParsing } from "../shared/parsing";

function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

const CLOSE_DELAY = 150;

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="navigation-menu"]:not([data-navigation-menu-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.navigationMenuReady = "";
		const mine = (element: Element) => element.closest("[data-navigation-menu]") === root;
		const items = [...root.querySelectorAll<HTMLElement>("[data-navigation-menu-item]")].filter(mine);
		const id = `butterui-navigation-menu-${nextCount()}`;
		const parts = items.map((item, index) => {
			const own = (selector: string) => [...item.querySelectorAll<HTMLElement>(selector)].find((part) => part.closest("[data-navigation-menu-item]") === item) ?? null;
			const trigger = own("[data-navigation-menu-trigger]");
			const content = own("[data-navigation-menu-content]");
			if (trigger && content) {
				trigger.id = `${id}-trigger-${index}`;
				content.id = `${id}-content-${index}`;
				trigger.setAttribute("aria-controls", content.id);
			}
			return { item, trigger, content };
		});
		let active = -1;
		let timer: ReturnType<typeof setTimeout> | undefined;

		function render() {
			parts.forEach(({ trigger, content }, index) => {
				const state = index === active ? "open" : "closed";
				if (trigger) {
					trigger.dataset.state = state;
					trigger.setAttribute("aria-expanded", String(index === active));
				}
				if (content) content.dataset.state = state;
			});
		}

		function set(next: number) {
			clearTimeout(timer);
			if (next === active) return;
			active = next;
			render();
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open: active !== -1, index: active } }));
		}

		function scheduleClose() {
			clearTimeout(timer);
			timer = setTimeout(() => set(-1), CLOSE_DELAY);
		}

		const indexOf = (target: EventTarget | null) =>
			target instanceof Element ? parts.findIndex(({ item }) => item.contains(target)) : -1;
		const links = (index: number) =>
			parts[index]?.content ? [...parts[index]!.content!.querySelectorAll<HTMLElement>("a, button")] : [];
		const topLevel = () =>
			[...root.querySelectorAll<HTMLElement>("[data-navigation-menu-trigger], [data-navigation-menu-link][data-variant=trigger]")].filter(
				(element) => mine(element) && !element.closest("[data-navigation-menu-content]"),
			);

		root.addEventListener("click", (event) => {
			const index = indexOf(event.target);
			const trigger = parts[index]?.trigger;
			if (!trigger || !(event.target instanceof Node) || !trigger.contains(event.target)) return;
			// Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
			set(event.detail === 0 && active === index ? -1 : index);
		});
		root.addEventListener("mouseover", (event) => {
			const index = indexOf(event.target);
			clearTimeout(timer);
			if (index !== -1 && parts[index]!.trigger) set(index);
		});
		root.addEventListener("mouseleave", scheduleClose);
		root.addEventListener("focusin", () => clearTimeout(timer));
		root.addEventListener("focusout", (event) => {
			const next = event.relatedTarget;
			if (active !== -1 && !(next instanceof Node && parts[active]!.item.contains(next))) scheduleClose();
		});
		root.addEventListener("keydown", (event) => {
			const target = event.target;
			const index = indexOf(target);
			if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(event.key)) event.preventDefault();
			if (event.key === "Escape" && active !== -1) {
				const trigger = parts[active]!.trigger;
				set(-1);
				trigger?.focus();
			} else if (event.key === "ArrowDown" && index !== -1 && target === parts[index]!.trigger) {
				set(index);
				links(index)[0]?.focus();
			} else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
				const tops = topLevel();
				const at = tops.findIndex((element) => element === target);
				if (at === -1) return;
				const rtl = getComputedStyle(root).direction === "rtl";
				const step = (event.key === "ArrowRight") !== rtl ? 1 : -1;
				tops[(at + step + tops.length) % tops.length]?.focus();
			} else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && index !== -1) {
				const list = links(index);
				const at = list.findIndex((link) => link === target);
				if (at === -1) return;
				list[(at + (event.key === "ArrowDown" ? 1 : -1) + list.length) % list.length]?.focus();
			}
		});
		document.addEventListener("click", (event) => {
			if (active !== -1 && event.target instanceof Node && root.isConnected && !root.contains(event.target)) set(-1);
		});
		render();
	}
}

setUp();
const flag = "__butteruiNavigationMenu";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
