// Browser behaviour for the Astro Confirmation, which renders on the server only: a button sets the
// decision, and the line that says so replaces the buttons and takes focus. Each decision dispatches
// a `decisionchange` event with `{ decision }`. The build inlines this after every Confirmation.
import { setUpEach } from "../shared/set-up";

setUpEach("confirmation", (root) => {
	const own = <T extends HTMLElement>(selector: string) =>
		[...root.querySelectorAll<T>(selector)].filter((part) => part.closest('[data-slot="confirmation"]') === root);
	const result = own('[data-slot="confirmation-result"]')[0];
	const title = own('[data-slot="confirmation-title"]')[0];
	// Astro has no ids of its own, so the title names the group by its text.
	if (title) {
		root.removeAttribute("aria-labelledby");
		root.setAttribute("aria-label", title.textContent?.trim() ?? "");
	}
	for (const button of own<HTMLButtonElement>("[data-decide]")) {
		button.addEventListener("click", () => {
			const decision = button.dataset.decide ?? "pending";
			root.dataset.decision = decision;
			if (result) {
				result.textContent = (decision === "approved" ? root.dataset.approvedMessage : root.dataset.rejectedMessage) ?? "";
				result.focus();
			}
			root.dispatchEvent(new CustomEvent("decisionchange", { bubbles: true, detail: { decision } }));
		});
	}
});
