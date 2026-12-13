import { computed, defineSlots, inject, provide, type Element, type InjectionKey } from "@uxfront/unframework";
import { stepState } from "./steps";
import { StepperStateKey, type StepperState } from "./Stepper.uf.tsx";

export interface StepperItemProps {
	/** The step's index, from 0. */
	step: number;
}

export const StepperItemStepKey: InjectionKey<number> = Symbol("astroaccess.stepper.item-step");

export default function StepperItem({ step }: StepperItemProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
	const stepper = inject(StepperStateKey, initial);
	const state = computed(() => stepState(step, stepper.value.active));

	provide(StepperItemStepKey, step);

	return (
		<div
			// min-w-0 (here and on children other than the circle trigger) lets
			// descriptions wrap when the row runs out of space
			class="stepper-item flex min-w-0 items-center gap-3 [&>:not([data-stepper-trigger])]:min-w-0"
			data-stepper-item
			data-step={step}
			data-state={state.value}
			aria-current={state.value === "active" ? "step" : undefined}
		>
			{slots.default?.()}
		</div>
	);
}
