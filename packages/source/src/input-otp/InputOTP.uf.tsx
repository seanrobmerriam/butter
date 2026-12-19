import {
	computed,
	defineEmits,
	defineModel,
	defineSlots,
	provide,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import {
	cleanChar,
	firstEmpty,
	focusSlot,
	isComplete,
	isRtl,
	otpSlots,
	pasteChars,
	pastedText,
	patternSource,
	setChar,
	slotForKey,
	slotIndex,
	type InputOTPSize,
} from "./otp";

export interface InputOTPContext {
	/** The regex source each character must match. */
	pattern: string;
	disabled: boolean;
	invalid: boolean;
	/** The number of slots. */
	length: number;
}

export const InputOTPValueKey: InjectionKey<ComputedRef<string>> = Symbol("butterui.input-otp.value");
export const InputOTPContextKey: InjectionKey<ComputedRef<InputOTPContext | undefined>> = Symbol("butterui.input-otp.context");

export interface InputOTPProps {
	/** Maximum length of the OTP (number of slots) */
	maxLength: number;
	/** "digits", "alphanumeric", or a regex of your own (default: digits) */
	pattern?: string;
	disabled?: boolean;
	/** Marks every slot invalid, such as after a wrong code. */
	invalid?: boolean;
	/** Slot size: xs, sm, default, lg or xl. */
	size?: InputOTPSize;
	/** Names the group of slots for screen readers. */
	label?: string;
	/** Initial value, when `v-model:value` isn't bound. */
	defaultValue?: string;
	/** Name attribute for form submission */
	name?: string;
}

/**
 * A one-time-code field of InputOTPSlots (`v-model:value`). Typing fills a slot and moves to the
 * next; Backspace in an empty slot clears the one before; arrows, Home and End move between slots;
 * a paste fills the slots from the focused one. Emits `complete` once every slot is filled.
 */
export default function InputOTP({
	maxLength,
	pattern = "digits",
	disabled = false,
	invalid = false,
	size = "default",
	label = "One-time code",
	defaultValue = "",
	name,
}: InputOTPProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const emit = defineEmits<{ complete: [value: string] }>();
	const value = defineModel<string>("value");
	const current = computed(() => value.value ?? defaultValue);
	const source = computed(() => patternSource(pattern));

	provide(InputOTPValueKey, current);
	const context = computed((): InputOTPContext | undefined => ({
		pattern: patternSource(pattern),
		disabled,
		invalid,
		length: maxLength,
	}));
	provide(InputOTPContextKey, context);

	function write(next: string) {
		value.value = next;
		if (isComplete(next, maxLength)) emit("complete", next);
	}

	function onInput(event: Event) {
		const index = slotIndex(event.target);
		if (index < 0) return;
		const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
		const char = cleanChar(raw, source.value);
		write(setChar(current.value, index, char, maxLength));
		if (char !== "" && index < maxLength - 1) focusSlot(event.currentTarget, index + 1);
	}

	function onKeydown(event: KeyboardEvent) {
		const index = slotIndex(event.target);
		if (index < 0) return;
		const root = event.currentTarget;
		if (event.key === "Backspace" && (current.value[index] ?? " ") === " " && index > 0) {
			write(setChar(current.value, index - 1, "", maxLength));
			focusSlot(root, index - 1);
		} else if (event.key === "Delete") {
			write(setChar(current.value, index, "", maxLength));
		} else if (root instanceof HTMLElement) {
			const target = slotForKey(event.key, index, otpSlots(root).length, isRtl(root));
			if (target >= 0) focusSlot(root, target);
		}
	}

	function onPaste(event: ClipboardEvent) {
		const index = Math.max(0, slotIndex(event.target));
		const next = pasteChars(current.value, index, pastedText(event.clipboardData), source.value, maxLength);
		write(next);
		focusSlot(event.currentTarget, firstEmpty(next, maxLength));
	}

	return (
		<div
			role="presentation"
			class="flex items-center gap-2 has-[:disabled]:cursor-not-allowed"
			data-slot="input-otp"
			data-size={size}
			data-value={current.value}
			data-length={maxLength}
			data-pattern={source.value}
			data-disabled={disabled ? "true" : undefined}
			data-invalid={invalid ? "true" : undefined}
			onInput={(event) => onInput(event)}
			onKeydown={(event) => onKeydown(event)}
			onPaste={(event) => {
				event.preventDefault();
				onPaste(event);
			}}
		>
			<div role="group" aria-label={label} class="contents">
				{slots.default?.()}
			</div>
			{name ? <input type="hidden" name={name} value={current.value.replace(/ /g, "")} data-slot="input-otp-value" /> : null}
		</div>
	);
}
