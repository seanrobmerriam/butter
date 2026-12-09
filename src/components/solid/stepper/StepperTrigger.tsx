import HugeIcon from "../icon/HugeIcon";
import { Link02Icon } from "../icon/icons";
import { type StepperState, StepperStateKey } from "./Stepper";
import { StepperItemStepKey } from "./StepperItem";
import { stepLabel, stepState } from "./steps";
import { type ComponentProps, type JSX, Show, createMemo, splitProps, useContext } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface StepperTriggerProps {
  /** Renders the trigger as a link. */
  href?: string;
}

export interface StepperTriggerSlots {
  children?: JSX.Element;
}

export default function StepperTrigger(
  props: StepperTriggerProps &
    StepperTriggerSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>,
      "href" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["href", "children", "ref", "class"]);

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
  const step = useContext(StepperItemStepKey) ?? 0;
  const state = createMemo(() => stepState(step, stepper.value.active));
  const locked = createMemo(() => stepper.value.linear && step > stepper.value.reached);

  return (
    <Dynamic
      component={props.href ? "a" : "button"}
      href={(props.href ? "a" : "button") === "a" ? props.href : undefined}
      type={props.href ? undefined : "button"}
      data-stepper-trigger="true"
      aria-label={stepLabel(step, stepper.value.total, state())}
      aria-disabled={locked() ? "true" : undefined}
      class={
        props.class
          ? `group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&]:bg-primary [[data-state=completed]_&]:text-primary-foreground [[data-state=active]_&]:bg-primary [[data-state=active]_&]:text-primary-foreground [[data-state=upcoming]_&]:bg-muted [[data-state=upcoming]_&]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 ${props.class}`
          : "group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&]:bg-primary [[data-state=completed]_&]:text-primary-foreground [[data-state=active]_&]:bg-primary [[data-state=active]_&]:text-primary-foreground [[data-state=upcoming]_&]:bg-muted [[data-state=upcoming]_&]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
      }
      ref={(element: HTMLElementTagNameMap["a" | "button"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      <Show when={props.href} fallback={props.children}>
        <span class="transition-opacity group-hover:opacity-0">{props.children}</span>
        <HugeIcon
          icon={Link02Icon}
          class="absolute size-4 opacity-0 transition-opacity group-hover:opacity-100"
        />
      </Show>
    </Dynamic>
  );
}
//# sourceMappingURL=StepperTrigger.tsx.map
