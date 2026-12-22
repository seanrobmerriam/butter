// Browser behaviour for the Astro DropdownMenu, which renders on the server only. Its parts can't
// share ids or the open state through context there, so this links them and runs the menu as the
// other frameworks do: the trigger (or ArrowDown on it) opens it and focuses the first item; arrows,
// Home, End and typeahead move between items; submenus open on hover or with the arrow keys;
// choosing an item, Escape, Tab or a click outside closes it. Each change dispatches `openchange`
// (`{ open }`) from the root; checkbox and radio items dispatch `checkedchange` and `valuechange`.
// The build inlines this after every DropdownMenu. It sets up each one once, and again after
// Astro's client-side navigations.
import {
	closeSubmenus,
	closesMenu,
	focusFirstItem,
	inSubmenu,
	nextCount,
	ownParts,
	setState,
	wireChoices,
	wireLevel,
	wireSubmenus,
} from "../shared/menu";
import { stillParsing } from "../shared/parsing";

const SCOPE = "[data-dropdown]";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="dropdown-menu"]:not([data-dropdown-menu-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.dropdownMenuReady = "";
		const trigger = ownParts(root, "[data-menu-trigger]", SCOPE)[0];
		const content = ownParts(root, "[data-menu-content]", SCOPE)[0];
		if (!trigger || !content) continue;
		content.id ||= `butterui-dropdown-menu-${nextCount()}`;
		trigger.setAttribute("aria-controls", content.id);
		const keepOpen = root.hasAttribute("data-keep-open");
		let open = false;

		function set(next: boolean, focus: "items" | "trigger" | null = null) {
			if (next === open) return;
			open = next;
			setState([root, trigger!, content!], open);
			if (!open) closeSubmenus(root);
			if (focus === "items") focusFirstItem(content!);
			if (focus === "trigger") trigger!.focus();
			root.dispatchEvent(new CustomEvent("openchange", { bubbles: true, detail: { open } }));
		}

		wireLevel(content);
		wireSubmenus(root);
		wireChoices(root);
		trigger.addEventListener("keydown", (event) => {
			if (event.key === "ArrowDown") event.preventDefault();
			if (event.key === "ArrowDown" && !open) set(true, "items");
		});
		root.addEventListener("click", (event) => {
			const target = event.target instanceof Element ? event.target : null;
			if (target?.closest("[data-menu-trigger]") === trigger) set(!open, open ? null : "items");
			else if (!keepOpen && closesMenu(target, root)) set(false, "trigger");
		});
		root.addEventListener("keydown", (event) => {
			if (!open) return;
			if (event.key === "Escape" && !inSubmenu(event.target, root)) set(false, "trigger");
			else if (event.key === "Tab") set(false);
		});
		document.addEventListener("click", (event) => {
			if (open && root.isConnected && event.target instanceof Node && !root.contains(event.target)) set(false);
		});
		if (root.dataset.state === "open") {
			setState([root, trigger, content], true);
			open = true;
		}
	}
}

setUp();
const flag = "__butteruiDropdownMenu";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
