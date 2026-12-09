import { type StepperState, StepperStateKey } from "./Stepper";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface StepperSeparatorProps {
  /** The step this separator follows; it shows completed once that step is done. */
  step?: number;
}

export default component$<
  StepperSeparatorProps &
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
  const completed = useComputed$(() => step !== undefined && step < stepper.value.active);

  return (
    <div
      class={[
        "rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&]:h-0.5 [[data-orientation=horizontal]_&]:flex-1 [[data-orientation=horizontal]_&]:min-w-3 [[data-orientation=horizontal]_&]:mx-3 [[data-orientation=vertical]_&]:w-0.5 [[data-orientation=vertical]_&]:h-8 [[data-orientation=vertical]_&]:flex-none [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:ml-[15px]",
        className,
      ]}
      data-stepper-separator="true"
      data-state={completed.value ? "completed" : "upcoming"}
      aria-hidden="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=StepperSeparator.tsx.map
