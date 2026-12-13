import { cx } from "../_unframework/cx";
import { type StepperState, StepperStateKey } from "./Stepper";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export interface StepperSeparatorProps {
  /** The step this separator follows; it shows completed once that step is done. */
  step?: number;
}

export type StepperSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "step" | "children">;

export default function StepperSeparator({
  step,
  className,
  style,
  ...attributes
}: StepperSeparatorProps & StepperSeparatorAttributes) {
  const initial = useMemo(
    (): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }),
    [],
  );
  const stepper = use(StepperStateKey) ?? refObject(initial);
  const completed = useMemo(
    () => step !== undefined && step < stepper.value.active,
    [step, stepper],
  );

  return (
    <div
      className={cx(
        "rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&]:h-0.5 [[data-orientation=horizontal]_&]:flex-1 [[data-orientation=horizontal]_&]:min-w-3 [[data-orientation=horizontal]_&]:mx-3 [[data-orientation=vertical]_&]:w-0.5 [[data-orientation=vertical]_&]:h-8 [[data-orientation=vertical]_&]:flex-none [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:ml-[15px]",
        className,
      )}
      data-stepper-separator="true"
      data-state={completed ? "completed" : "upcoming"}
      aria-hidden="true"
      style={style}
      {...attributes}
    />
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=StepperSeparator.tsx.map
