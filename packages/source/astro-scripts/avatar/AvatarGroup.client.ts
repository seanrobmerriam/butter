// Browser behaviour for the Astro AvatarGroup, which renders on the server only: with a `max`, it
// adds the "+N" for the avatars past it, as the other frameworks' AvatarGroup does once mounted.
// Inlined after every AvatarGroup by the build. The stylesheet already hides the extra avatars.
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const group of document.querySelectorAll<HTMLElement>("[data-avatar-group][data-max]:not([data-avatar-ready])")) {
		if (stillParsing(group)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (group.closest("astro-island")) continue;
		group.dataset.avatarReady = "";
		const max = Number(group.dataset.max);
		const count = group.querySelectorAll(":scope > :not([data-avatar-overflow])").length;
		const overflow = max > 0 ? count - max : 0;
		if (overflow <= 0 || group.querySelector(":scope > [data-avatar-overflow]")) continue;
		const badge = document.createElement("span");
		badge.dataset.slot = "avatar";
		badge.dataset.avatarOverflow = "";
		badge.className = "relative flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground";
		badge.setAttribute("aria-label", `${overflow} more`);
		badge.textContent = `+${overflow}`;
		group.append(badge);
	}
}

setUp();
const flag = "__butteruiAvatarGroup";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
