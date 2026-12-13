import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Link02Icon } from "../icon/icons";
import { stepLabel, stepState } from "./steps";
import { StepperStateKey, type StepperState } from "./Stepper.uf.tsx";
import { StepperItemStepKey } from "./StepperItem.uf.tsx";

export interface StepperTriggerProps {
	/** Renders the trigger as a link. */
	href?: string;
}

export default function StepperTrigger({ href }: StepperTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
	const stepper = inject(StepperStateKey, initial);
	const step = inject(StepperItemStepKey, 0);
	const state = computed(() => stepState(step, stepper.value.active));
	const locked = computed(() => stepper.value.linear && step > stepper.value.reached);
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			data-stepper-trigger
			aria-label={stepLabel(step, stepper.value.total, state.value)}
			aria-disabled={locked.value ? "true" : undefined}
			class="group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&]:bg-primary [[data-state=completed]_&]:text-primary-foreground [[data-state=active]_&]:bg-primary [[data-state=active]_&]:text-primary-foreground [[data-state=upcoming]_&]:bg-muted [[data-state=upcoming]_&]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
		>
			{href ? (
				<>
					<span class="transition-opacity group-hover:opacity-0">{slots.default?.()}</span>
					<HugeIcon icon={Link02Icon} class="absolute size-4 opacity-0 transition-opacity group-hover:opacity-100" />
				</>
			) : (
				slots.default?.()
			)}
		</component>
	);
}
