import { type StepperState, StepperStateKey } from "./Stepper";
import { stepState } from "./steps";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  splitProps,
  untrack,
  useContext,
} from "solid-js";

export interface StepperItemProps {
  /** The step's index, from 0. */
  step: number;
}

export interface StepperItemSlots {
  children?: JSX.Element;
}

export const StepperItemStepKey = createContext<number>();

export default function StepperItem(
  props: StepperItemProps &
    StepperItemSlots &
    Omit<ComponentProps<"div">, "step" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["step", "children", "class"]);

  const initial = createMemo((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  const stepper = useContext(StepperStateKey) ?? {
    get value() {
      return initial();
    },
  };
  const state = createMemo(() => stepState(props.step, stepper.value.active));

  return (
    <StepperItemStepKey.Provider value={untrack(() => props.step)}>
      <div
        class={
          props.class
            ? `stepper-item flex min-w-0 items-center gap-3 [&>:not([data-stepper-trigger])]:min-w-0 ${props.class}`
            : "stepper-item flex min-w-0 items-center gap-3 [&>:not([data-stepper-trigger])]:min-w-0"
        }
        data-stepper-item="true"
        data-step={props.step}
        data-state={state()}
        aria-current={state() === "active" ? "step" : undefined}
        {...others}
      >
        {props.children}
      </div>
    </StepperItemStepKey.Provider>
  );
}
//# sourceMappingURL=StepperItem.tsx.map
