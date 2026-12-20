// Page-script behaviour shared by the Astro menus (DropdownMenu, and the other menu families as
// they get scripts): keyboard movement and typeahead within a level, submenus, and checkbox and
// radio items. A file here isn't a `.client.ts`, so the build bundles it into the scripts that
// import it rather than inlining it on its own.
import { focusFirstItem, inSubmenu, moveMenuFocus, subCloseKey, subOpenKey } from "../../src/lib/menu";

export { closesMenu, focusFirstItem, inSubmenu } from "../../src/lib/menu";

// This script is inlined once per component on the page, so the id counter lives on window.
export function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

/** The elements matching `selector` inside `root` whose nearest `scope` is `root` itself. */
export function ownParts(root: Element, selector: string, scope: string): HTMLElement[] {
	return [...root.querySelectorAll<HTMLElement>(selector)].filter((part) => part.closest(scope) === root);
}

/** Arrow keys, Home, End and typeahead move focus between a level's items. */
export function wireLevel(level: HTMLElement): void {
	level.addEventListener("keydown", (event) => {
		if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) event.preventDefault();
		if (!event.ctrlKey && !event.metaKey && !event.altKey) moveMenuFocus(level, event.key, event.target);
	});
}

/** Sets a part's open state: `data-state`, plus `aria-expanded` on a trigger. */
export function setState(parts: HTMLElement[], open: boolean): void {
	for (const part of parts) {
		part.dataset.state = open ? "open" : "closed";
		if (part.hasAttribute("aria-expanded")) part.setAttribute("aria-expanded", String(open));
	}
}

/** Wires every submenu inside `root`: hover, click, and the arrow keys that open and close it. */
export function wireSubmenus(root: HTMLElement): void {
	for (const sub of root.querySelectorAll<HTMLElement>("[data-menu-sub]")) {
		const trigger = ownParts(sub, "[data-menu-sub-trigger]", "[data-menu-sub]")[0];
		const content = ownParts(sub, "[data-menu-sub-content]", "[data-menu-sub]")[0];
		if (!trigger || !content) continue;
		content.id ||= `butterui-menu-${nextCount()}`;
		trigger.setAttribute("aria-controls", content.id);
		wireLevel(content);
		let timer: ReturnType<typeof setTimeout> | undefined;
		const set = (open: boolean, focus = false) => {
			clearTimeout(timer);
			setState([sub, trigger, content], open);
			if (open && focus) focusFirstItem(content);
		};
		sub.addEventListener("mouseenter", () => set(true));
		sub.addEventListener("mouseleave", () => {
			clearTimeout(timer);
			timer = setTimeout(() => set(false), 100);
		});
		trigger.addEventListener("click", (event) => set(true, event.detail === 0));
		sub.addEventListener("keydown", (event) => {
			const target = event.target instanceof Element ? event.target : null;
			if (target === trigger && event.key === subOpenKey(sub)) set(true, true);
			else if (target?.closest("[data-menu-sub-content]") === content && (event.key === subCloseKey(sub) || event.key === "Escape")) {
				set(false);
				trigger.focus();
			}
		});
	}
}

/** Closes every submenu inside `root`. */
export function closeSubmenus(root: HTMLElement): void {
	for (const part of root.querySelectorAll<HTMLElement>("[data-menu-sub], [data-menu-sub-trigger], [data-menu-sub-content]")) {
		setState([part], false);
	}
}

/**
 * Checkbox items toggle and radio items pick their group's value, dispatching `checkedchange`
 * (`{ checked }`) from the item and `valuechange` (`{ value }`) from the group.
 */
export function wireChoices(root: HTMLElement): void {
	root.addEventListener("click", (event) => {
		const item = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-menu-item]") : null;
		if (!item || !root.contains(item) || item.hasAttribute("data-disabled")) return;
		if (item.hasAttribute("data-menu-checkbox-item")) {
			const checked = item.dataset.checked !== "true";
			item.dataset.checked = String(checked);
			item.setAttribute("aria-checked", String(checked));
			item.dispatchEvent(new CustomEvent("checkedchange", { bubbles: true, detail: { checked } }));
		} else if (item.hasAttribute("data-menu-radio-item")) {
			const group = item.closest<HTMLElement>("[data-menu-radio-group]");
			if (!group) return;
			const value = item.dataset.value ?? "";
			for (const radio of group.querySelectorAll<HTMLElement>("[data-menu-radio-item]")) {
				const on = radio === item;
				radio.dataset.checked = String(on);
				radio.setAttribute("aria-checked", String(on));
			}
			if (group.dataset.value !== value) {
				group.dataset.value = value;
				group.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value } }));
			}
		}
	});
}

