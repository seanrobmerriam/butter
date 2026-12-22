// Browser behaviour for the Astro AvatarImage, which renders on the server only: an image that fails
// to load hides, so the fallback beneath it shows. Inlined after every AvatarImage by the build.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const image of document.querySelectorAll<HTMLImageElement>("img[data-avatar-image]:not([data-avatar-ready])")) {
		if (stillParsing(image)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (image.closest("astro-island")) continue;
		image.dataset.avatarReady = "";
		const hide = () => image.classList.add("hidden");
		if (image.complete && image.naturalWidth === 0) hide();
		else image.addEventListener("error", hide);
	}
}

setUp();
const flag = "__butteruiAvatarImage";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
