import HugeIcon from "../icon/HugeIcon";
import { Link02Icon } from "../icon/icons";
import { type StepperState, StepperStateKey } from "./Stepper";
import { StepperItemStepKey } from "./StepperItem";
import { stepLabel, stepState } from "./steps";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface StepperTriggerProps {
  /** Renders the trigger as a link. */
  href?: string;
}

export default component$<
  StepperTriggerProps &
    Omit<PropsOf<"a"> & PropsOf<"button">, "href" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ href, class: className, style, ...attributes }) => {
  const initial = useComputed$((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  const stepper = useContext(StepperStateKey, (provided?) =>
    provided === undefined ? initial : provided,
  );
  const step = useContext(StepperItemStepKey, (provided?) =>
    provided === undefined ? 0 : provided,
  );
  const state = useComputed$(() => stepState(step, stepper.value.active));
  const locked = useComputed$(() => stepper.value.linear && step > stepper.value.reached);

  const Tag = href ? "a" : "button";

  return (
    <>
      <Tag
        href={Tag === "a" ? href : undefined}
        type={href ? undefined : "button"}
        data-stepper-trigger="true"
        aria-label={stepLabel(step, stepper.value.total, state.value)}
        aria-disabled={locked.value ? "true" : undefined}
        class={[
          "group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&]:bg-primary [[data-state=completed]_&]:text-primary-foreground [[data-state=active]_&]:bg-primary [[data-state=active]_&]:text-primary-foreground [[data-state=upcoming]_&]:bg-muted [[data-state=upcoming]_&]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
          className,
        ]}
        style={style}
        {...attributes}
      >
        {href ? (
          <>
            <span class="transition-opacity group-hover:opacity-0">
              <Slot />
            </span>
            <HugeIcon
              icon={Link02Icon}
              class={["absolute size-4 opacity-0 transition-opacity group-hover:opacity-100"]}
            />
          </>
        ) : (
          <Slot />
        )}
      </Tag>
    </>
  );
});
//# sourceMappingURL=StepperTrigger.tsx.map
