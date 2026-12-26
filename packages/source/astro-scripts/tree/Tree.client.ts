// Browser behaviour for the Astro Tree, which renders on the server only. Its levels can't read
// the open branches through context there, so this opens the `defaultExpanded` branches, then
// toggles branches on click and handles the keyboard as the other frameworks do (Up, Down, Home,
// End, Right and Left following right-to-left text, Enter and Space). Each change dispatches an
// `expandedchange` event with `{ expanded }`, and picking an item in a selectable
// tree dispatches `selectedchange` with `{ selected }`. The build inlines this after every Tree. It sets up
// each one once, and again after Astro's client-side navigations.
import { firstChildItem, focusItem, itemHasChildren, itemId, itemOf, parentItem, treeAction, treeKey } from "../../src/tree/nodes";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="tree"]:not([data-tree-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.treeReady = "";
		let expanded: string[] = [];
		try {
			expanded = JSON.parse(root.dataset.expanded ?? "[]");
		} catch {
			expanded = [];
		}

		function render() {
			root.dataset.expanded = JSON.stringify(expanded);
			for (const item of root.querySelectorAll<HTMLElement>('[data-slot="tree-item"][data-branch]')) {
				const open = expanded.includes(item.dataset.id ?? "");
				const state = open ? "open" : "closed";
				item.dataset.state = state;
				item.setAttribute("aria-expanded", String(open));
				const children = item.querySelector<HTMLElement>(':scope > [data-slot="tree-children"]');
				if (children) children.dataset.state = state;
			}
		}

		// `data-selected` is there, if empty, on a selectable tree.
		const selectable = root.dataset.selected !== undefined;
		function renderSelected() {
			for (const item of root.querySelectorAll<HTMLElement>('[data-slot="tree-item"]:not([data-branch])')) {
				item.setAttribute("aria-selected", String(item.dataset.id === root.dataset.selected));
			}
		}

		function setOpen(id: string, open: boolean) {
			if (open === expanded.includes(id)) return;
			expanded = open ? [...expanded, id] : expanded.filter((other) => other !== id);
			render();
			root.dispatchEvent(new CustomEvent("expandedchange", { bubbles: true, detail: { expanded: [...expanded] } }));
		}

		function select(id: string) {
			if (root.dataset.selected === id) return;
			root.dataset.selected = id;
			renderSelected();
			root.dispatchEvent(new CustomEvent("selectedchange", { bubbles: true, detail: { selected: id } }));
		}

		root.addEventListener("click", (event) => {
			const id = itemId(event.target);
			if (id !== null && itemHasChildren(event.target)) setOpen(id, !expanded.includes(id));
			else if (id !== null && selectable) select(id);
		});
		root.addEventListener("keydown", (event) => {
			const item = itemOf(event.target);
			const id = itemId(event.target);
			if (!item || item !== event.target || id === null) return;
			const rtl = getComputedStyle(root).direction === "rtl";
			const action = treeAction(treeKey(event.key, rtl), itemHasChildren(item), expanded.includes(id));
			if (!action) return;
			event.preventDefault();
			if (action === "next" || action === "previous" || action === "first" || action === "last") focusItem(root, item, action);
			else if (action === "open") setOpen(id, true);
			else if (action === "close") setOpen(id, false);
			else if (action === "child") firstChildItem(item)?.focus();
			else if (action === "parent") parentItem(item)?.focus();
			else item.querySelector<HTMLElement>(':scope > [data-slot="tree-row"]')?.click();
		});
		render();
		if (selectable) renderSelected();
	}
}

setUp();
const flag = "__butteruiTree";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
