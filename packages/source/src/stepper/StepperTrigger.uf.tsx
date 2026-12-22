import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Link02Icon, Tick02Icon } from "../icon/icons";
import { isLocked, stepLabel, stepState } from "./steps";
import { StepperStateKey, type StepperState } from "./Stepper.uf.tsx";
import { StepperItemStepKey } from "./StepperItem.uf.tsx";

export interface StepperTriggerProps {
	/** Renders the trigger as a link. */
	href?: string;
}

const triggerClasses = [
	"group/stepper-trigger relative inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-sm font-medium tabular-nums outline-none",
	"transition-[color,background-color,box-shadow] duration-200 motion-reduce:transition-none",
	"bg-muted text-muted-foreground",
	"in-[[data-slot=stepper-item][data-state=completed]]:bg-primary in-[[data-slot=stepper-item][data-state=completed]]:text-primary-foreground",
	"in-[[data-slot=stepper-item][data-state=active]]:bg-primary in-[[data-slot=stepper-item][data-state=active]]:text-primary-foreground",
	"focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
].join(" ");

export default function StepperTrigger({ href }: StepperTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
	const stepper = inject(StepperStateKey, initial);
	const step = inject(StepperItemStepKey, 0);
	const state = computed(() => stepState(step, stepper.value.active));
	const locked = computed(() => isLocked(step, stepper.value.linear, stepper.value.reached));
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			data-slot="stepper-trigger"
			aria-label={stepLabel(step, stepper.value.total, state.value)}
			aria-current={state.value === "active" ? "step" : undefined}
			aria-disabled={locked.value ? "true" : undefined}
			class={triggerClasses}
		>
			{/* A completed step shows a tick in place of its number. */}
			<HugeIcon icon={Tick02Icon} class="hidden size-4 in-[[data-slot=stepper-item][data-state=completed]]:block" />
			{href ? (
				<>
					<span class="transition-opacity group-hover/stepper-trigger:opacity-0 in-[[data-slot=stepper-item][data-state=completed]]:hidden">{slots.default?.()}</span>
					<HugeIcon icon={Link02Icon} class="absolute size-4 opacity-0 transition-opacity group-hover/stepper-trigger:opacity-100" />
				</>
			) : (
				<span class="in-[[data-slot=stepper-item][data-state=completed]]:hidden">{slots.default?.()}</span>
			)}
		</component>
	);
}
