import { computed, defineModel, defineOptions } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MinusSignIcon, PlusSignIcon } from "../icon/icons";
import { atLimit, stepValue } from "./step";

export type NumberInputSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface NumberInputProps {
	name?: string;
	min?: number;
	max?: number;
	step?: number;
	disabled?: boolean;
	/** Height and text size, matching Input's. */
	size?: NumberInputSize;
}

const buttonClasses =
	"flex shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

const rootSizes: Record<NumberInputSize, string> = {
	xs: "h-7 text-xs",
	sm: "h-8 text-sm",
	default: "h-9 text-sm",
	lg: "h-10 text-base",
	xl: "h-11 text-base",
};

const buttonSizes: Record<NumberInputSize, string> = {
	xs: "w-6 [&_svg]:size-3",
	sm: "w-7 [&_svg]:size-3",
	default: "w-8 [&_svg]:size-3.5",
	lg: "w-9 [&_svg]:size-4",
	xl: "w-10 [&_svg]:size-4",
};

const fieldSizes: Record<NumberInputSize, string> = {
	xs: "w-12",
	sm: "w-14",
	default: "w-16",
	lg: "w-20",
	xl: "w-24",
};

/** A number field with step buttons (`v-model:value`, empty while the field is). */
export default function NumberInput({ name, min, max, step = 1, disabled = false, size = "default", ...rest }: NumberInputProps) {
	// Attributes (id, aria-*) belong on the field itself, so a label's `for` names it.
	defineOptions({ inheritAttrs: false });
	const value = defineModel<number>("value");
	const atMin = computed(() => atLimit(value.value, min, -1));
	const atMax = computed(() => atLimit(value.value, max, 1));

	function stepBy(direction: 1 | -1) {
		value.value = stepValue(value.value, direction * step, min, max);
	}

	return (
		<div
			class={[
				"flex w-fit items-stretch overflow-hidden rounded-md border border-input",
				"transition-[border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
				"focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30",
				"has-[[aria-invalid=true]]:border-destructive-foreground",
				rootSizes[size],
				disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
			]}
			data-slot="number-input"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			data-min={min}
			data-max={max}
			data-step={step}
		>
			<button
				type="button"
				aria-label="Decrease"
				tabindex="-1"
				class={[buttonClasses, buttonSizes[size], "border-e border-input"]}
				disabled={disabled || atMin.value}
				data-slot="number-input-decrement"
				onClick={() => stepBy(-1)}
			>
				<HugeIcon icon={MinusSignIcon} />
			</button>
			<input
				type="number"
				class={[
					"bg-transparent text-center outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
					fieldSizes[size],
				]}
				name={name}
				min={min}
				max={max}
				step={step}
				disabled={disabled}
				data-slot="number-input-field"
				v-model={value.value}
				{...rest}
			/>
			<button
				type="button"
				aria-label="Increase"
				tabindex="-1"
				class={[buttonClasses, buttonSizes[size], "border-s border-input"]}
				disabled={disabled || atMax.value}
				data-slot="number-input-increment"
				onClick={() => stepBy(1)}
			>
				<HugeIcon icon={PlusSignIcon} />
			</button>
		</div>
	);
}
