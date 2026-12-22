// Browser behaviour for the Astro InputOTP, which renders on the server only. Its slots can't read
// the field's props there, so this fills them from the field's value and applies its pattern,
// disabled and invalid states. Then typing fills a slot and moves on, Backspace in an empty slot
// clears the one before, arrows, Home and End move between slots, and a paste fills the slots, as
// in the other frameworks. Each change dispatches a `valuechange` event with `{ value }`, and a
// `complete` event with `{ value }` once every slot is filled. The build inlines this after every
// InputOTP. It sets up each one once, and again after Astro's client-side navigations.
import {
	cleanChar,
	firstEmpty,
	focusSlot,
	isComplete,
	isRtl,
	otpInputMode,
	otpSlots,
	pasteChars,
	pastedText,
	setChar,
	slotForKey,
	slotIndex,
	slotLabel,
} from "../../src/input-otp/otp";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="input-otp"]:not([data-input-otp-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.inputOtpReady = "";
		const length = Number(root.dataset.length ?? "0");
		const source = root.dataset.pattern ?? "^[0-9]*$";
		const disabled = root.dataset.disabled === "true";
		const invalid = root.dataset.invalid === "true";
		const hidden = root.querySelector<HTMLInputElement>('[data-slot="input-otp-value"]');
		let value = root.dataset.value ?? "";

		function render() {
			for (const slot of otpSlots(root)) {
				const char = (value[slotIndex(slot)] ?? "").trim();
				slot.value = char;
				if (char) slot.dataset.filled = "true";
				else delete slot.dataset.filled;
				slot.parentElement?.querySelector('[data-slot="input-otp-caret"]')?.classList.toggle("hidden", char !== "");
			}
			root.dataset.value = value;
			if (hidden) hidden.value = value.replace(/ /g, "");
		}

		function write(next: string) {
			const changed = next !== value;
			value = next;
			render();
			if (!changed) return;
			root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value } }));
			if (isComplete(value, length)) root.dispatchEvent(new CustomEvent("complete", { bubbles: true, detail: { value } }));
		}

		for (const slot of otpSlots(root)) {
			const index = slotIndex(slot);
			slot.inputMode = otpInputMode(source);
			slot.setAttribute("aria-label", slotLabel(index, source, length));
			if (disabled) slot.disabled = true;
			if (invalid) slot.setAttribute("aria-invalid", "true");
			slot.addEventListener("focus", () => slot.select());
		}
		render();

		root.addEventListener("input", (event) => {
			const index = slotIndex(event.target);
			if (index < 0 || !(event.target instanceof HTMLInputElement)) return;
			const char = cleanChar(event.target.value, source);
			write(setChar(value, index, char, length));
			if (char !== "" && index < length - 1) focusSlot(root, index + 1);
		});
		root.addEventListener("keydown", (event) => {
			const index = slotIndex(event.target);
			if (index < 0) return;
			if (event.key === "Backspace" && (value[index] ?? " ") === " " && index > 0) {
				event.preventDefault();
				write(setChar(value, index - 1, "", length));
				focusSlot(root, index - 1);
			} else if (event.key === "Delete") {
				write(setChar(value, index, "", length));
			} else {
				const target = slotForKey(event.key, index, otpSlots(root).length, isRtl(root));
				if (target >= 0) {
					event.preventDefault();
					focusSlot(root, target);
				}
			}
		});
		root.addEventListener("paste", (event) => {
			event.preventDefault();
			const index = Math.max(0, slotIndex(event.target));
			write(pasteChars(value, index, pastedText(event.clipboardData), source, length));
			focusSlot(root, firstEmpty(value, length));
		});
	}
}

setUp();
const flag = "__butteruiInputOTP";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
