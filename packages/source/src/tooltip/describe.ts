/**
 * Points the focused element inside a TooltipTrigger at the tooltip's text with
 * `aria-describedby`, keeping any description it already has.
 */
export function describeTarget(target: EventTarget | null, contentId: string): void {
	if (!(target instanceof HTMLElement) || !target.closest("[data-tooltip-trigger]")) return;
	const ids = (target.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
	if (!ids.includes(contentId)) target.setAttribute("aria-describedby", [...ids, contentId].join(" "));
}
