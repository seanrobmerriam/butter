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

/** The keyboard a slot asks for: a number pad when only digits are allowed. */
export function otpInputMode(source: string): "numeric" | "text" {
	return source === "^[0-9]*$" ? "numeric" : "text";
}

/** A slot's accessible name, such as "Digit 2 of 6". */
export function slotLabel(index: number, source: string, length?: number): string {
	const noun = source === "^[0-9]*$" ? "Digit" : "Character";
	return length ? `${noun} ${index + 1} of ${length}` : `${noun} ${index + 1}`;
}

/** The slot a key moves focus to (arrows follow the reading direction, Home and End jump), or -1. */
export function slotForKey(key: string, index: number, count: number, rtl: boolean): number {
	const back = rtl ? "ArrowRight" : "ArrowLeft";
	const forward = rtl ? "ArrowLeft" : "ArrowRight";
	if (key === back && index > 0) return index - 1;
	if (key === forward && index < count - 1) return index + 1;
	if (key === "Home") return 0;
	if (key === "End") return count - 1;
	return -1;
}

/** Whether an element sits in right-to-left text. */
export function isRtl(element: Element): boolean {
	return getComputedStyle(element).direction === "rtl";
}

/** The first empty slot of a value, or the last slot when all are filled. */
export function firstEmpty(value: string, length: number): number {
	const empty = Array.from({ length }, (_, i) => value[i] ?? " ").indexOf(" ");
	return empty === -1 ? length - 1 : empty;
}

/** Whether every slot is filled. */
export function isComplete(value: string, length: number): boolean {
	return value.length === length && !value.includes(" ");
}

/** The slot inputs of an OTP field, by index. */
export function otpSlots(root: EventTarget | null): HTMLInputElement[] {
	if (!(root instanceof Element)) return [];
	return Array.from(root.querySelectorAll<HTMLInputElement>('[data-slot="input-otp-slot"]'));
}

/** The index a slot input carries. */
export function slotIndex(target: EventTarget | null): number {
	return target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
}

export type InputOTPSize = "xs" | "sm" | "default" | "lg" | "xl";

/**
 * Slot sizes, read from the field's `data-size` so they also work where a slot can't reach the
 * field's props (Astro).
 */
export const slotSizeClasses =
	"w-10 h-12 text-lg " +
	"in-[[data-slot=input-otp][data-size=xs]]:w-7 in-[[data-slot=input-otp][data-size=xs]]:h-8 in-[[data-slot=input-otp][data-size=xs]]:text-sm " +
	"in-[[data-slot=input-otp][data-size=sm]]:w-8 in-[[data-slot=input-otp][data-size=sm]]:h-10 in-[[data-slot=input-otp][data-size=sm]]:text-base " +
	"in-[[data-slot=input-otp][data-size=lg]]:w-12 in-[[data-slot=input-otp][data-size=lg]]:h-14 in-[[data-slot=input-otp][data-size=lg]]:text-xl " +
	"in-[[data-slot=input-otp][data-size=xl]]:w-14 in-[[data-slot=input-otp][data-size=xl]]:h-16 in-[[data-slot=input-otp][data-size=xl]]:text-2xl";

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
