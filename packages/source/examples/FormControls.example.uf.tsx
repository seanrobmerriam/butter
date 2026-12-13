import Checkbox from "../src/checkbox/Checkbox.uf.tsx";
import Field from "../src/field/Field.uf.tsx";
import FieldDescription from "../src/field/FieldDescription.uf.tsx";
import FieldError from "../src/field/FieldError.uf.tsx";
import FieldLabel from "../src/field/FieldLabel.uf.tsx";
import Input from "../src/input/Input.uf.tsx";
import Label from "../src/label/Label.uf.tsx";
import RadioGroup from "../src/radio/RadioGroup.uf.tsx";
import RadioGroupItem from "../src/radio/RadioGroupItem.uf.tsx";
import Select from "../src/select/Select.uf.tsx";
import Switch from "../src/switch/Switch.uf.tsx";
import Textarea from "../src/textarea/Textarea.uf.tsx";

/**
 * Input, textarea, select, checkbox, switch, radio and a field with an error.
 * @category Form
 */
export default function FormControls() {
	return (
		<div class="grid w-80 gap-4">
			<Field invalid={true}>
				<FieldLabel required={true}>Email</FieldLabel>
				<Input type="email" placeholder="you@example.com" />
				<FieldDescription>We never share it.</FieldDescription>
				<FieldError>Enter a valid email.</FieldError>
			</Field>
			<Textarea placeholder="Message" />
			<Select
				placeholder="Pick a fruit"
				options={[
					{ value: "apple", label: "Apple" },
					{ value: "pear", label: "Pear" },
				]}
			/>
			<div class="flex items-center gap-2">
				<Checkbox id="terms" />
				<Label for="terms">Accept terms</Label>
			</div>
			<div class="flex items-center gap-2">
				<Switch />
				<span class="text-sm">Notifications</span>
			</div>
			<RadioGroup name="plan" defaultValue="free" orientation="horizontal">
				<RadioGroupItem value="free" />
				<RadioGroupItem value="pro" />
			</RadioGroup>
		</div>
	);
}
