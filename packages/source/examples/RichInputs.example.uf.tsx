import InputOTP from "../src/input-otp/InputOTP.uf.tsx";
import InputOTPGroup from "../src/input-otp/InputOTPGroup.uf.tsx";
import InputOTPSeparator from "../src/input-otp/InputOTPSeparator.uf.tsx";
import InputOTPSlot from "../src/input-otp/InputOTPSlot.uf.tsx";
import NumberInput from "../src/number-input/NumberInput.uf.tsx";
import Slider from "../src/slider/Slider.uf.tsx";
import TagsInput from "../src/tags-input/TagsInput.uf.tsx";

/**
 * Number input, tags input, one-time code and slider.
 * @category Form
 */
export default function RichInputs() {
	return (
		<div class="grid w-96 gap-6">
			<NumberInput min={0} max={10} />
			<TagsInput defaultValue={["astro", "vue"]} max={5} />
			<InputOTP maxLength={6}>
				<InputOTPGroup>
					<InputOTPSlot index={0} />
					<InputOTPSlot index={1} />
					<InputOTPSlot index={2} />
				</InputOTPGroup>
				<InputOTPSeparator />
				<InputOTPGroup>
					<InputOTPSlot index={3} />
					<InputOTPSlot index={4} />
					<InputOTPSlot index={5} />
				</InputOTPGroup>
			</InputOTP>
			<Slider defaultValue={[25, 75]} />
		</div>
	);
}
