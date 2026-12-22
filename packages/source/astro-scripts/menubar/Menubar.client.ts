// Browser behaviour for the Astro Menubar, which renders on the server only. Its menus can't share
// ids or the open menu through context there, so this links each menu's trigger and content and
// runs the bar as the other frameworks do: one tab stop; a trigger's click (or ArrowDown) opens
// its menu; while one is open, pointing at or focusing another trigger switches to it; Left and
// Right (swapped right to left) move between menus; arrows, Home, End and typeahead move between
// items; choosing an item, Escape, Tab or a click outside closes the menu. Each change dispatches
// `openchange` (`{ menu }`, the open menu's index or `null`) from the root; checkbox and radio
// items dispatch `checkedchange` and `valuechange`. The build inlines this after every Menubar. It
// sets up each one once, and again after Astro's client-side navigations.
import { isRtl } from "../../src/lib/menu";
import { adjacentMenu, menuContent, menuTrigger, rovingTriggers, stepMegaItem, within } from "../../src/menubar/menubar-nav";
import { closeSubmenus, closesMenu, focusFirstItem, inSubmenu, nextCount, ownParts, setState, wireChoices, wireLevel, wireSubmenus } from "../shared/menu";
import { stillParsing } from "../shared/parsing";

const SCOPE = "[data-menubar]";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="menubar"]:not([data-menubar-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.menubarReady = "";
		const menus = ownParts(root, "[data-menubar-menu]", SCOPE);
		const ids: string[] = [];
		for (const menu of menus) {
			const id = `butterui-menubar-${nextCount()}`;
			ids.push(id);
			menu.dataset.menuId = id;
			const trigger = menu.querySelector<HTMLElement>("[data-menubar-trigger]");
			const content = menu.querySelector<HTMLElement>("[data-menu-content]");
			if (!trigger || !content) continue;
			trigger.dataset.menuId = id;
			content.dataset.menuId = id;
			content.id = `${id}-content`;
			trigger.setAttribute("aria-controls", content.id);
			wireLevel(content);
		}
		wireSubmenus(root);
		wireChoices(root);
		rovingTriggers(root, null);
		let active: string | null = null;

		function set(next: string | null, focus: "items" | "trigger" | null = null) {
			if (next === active) return;
			const previous = active;
			active = next;
			for (const id of ids) {
				const open = id === active;
				const trigger = menuTrigger(root, id);
				const content = menuContent(root, id);
				setState([trigger, content].filter((part): part is HTMLElement => part !== null), open);
				if (!open && content) closeSubmenus(content);
			}
			if (focus === "items" && active !== null) focusFirstItem(menuContent(root, active));
			if (focus === "trigger" && previous !== null) menuTrigger(root, previous)?.focus();
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { menu: active === null ? null : ids.indexOf(active) } }));
		}

		const ownTrigger = (target: EventTarget | null) => {
			const trigger = target instanceof Element ? target.closest<HTMLElement>("[data-menubar-trigger]") : null;
			return trigger && trigger.closest(SCOPE) === root ? trigger : null;
		};
		const follow = (target: EventTarget | null) => {
			const menu = ownTrigger(target)?.dataset.menuId;
			if (active !== null && menu !== undefined && menu !== active) set(menu, "items");
		};

		root.addEventListener("click", (event) => {
			const menu = ownTrigger(event.target)?.dataset.menuId;
			if (menu !== undefined) set(active === menu ? null : menu, active === menu ? null : "items");
			else if (closesMenu(event.target, root)) set(null, "trigger");
		});
		root.addEventListener("mouseover", (event) => follow(event.target));
		root.addEventListener("focusin", (event) => {
			rovingTriggers(root, ownTrigger(event.target));
			follow(event.target);
		});
		root.addEventListener("keydown", (event) => {
			const target = event.target;
			if (["ArrowLeft", "ArrowRight", "ArrowDown"].includes(event.key)) event.preventDefault();
			if (event.key === "Escape" && active !== null && !inSubmenu(target, root)) return set(null, "trigger");
			if (event.key === "Tab") return set(null);
			if (!["ArrowLeft", "ArrowRight", "ArrowDown"].includes(event.key)) return;
			if (inSubmenu(target, root) || within(target, "[data-menu-sub-trigger]")) return;
			const trigger = ownTrigger(target);
			if (event.key === "ArrowDown") {
				if (trigger?.dataset.menuId) set(trigger.dataset.menuId, "items");
				return;
			}
			const step = (event.key === "ArrowRight") !== isRtl(root) ? 1 : -1;
			if (within(target, "[data-menu-mega-item]")) return stepMegaItem(target, step);
			const from = trigger?.dataset.menuId ?? active;
			if (!from) return;
			const next = adjacentMenu(root, from, step);
			if (next === null) return;
			if (trigger && active === null) menuTrigger(root, next)?.focus();
			else set(next, "items");
		});
		// Enter and Space on a mega item that isn't a link click it, as on a button.
		root.addEventListener("keydown", (event) => {
			const item = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-menu-mega-item]") : null;
			if (item && item.tagName !== "A" && (event.key === "Enter" || event.key === " ")) {
				event.preventDefault();
				item.click();
			}
		});
		document.addEventListener("click", (event) => {
			if (active !== null && root.isConnected && event.target instanceof Node && !root.contains(event.target)) set(null);
		});
	}
}

setUp();
const flag = "__butteruiMenubar";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
