/**
 * DOM helpers for components that own their state and handle their parts' events on their root
 * (event delegation), since a child can't call a function its parent provides.
 */

/**
 * The element matching `selector` that the event started in, if it belongs to the component that
 * listens on `self` (the event's `currentTarget`): the nearest `root` selector above it must be that
 * component's root, so a nested component of the same kind keeps its own events.
 */
export function ownTarget(
	start: EventTarget | null,
	self: EventTarget | null,
	selector: string,
	root: string,
): HTMLElement | null {
	if (!(start instanceof Element) || !(self instanceof HTMLElement)) return null;
	const match = start.closest(selector);
	if (!(match instanceof HTMLElement) || !self.contains(match)) return null;
	return match.closest(root) === ownRoot(self, root) ? match : null;
}

/** The root of the component listening on `self`: `self`, or for a layout-less wrapper, the root directly around or inside it. */
function ownRoot(self: HTMLElement, root: string): Element | null {
	return [self, self.parentElement, self.firstElementChild].find((element) => element?.matches(root)) ?? null;
}

const FOCUSABLE = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled]):not([type='hidden'])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"[tabindex]:not([tabindex='-1'])",
	"[contenteditable='true']",
].join(",");

/** The elements in `container` that take focus with Tab, in order, skipping hidden ones. */
export function focusables(container: Element): HTMLElement[] {
	return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
		(element) => !element.closest("[hidden], .hidden") && element.getClientRects().length > 0,
	);
}

/**
 * The first element matching `selector` inside `root` that belongs to it: the nearest `scope`
 * selector above the match is `root` itself, so a nested component's parts are left out.
 */
export function ownPart(root: Element | null, selector: string, scope: string): HTMLElement | null {
	if (!root) return null;
	for (const match of Array.from(root.querySelectorAll<HTMLElement>(selector))) {
		if (match.closest(scope) === root) return match;
	}
	return null;
}

/** Every element matching `selector` inside `root` that belongs to it (see `ownPart`). */
export function ownParts(root: Element | null, selector: string, scope: string): HTMLElement[] {
	if (!root) return [];
	return Array.from(root.querySelectorAll<HTMLElement>(selector)).filter((match) => match.closest(scope) === root);
}

/** Focuses the first focusable element in `container`, or the container itself. */
export function focusFirst(container: HTMLElement | null): void {
	focusEdge(container, "first");
}

/**
 * Keeps Tab inside `container`: the element to focus when Tab (or Shift+Tab, `backwards`) from
 * `active` would leave it, or `null` when the browser's own move stays inside.
 */
export function wrapFocus(container: HTMLElement | null, active: EventTarget | null, backwards: boolean): HTMLElement | null {
	if (!container) return null;
	const items = focusables(container);
	if (items.length === 0) return container;
	const first = items[0];
	const last = items[items.length - 1];
	const inside = active instanceof Node && container.contains(active);
	if (backwards && (active === first || active === container || !inside)) return last ?? null;
	if (!backwards && (active === last || !inside)) return first ?? null;
	return null;
}

/** The element that has focus, to give it back when an overlay closes. */
export function activeElement(): HTMLElement | null {
	return document.activeElement instanceof HTMLElement ? document.activeElement : null;
}

/** Stops the page scrolling under a modal; every lock needs its `unlockScroll`. */
export function lockScroll(): void {
	const root = document.documentElement;
	const locks = Number(root.dataset["scrollLocks"] ?? "0");
	if (locks === 0) root.style.overflow = "hidden";
	root.dataset["scrollLocks"] = String(locks + 1);
}

export function unlockScroll(): void {
	const root = document.documentElement;
	const locks = Math.max(0, Number(root.dataset["scrollLocks"] ?? "0") - 1);
	root.dataset["scrollLocks"] = String(locks);
	if (locks === 0) root.style.overflow = "";
}

/** Whether a key activates a button-like element (Enter or Space). */
export function isActivationKey(key: string): boolean {
	return key === "Enter" || key === " ";
}

/** Clicks an element, so a keyboard activation reaches the same click handlers as the mouse. */
export function clickTarget(target: EventTarget | null): void {
	if (target instanceof HTMLElement) target.click();
}

/** Focuses the first or last focusable element in `container` (focus guards excluded), or the container. */
export function focusEdge(container: HTMLElement | null, edge: "first" | "last"): void {
	if (!container) return;
	const items = focusables(container).filter((element) => !element.hasAttribute("data-focus-guard"));
	const target = edge === "first" ? items[0] : items[items.length - 1];
	(target ?? container).focus();
}

/** Whether `target` is inside `modal` and not inside another modal opened within it. */
export function inOwnModal(target: EventTarget | null, modal: HTMLElement | null): boolean {
	if (!(target instanceof Element) || !modal) return false;
	return target.closest('[aria-modal="true"]') === modal;
}

/** Whether a key event is Cmd+`key` (Ctrl+`key` off macOS); an empty `key` matches nothing. */
export function isHotkey(event: KeyboardEvent, key: string): boolean {
	return key !== "" && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === key.toLowerCase();
}

/** Cancels an event's default action, for listeners added with `addEventListener`. */
export function cancelDefault(event: Event): void {
	event.preventDefault();
}
