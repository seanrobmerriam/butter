// Browser behaviour for the Astro Chat, which renders on the server only: follows new messages
// until the reader scrolls up, and then shows the button that goes back to the newest. The build
// inlines this after every Chat.
import { atEnd, scrollToEnd, stick } from "../../src/lib/stick";
import { setUpEach } from "../shared/set-up";

setUpEach("chat", (root) => {
	const viewport = root.querySelector<HTMLElement>('[data-slot="chat-viewport"]');
	stick(viewport);
	viewport?.addEventListener("scroll", () => (root.dataset.atEnd = String(atEnd(viewport))), { passive: true });
	root.querySelector('[data-slot="chat-scroll-button"]')?.addEventListener("click", () => {
		viewport?.focus({ preventScroll: true });
		scrollToEnd(viewport);
	});
});
