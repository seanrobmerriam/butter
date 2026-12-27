import { computed, defineOptions, inject, ref, watch } from "@uxfront/unframework";
import { cleanChar, otpInputMode, slotLabel, slotSizeClasses } from "./otp";
import { InputOTPContextKey, InputOTPValueKey, type InputOTPContext } from "./InputOTP.uf.tsx";

export interface InputOTPSlotProps {
	/** Index of the slot (0-based) */
	index: number;
	/** Marks this slot invalid. Set `invalid` on InputOTP to mark them all. */
	invalid?: boolean;
}

export default function InputOTPSlot({ index, invalid = false, ...rest }: InputOTPSlotProps) {
	// Attributes belong on the input, not its wrapper.
	defineOptions({ inheritAttrs: false });
	const empty = computed(() => "");
	const value = inject(InputOTPValueKey, empty);
	const alone = computed((): InputOTPContext | undefined => undefined);
	const otp = inject(InputOTPContextKey, alone);
	const source = computed(() => otp.value?.pattern ?? "^[0-9]*$");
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
		char.value = cleanChar(char.value, source.value);
	}

	return (
		<div class="group/otp-slot relative">
			<input
				type="text"
				inputmode={otpInputMode(source.value)}
				autocomplete="one-time-code"
				disabled={otp.value?.disabled ?? false}
				class={[
					"relative text-center font-medium tabular-nums",
					slotSizeClasses,
					"bg-background border border-input rounded-md shadow-xs outline-none",
					"transition-[color,border-color,box-shadow] duration-200 motion-reduce:transition-none",
					"focus:z-10 focus:border-ring focus:ring-[3px] focus:ring-ring/30",
					"aria-invalid:border-destructive-foreground aria-invalid:focus:ring-destructive-foreground/20",
					"disabled:cursor-not-allowed disabled:opacity-50",
				]}
				data-slot="input-otp-slot"
				data-index={index}
				data-filled={char.value ? "true" : undefined}
				data-invalid={invalid || otp.value?.invalid ? "" : undefined}
				aria-label={slotLabel(index, source.value, otp.value?.length)}
				aria-invalid={invalid || otp.value?.invalid ? "true" : undefined}
				v-model={char.value}
				onInput={() => sanitize()}
				onFocus={(event) => (event.target as HTMLInputElement).select()}
				{...rest}
			/>
			<div
				class={[
					"absolute inset-0 z-20 flex items-center justify-center pointer-events-none opacity-0 group-focus-within/otp-slot:opacity-100",
					char.value === "" ? null : "hidden",
				]}
				data-slot="input-otp-caret"
				aria-hidden="true"
			>
				<div class="w-px h-1/2 bg-foreground animate-pulse motion-reduce:animate-none" />
			</div>
		</div>
	);
}
