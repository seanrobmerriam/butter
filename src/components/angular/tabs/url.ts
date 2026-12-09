/** A URL search param of the current page, or `null`. */
export function readSearchParam(key: string): string | null {
	return new URL(window.location.href).searchParams.get(key);
}

/** Sets a URL search param of the current page without adding a history entry. */
export function writeSearchParam(key: string, value: string): void {
	const url = new URL(window.location.href);
	if (url.searchParams.get(key) === value) return;
	url.searchParams.set(key, value);
	window.history.replaceState(window.history.state, "", url);
}

/** The id of a tab's trigger or panel, from the Tabs' id prefix and the tab's value. */
export function tabId(base: string, part: "trigger" | "panel", value: string): string {
	return `${base}-${part}-${value.replace(/\s+/g, "-")}`;
}
