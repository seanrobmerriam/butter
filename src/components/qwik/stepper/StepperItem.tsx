import { type StepperState, StepperStateKey } from "./Stepper";
import { stepState } from "./steps";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContext,
  useContextProvider,
} from "@qwik.dev/core";

export interface StepperItemProps {
  /** The step's index, from 0. */
  step: number;
}

export const StepperItemStepKey = createContextId<number>("astroaccess.stepper.item-step");

export default component$<
  StepperItemProps &
    Omit<PropsOf<"div">, "step" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ step, class: className, style, ...attributes }) => {
  const initial = useComputed$((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  const stepper = useContext(StepperStateKey, (provided?) =>
    provided === undefined ? initial : provided,
  );
  const state = useComputed$(() => stepState(step, stepper.value.active));

  useContextProvider(StepperItemStepKey, step);

  return (
    <div
      class={[
        "stepper-item flex min-w-0 items-center gap-3 [&>:not([data-stepper-trigger])]:min-w-0",
        className,
      ]}
      data-stepper-item="true"
      data-step={step}
      data-state={state.value}
      aria-current={state.value === "active" ? "step" : undefined}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=StepperItem.tsx.map
