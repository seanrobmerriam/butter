/** The regex source of a pattern shortcut: "digits", "alphanumeric", or a regex of its own. */
export function patternSource(pattern: string): string {
	if (pattern === "digits") return "^[0-9]*$";
	if (pattern === "alphanumeric") return "^[a-zA-Z0-9]*$";
	return pattern;
}

/** The last character of `raw` that matches the pattern, or "". */
export function cleanChar(raw: string, source: string): string {
	const pattern = new RegExp(source);
	const chars = Array.from(raw).filter((char) => pattern.test(char));
	return chars[chars.length - 1] ?? "";
}

/** `value` with the character at `index` set to `char` (""), keeping earlier slots' positions. */
export function setChar(value: string, index: number, char: string, length: number): string {
	const chars = Array.from({ length }, (_, i) => value[i] ?? " ");
	chars[index] = char === "" ? " " : char;
	return chars.join("").replace(/\s+$/, "");
}

/** `value` with pasted text written from `index`, skipping characters that don't match. */
export function pasteChars(value: string, index: number, text: string, source: string, length: number): string {
	const pattern = new RegExp(source);
	let next = value;
	let at = index;
	for (const char of Array.from(text)) {
		if (at >= length) break;
		if (!pattern.test(char)) continue;
		next = setChar(next, at, char, length);
		at++;
	}
	return next;
}

/** The slot inputs of an OTP field, by index. */
export function otpSlots(root: EventTarget | null): HTMLInputElement[] {
	if (!(root instanceof Element)) return [];
	return Array.from(root.querySelectorAll<HTMLInputElement>("[data-otp-slot]"));
}

/** The index a slot input carries. */
export function slotIndex(target: EventTarget | null): number {
	return target instanceof HTMLElement ? Number(target.dataset["otpIndex"] ?? "-1") : -1;
}

/** Focuses and selects a slot. */
export function focusSlot(root: EventTarget | null, index: number): void {
	const slot = otpSlots(root)[index];
	slot?.focus();
	slot?.select();
}

/** The text a paste carries. */
export function pastedText(data: DataTransfer | null): string {
	return data?.getData("text") ?? "";
}
