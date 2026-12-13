import { computed, defineModel } from "@uxfront/unframework";
import { atLimit, stepValue } from "./step";

export interface NumberInputProps {
	name?: string;
	min?: number;
	max?: number;
	step?: number;
	disabled?: boolean;
}

const buttonClasses =
	"flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

/** A number field with step buttons (`v-model:value`, empty while the field is). */
export default function NumberInput({ name, min, max, step = 1, disabled = false }: NumberInputProps) {
	const value = defineModel<number>("value");
	const atMin = computed(() => atLimit(value.value, min, -1));
	const atMax = computed(() => atLimit(value.value, max, 1));

	function stepBy(direction: 1 | -1) {
		value.value = stepValue(value.value, direction * step, min, max);
	}

	return (
		<div
			class={[
				"flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input",
				"transition duration-300 ease-in-out",
				"focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
				disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
			]}
			data-number-input
		>
			<button
				type="button"
				aria-label="Decrease"
				tabindex="-1"
				class={[buttonClasses, "border-r border-input"]}
				disabled={disabled || atMin.value}
				data-number-input-decrement
				onClick={() => stepBy(-1)}
			>
				<svg class="size-3.5" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M5 12h14" />
				</svg>
			</button>
			<input
				type="number"
				class="w-16 bg-transparent text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
				name={name}
				min={min}
				max={max}
				step={step}
				disabled={disabled}
				data-number-input-field
				v-model={value.value}
			/>
			<button
				type="button"
				aria-label="Increase"
				tabindex="-1"
				class={[buttonClasses, "border-l border-input"]}
				disabled={disabled || atMax.value}
				data-number-input-increment
				onClick={() => stepBy(1)}
			>
				<svg class="size-3.5" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M12 5v14M5 12h14" />
				</svg>
			</button>
		</div>
	);
}
