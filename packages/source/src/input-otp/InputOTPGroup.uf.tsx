import { defineSlots, type Element } from "@uxfront/unframework";

// Joins its slots: inner corners square, and shared borders overlap by a pixel. The rules go
// through each direct child (a slot's wrapper, or the host element some frameworks add) to the
// input inside it, and use logical sides, so they work right to left too.
export default function InputOTPGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="flex items-center [&>*:not(:first-child)_[data-slot=input-otp-slot]]:-ms-px [&>*:not(:first-child)_[data-slot=input-otp-slot]]:rounded-s-none [&>*:not(:last-child)_[data-slot=input-otp-slot]]:rounded-e-none"
			data-slot="input-otp-group"
			role="group"
		>
			{slots.default?.()}
		</div>
	);
}
