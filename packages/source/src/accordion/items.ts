/** The open items after toggling `item`: `single` keeps at most one open. */
export function toggleItem(open: string[], item: string, type: "single" | "multiple"): string[] {
	if (open.includes(item)) return open.filter((value) => value !== item);
	return type === "single" ? [item] : [...open, item];
}

/** The trigger a key moves focus to among `triggers` (Up, Down, Home, End), or null. */
export function triggerForKey(key: string, triggers: HTMLElement[], current: Element | null): HTMLElement | null {
	const enabled = triggers.filter((trigger) => !(trigger as HTMLButtonElement).disabled);
	const index = current instanceof HTMLElement ? enabled.indexOf(current) : -1;
	if (index < 0 || enabled.length === 0) return null;
	if (key === "ArrowDown") return enabled[(index + 1) % enabled.length] ?? null;
	if (key === "ArrowUp") return enabled[(index - 1 + enabled.length) % enabled.length] ?? null;
	if (key === "Home") return enabled[0] ?? null;
	if (key === "End") return enabled[enabled.length - 1] ?? null;
	return null;
}

/** The triggers of an accordion, leaving out those of an accordion nested inside it. */
export function ownTriggers(root: Element | null): HTMLElement[] {
	if (!root) return [];
	return Array.from(root.querySelectorAll<HTMLElement>('[data-slot="accordion-trigger"]')).filter(
		(trigger) => trigger.closest('[data-slot="accordion"]') === root,
	);
}
