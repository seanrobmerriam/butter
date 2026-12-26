/**
 * Keeps a scrolling element at its end as its content grows, such as a chat while a reply streams
 * in. Scrolling up lets go; scrolling back to the end takes hold again.
 */
const followed = new WeakSet<HTMLElement>();

/** Whether `viewport` is scrolled to its end, give or take a line. */
export function atEnd(viewport: HTMLElement | null): boolean {
	if (!viewport) return true;
	return viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 24;
}

/** Starts following the content of `viewport`, whose only child holds it all. */
export function stick(viewport: HTMLElement | null): void {
	const content = viewport?.firstElementChild;
	if (!viewport || !content || followed.has(viewport)) return;
	followed.add(viewport);
	let following = true;
	const onScroll = () => {
		following = atEnd(viewport);
	};
	const observer = new ResizeObserver(() => {
		if (!viewport.isConnected) {
			// Taking an element off the page resizes it to nothing, so this is where following ends.
			observer.disconnect();
			viewport.removeEventListener("scroll", onScroll);
			followed.delete(viewport);
		} else if (following) {
			viewport.scrollTop = viewport.scrollHeight;
		}
	});
	observer.observe(content);
	observer.observe(viewport);
	viewport.addEventListener("scroll", onScroll, { passive: true });
}

/** Scrolls to the end, smoothly unless the user prefers less motion. */
export function scrollToEnd(viewport: HTMLElement | null): void {
	const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	viewport?.scrollTo({ top: viewport.scrollHeight, behavior: still ? "auto" : "smooth" });
}
