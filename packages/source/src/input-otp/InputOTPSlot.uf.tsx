import { computed, defineOptions, inject, ref, watch } from "@uxfront/unframework";
import { cleanChar } from "./otp";
import { InputOTPContextKey, InputOTPValueKey, type InputOTPContext } from "./InputOTP.uf.tsx";

export interface InputOTPSlotProps {
	/** Index of the slot (0-based) */
	index: number;
	/** Whether to show an invalid state */
	invalid?: boolean;
}

export default function InputOTPSlot({ index, invalid = false, ...rest }: InputOTPSlotProps) {
	// Attributes belong on the input, not its wrapper.
	defineOptions({ inheritAttrs: false });
	const empty = computed(() => "");
	const value = inject(InputOTPValueKey, empty);
	const alone = computed((): InputOTPContext | undefined => undefined);
	const otp = inject(InputOTPContextKey, alone);
	/** The slot's own binding: the field's character, which its input event reports to the field. */
	const char = ref((value.value[index] ?? "").trim());

	watch(
		() => value.value[index] ?? "",
		(next) => {
			char.value = next.trim();
		},
	);

	// Keep only one valid character, as the field does with the same input.
	function sanitize() {
		char.value = cleanChar(char.value, otp.value?.pattern ?? "^[0-9]*$");
	}

	return (
		<div data-otp-slot-wrapper class="group relative">
			<input
				type="text"
				inputmode="numeric"
				autocomplete="one-time-code"
				disabled={otp.value?.disabled ?? false}
				class={[
					"relative w-10 h-12 text-center text-lg font-medium",
					"bg-background border border-input rounded-md",
					"transition-all duration-150",
					"focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none",
					"disabled:cursor-not-allowed disabled:opacity-50",
					invalid ? "border-destructive focus:border-destructive focus:ring-destructive/10" : null,
				]}
				data-otp-slot
				data-otp-index={index}
				data-filled={char.value ? "true" : undefined}
				aria-label={`Digit ${index + 1}`}
				aria-invalid={invalid ? "true" : undefined}
				v-model={char.value}
				onInput={() => sanitize()}
				onFocus={(event) => (event.target as HTMLInputElement).select()}
				{...rest}
			/>
			{char.value === "" ? (
				<div class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100">
					<div class="w-px h-6 bg-foreground animate-pulse" />
				</div>
			) : null}
		</div>
	);
}
