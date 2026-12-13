import { cx } from "../_unframework/cx";
import { type StepperState, StepperStateKey } from "./Stepper";
import { stepState } from "./steps";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  createContext,
  use,
  useMemo,
  useState,
} from "react";

export interface StepperItemProps {
  /** The step's index, from 0. */
  step: number;
}

export interface StepperItemSlots {
  children?: ReactNode;
}

export type StepperItemAttributes = Omit<ComponentPropsWithRef<"div">, "step" | "children">;

export const StepperItemStepKey = createContext<number | undefined>(undefined);

export default function StepperItem({
  step,
  children,
  className,
  style,
  ...attributes
}: StepperItemProps & StepperItemSlots & StepperItemAttributes) {
  const initial = useMemo(
    (): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }),
    [],
  );
  const stepper = use(StepperStateKey) ?? refObject(initial);
  const state = useMemo(() => stepState(step, stepper.value.active), [step, stepper]);
  const [stepperItemStepValue] = useState(step);

  return (
    <StepperItemStepKey value={stepperItemStepValue}>
      <div
        className={cx(
          "stepper-item flex min-w-0 items-center gap-3 [&>:not([data-stepper-trigger])]:min-w-0",
          className,
        )}
        data-stepper-item="true"
        data-step={step}
        data-state={state}
        aria-current={state === "active" ? "step" : undefined}
        style={style}
        {...attributes}
      >
        {children}
      </div>
    </StepperItemStepKey>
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
//# sourceMappingURL=StepperItem.tsx.map
