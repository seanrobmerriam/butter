/**
 * `url` when it's safe to link to, otherwise undefined. Sources and citations often come from a
 * model or a web page, so `javascript:`, `data:` and other schemes that can run code are left out.
 */
export function safeUrl(url: string | undefined): string | undefined {
	if (!url) return undefined;
	// Browsers ignore control characters and spaces in a scheme, so `java\nscript:` counts too.
	const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(url.replace(/[\u0000-\u0020]/g, ""))?.[1]?.toLowerCase();
	return scheme === undefined || ["http", "https", "mailto"].includes(scheme) ? url : undefined;
}

/** A URL's host without `www.`, or the URL itself when it has none. */
export function hostOf(url: string): string {
	return /^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?(?:www\.)?([^/?#:]+)/i.exec(url)?.[1] ?? url;
}
