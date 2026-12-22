/**
 * Whether the browser is still parsing `root`. Each Astro component's script is inlined right after
 * its markup and runs at once, so when a component holds another copy of itself (a Dialog inside a
 * Dialog), the inner copy's script runs while the outer one is only half parsed: its closing parts,
 * such as a trailing focus guard, don't exist yet. Such a root is skipped here; the script inlined
 * after its own markup sets it up once it is whole.
 */
export function stillParsing(root: Element): boolean {
	const script = document.currentScript;
	return document.readyState === "loading" && script !== null && root.contains(script);
}
