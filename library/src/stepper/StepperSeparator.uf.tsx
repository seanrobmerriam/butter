import { computed, inject } from "@uxfront/unframework";
import { StepperStateKey, type StepperState } from "./Stepper.uf.tsx";

export interface StepperSeparatorProps {
	/** The step this separator follows; it shows completed once that step is done. */
	step?: number;
}

export default function StepperSeparator({ step }: StepperSeparatorProps) {
	const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
	const stepper = inject(StepperStateKey, initial);
	const completed = computed(() => step !== undefined && step < stepper.value.active);
	// Sizes are scoped per orientation (not base + override) so the horizontal
	// width/height utilities can never win over the vertical ones.
	return (
		<div
			class="rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&]:h-0.5 [[data-orientation=horizontal]_&]:flex-1 [[data-orientation=horizontal]_&]:min-w-3 [[data-orientation=horizontal]_&]:mx-3 [[data-orientation=vertical]_&]:w-0.5 [[data-orientation=vertical]_&]:h-8 [[data-orientation=vertical]_&]:flex-none [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:ml-[15px]"
			data-stepper-separator
			data-state={completed.value ? "completed" : "upcoming"}
			aria-hidden="true"
		/>
	);
}
