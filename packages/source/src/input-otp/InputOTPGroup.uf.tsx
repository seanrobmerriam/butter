import { defineSlots, type Element } from "@uxfront/unframework";

// Joins its slots: inner corners square, and shared borders overlap by a pixel.
export default function InputOTPGroup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="flex items-center [&>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px"
			data-otp-group
			role="group"
		>
			{slots.default?.()}
		</div>
	);
}
