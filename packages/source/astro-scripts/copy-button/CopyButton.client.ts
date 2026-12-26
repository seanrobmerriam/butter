// Browser behaviour for the Astro CopyButton, which renders on the server only: copies its text and
// shows the check for two seconds, as in the other frameworks. The build inlines this after every
// CopyButton.
import { copyText } from "../../src/lib/clipboard";
import { setUpEach } from "../shared/set-up";

setUpEach("copy-button", (button) => {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const show = (copied: boolean) => {
		button.dataset.copied = String(copied);
		button.setAttribute("aria-label", (copied ? button.dataset.copiedLabel : button.dataset.label) ?? "");
	};
	button.addEventListener("click", async () => {
		if (!(await copyText(button.dataset.text ?? ""))) return;
		show(true);
		clearTimeout(timer);
		timer = setTimeout(() => show(false), 2000);
	});
});
