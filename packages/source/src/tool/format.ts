/** JSON objects and arrays indented; any other text, such as JSON that's still arriving, as it is. */
export function formatValue(text: string): string {
	if (!/^\s*[[{]/.test(text)) return text;
	try {
		return JSON.stringify(JSON.parse(text), null, 2);
	} catch {
		return text;
	}
}
