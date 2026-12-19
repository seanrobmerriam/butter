// Browser behaviour for the Astro Banner, which renders on the server only. Shows each banner that
// waits on its storageKey check, unless it was dismissed before, and wires up the close button.
// Runs on every page load, including Astro's client-side navigations.
import { isDismissed, rememberDismissed } from "./dismissal";

function setUp() {
	for (const banner of document.querySelectorAll<HTMLElement>("[data-banner]:not([data-banner-ready])")) {
		banner.dataset.bannerReady = "";
		const key = banner.dataset.bannerKey;
		if (key) banner.classList.toggle("hidden", isDismissed(key));
		banner.querySelector("[data-banner-dismiss]")?.addEventListener("click", () => {
			banner.classList.add("hidden");
			if (key) rememberDismissed(key);
			banner.dispatchEvent(new CustomEvent("dismiss", { bubbles: true }));
		});
	}
}

setUp();
document.addEventListener("astro:page-load", setUp);
