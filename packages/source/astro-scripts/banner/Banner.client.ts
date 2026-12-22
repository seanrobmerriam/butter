// Browser behaviour for the Astro Banner, which renders on the server only. Shows each banner that
// waits on its storageKey check, unless it was dismissed before, and wires up its close button.
// The build inlines this after every Banner, so it runs as soon as the banner is parsed, before the
// page paints. It sets up each banner once, and again after Astro's client-side navigations.
import { isDismissed, rememberDismissed } from "../../src/banner/dismissal";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const banner of document.querySelectorAll<HTMLElement>("[data-banner]:not([data-banner-ready])")) {
		if (stillParsing(banner)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (banner.closest("astro-island")) continue;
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
const flag = "__butteruiBanner";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
