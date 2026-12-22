// Browser behaviour for the Astro ContextMenu, which renders on the server only. It runs the menu as
// the other frameworks do: a right-click in the trigger area (or the context-menu key) opens it at
// the pointer, inside the window, and focuses its first item; arrows, Home, End and typeahead move
// between items; submenus open on hover or with the arrow keys; choosing an item, Escape, Tab or a
// click elsewhere closes it. Each change dispatches `openchange` (`{ open }`) from the root;
// checkbox and radio items dispatch `checkedchange` and `valuechange`. The build inlines this after
// every ContextMenu. It sets up each one once, and again after Astro's client-side navigations.
import { contextMenuPoint, fitInViewport } from "../../src/lib/menu";
import { closeSubmenus, closesMenu, focusFirstItem, inSubmenu, ownParts, setState, wireChoices, wireLevel, wireSubmenus } from "../shared/menu";
import { stillParsing } from "../shared/parsing";

const SCOPE = "[data-context-menu]";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="context-menu"]:not([data-context-menu-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.contextMenuReady = "";
		const trigger = ownParts(root, "[data-context-menu-trigger]", SCOPE)[0];
		const content = ownParts(root, "[data-menu-content]", SCOPE)[0];
		if (!trigger || !content) continue;
		let open = false;
		let returnFocus: HTMLElement | null = null;

		function set(next: boolean, restore = false) {
			if (next === open) return;
			open = next;
			setState([root, content!], open);
			if (!open) {
				closeSubmenus(root);
				if (restore) returnFocus?.focus();
				returnFocus = null;
			}
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		}

		wireLevel(content);
		wireSubmenus(root);
		wireChoices(root);
		trigger.addEventListener("contextmenu", (event) => {
			event.preventDefault();
			returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
			const point = contextMenuPoint(event.target, event.button, event.clientX, event.clientY);
			set(true);
			const fitted = fitInViewport(content, point);
			content.style.left = `${fitted.x}px`;
			content.style.top = `${fitted.y}px`;
			focusFirstItem(content);
		});
		root.addEventListener("click", (event) => {
			if (closesMenu(event.target, root)) set(false, true);
		});
		root.addEventListener("keydown", (event) => {
			if (!open) return;
			if (event.key === "Escape" && !inSubmenu(event.target, root)) set(false, true);
			else if (event.key === "Tab") set(false);
		});
		document.addEventListener("click", (event) => {
			if (open && root.isConnected && event.target instanceof Node && !content.contains(event.target)) set(false);
		});
	}
}

setUp();
const flag = "__butteruiContextMenu";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
