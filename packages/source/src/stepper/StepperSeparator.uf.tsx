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
			class="rounded-full bg-border data-[state=completed]:bg-primary transition-colors motion-reduce:transition-none in-[[data-slot=stepper][data-orientation=horizontal]]:h-0.5 in-[[data-slot=stepper][data-orientation=horizontal]]:flex-1 in-[[data-slot=stepper][data-orientation=horizontal]]:min-w-3 in-[[data-slot=stepper][data-orientation=horizontal]]:mx-3 in-[[data-slot=stepper][data-orientation=vertical]]:w-0.5 in-[[data-slot=stepper][data-orientation=vertical]]:h-8 in-[[data-slot=stepper][data-orientation=vertical]]:flex-none in-[[data-slot=stepper][data-orientation=vertical]]:my-1 in-[[data-slot=stepper][data-orientation=vertical]]:ms-[15px]"
			data-slot="stepper-separator"
			data-step={step}
			data-state={completed.value ? "completed" : "upcoming"}
			aria-hidden="true"
		/>
	);
}
