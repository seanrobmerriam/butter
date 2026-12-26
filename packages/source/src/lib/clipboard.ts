/** Copies text, and says whether it worked: a page without permission, or not on HTTPS, can't. */
export async function copyText(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		return false;
	}
}
