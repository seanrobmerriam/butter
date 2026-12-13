import { type StepperState, StepperStateKey } from "./Stepper";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface StepperSeparatorProps {
  /** The step this separator follows; it shows completed once that step is done. */
  step?: number;
}

export default function StepperSeparator(
  props: StepperSeparatorProps &
    Omit<ComponentProps<"div">, "step" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["step", "class"]);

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
  const completed = createMemo(() => props.step !== undefined && props.step < stepper.value.active);

  return (
    <div
      class={
        props.class
          ? `rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&]:h-0.5 [[data-orientation=horizontal]_&]:flex-1 [[data-orientation=horizontal]_&]:min-w-3 [[data-orientation=horizontal]_&]:mx-3 [[data-orientation=vertical]_&]:w-0.5 [[data-orientation=vertical]_&]:h-8 [[data-orientation=vertical]_&]:flex-none [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:ml-[15px] ${props.class}`
          : "rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&]:h-0.5 [[data-orientation=horizontal]_&]:flex-1 [[data-orientation=horizontal]_&]:min-w-3 [[data-orientation=horizontal]_&]:mx-3 [[data-orientation=vertical]_&]:w-0.5 [[data-orientation=vertical]_&]:h-8 [[data-orientation=vertical]_&]:flex-none [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:ml-[15px]"
      }
      data-stepper-separator="true"
      data-state={completed() ? "completed" : "upcoming"}
      aria-hidden="true"
      {...others}
    />
  );
}
//# sourceMappingURL=StepperSeparator.tsx.map
