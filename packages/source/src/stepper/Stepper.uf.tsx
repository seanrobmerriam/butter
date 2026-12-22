import {
	computed,
	defineModel,
	defineSlots,
	onMounted,
	provide,
	ref,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownParts, ownTarget } from "../lib/dom";

export interface StepperState {
	/** The active step, from 0. */
	active: number;
	/** How many steps there are. */
	total: number;
	/** The furthest step reached, in linear mode; the steps past it are locked. */
	reached: number;
	linear: boolean;
}

export const StepperStateKey: InjectionKey<ComputedRef<StepperState>> = Symbol("butterui.stepper.state");

export interface StepperProps {
	orientation?: "horizontal" | "vertical";
	/**
	 * Gate navigation: steps beyond the furthest step reached so far can't be
	 * clicked. Advance by setting `v-model:step` (from a Next button) instead.
	 */
	linear?: boolean;
	/** Names the steps for screen readers. */
	label?: string;
}

const scope = '[data-slot="stepper"]';

/**
 * Step indicators (`v-model:step`, from 0). Clicking a step's trigger makes it active, unless
 * it's locked in linear mode. Render each step's content from the bound step.
 */
export default function Stepper({ orientation = "horizontal", linear = false, label = "Progress" }: StepperProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const step = defineModel<number>("step", { default: 0 });
	const root = useTemplateRef<HTMLDivElement>();
	const total = ref(0);
	const reached = ref(step.value);
	const state = computed(
		(): StepperState => ({ active: step.value, total: total.value, reached: reached.value, linear }),
	);

	provide(StepperStateKey, state);

	onMounted(() => {
		total.value = ownParts(root.value, '[data-slot="stepper-item"]', scope).length;
	});
	watch(
		() => step.value,
		(next) => {
			reached.value = Math.max(reached.value, next);
		},
	);

	function onClick(event: MouseEvent) {
		const trigger = ownTarget(event.target, event.currentTarget, '[data-slot="stepper-trigger"]', scope);
		const item = trigger?.closest<HTMLElement>('[data-slot="stepper-item"]');
		const next = Number(item?.dataset["step"] ?? "-1");
		if (next < 0 || (linear && next > reached.value)) return;
		step.value = next;
	}

	return (
		<div
			ref={root}
			role="group"
			aria-label={label}
			class={[
				"flex",
				// w-full so the flex-1 separators stretch to connect the steps
				orientation === "horizontal" ? "w-full flex-row items-center" : "flex-col",
			]}
			data-slot="stepper"
			data-orientation={orientation}
			data-active-step={step.value}
			data-linear={linear ? "true" : undefined}
		>
			<div role="presentation" class="contents" onClick={(event) => onClick(event)}>
				{slots.default?.()}
			</div>
		</div>
	);
}
