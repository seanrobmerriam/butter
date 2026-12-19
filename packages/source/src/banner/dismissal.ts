const PREFIX = "butterui-banner-";

/** Whether the banner with this key was dismissed on an earlier visit. */
export function isDismissed(key: string): boolean {
	try {
		return localStorage.getItem(PREFIX + key) === "dismissed";
	} catch {
		return false;
	}
}

/** Remembers that the banner with this key was dismissed. */
export function rememberDismissed(key: string): void {
	try {
		localStorage.setItem(PREFIX + key, "dismissed");
	} catch {
		// Private browsing: dismissal just won't persist
	}
}
